import {
  useState,
  useEffect,
  useRef,
  useCallback,
  ChangeEvent,
  DragEvent,
} from "react";
import { ImageUploaderProps } from "../ImageUploader.types";
import {
  mergeFileLists,
  readFileAsDataURL,
  removeFileAtIndex,
  toBytes,
} from "../utils/ImageUploader.utils";

interface UseImageUploaderOptions {
  value: ImageUploaderProps["value"];
  onChange: ImageUploaderProps["onChange"];
  maxFileSize: ImageUploaderProps["maxFileSize"];
  multiple: ImageUploaderProps["multiple"];
  disabled: ImageUploaderProps["disabled"];
}

interface UseImageUploaderReturn {
  selectedFiles: FileList | null;
  imagePreviews: string[];
  isLoading: boolean;
  errorMessage: string | null;
  fileInputRef: React.RefObject<HTMLInputElement>;
  handleButtonClick: () => void;
  handleFileChange: (event: ChangeEvent<HTMLInputElement>) => Promise<void>;
  handleRemoveFile: (index: number) => void;
  handleDragOver: (event: DragEvent<HTMLDivElement>) => void;
  handleDrop: (event: DragEvent<HTMLDivElement>) => Promise<void>;
}

/**
 * Encapsula toda a lógica de estado e manipulação de arquivos do ImageUploader.
 * Mantém sincronização com o valor externo (prop `value`) e gerencia
 * previews, loading, erros e operações de drag-and-drop.
 */
export function useImageUploader({
  value,
  onChange,
  maxFileSize,
  multiple,
  disabled,
}: UseImageUploaderOptions): UseImageUploaderReturn {
  const [selectedFiles, setSelectedFiles] = useState<FileList | null>(
    value ?? null,
  );
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const maxFileSizeBytes =
    maxFileSize !== undefined ? toBytes(maxFileSize) : undefined;

  // Sincroniza estado interno com valor externo
  useEffect(() => {
    setSelectedFiles(value ?? null);
  }, [value]);

  // Gera previews sempre que a lista de arquivos muda
  useEffect(() => {
    if (!selectedFiles) {
      setImagePreviews([]);
      return;
    }

    Promise.all(Array.from(selectedFiles).map(readFileAsDataURL))
      .then(setImagePreviews)
      .catch((error) => {
        console.error("Error loading image previews:", error);
        setImagePreviews([]);
      });
  }, [selectedFiles]);

  const applyFiles = useCallback(
    (newFileList: FileList) => {
      setSelectedFiles(newFileList);
      onChange(newFileList);
    },
    [onChange],
  );

  const validateFiles = useCallback(
    (files: File[]): File[] =>
      files.filter((file) => {
        if (!file.type.startsWith("image/")) {
          setErrorMessage(
            `"${file.name}" não é uma imagem. Escolha outro arquivo.`,
          );
          return false;
        }
        if (maxFileSizeBytes && file.size > maxFileSizeBytes) {
          setErrorMessage(
            `"${file.name}" passa do limite de ${maxFileSize} MB. Escolha um arquivo menor.`,
          );
          return false;
        }
        return true;
      }),
    [maxFileSize, maxFileSizeBytes],
  );

  const handleButtonClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleFileChange = useCallback(
    async (event: ChangeEvent<HTMLInputElement>) => {
      const incoming = Array.from(event.target.files ?? []);
      if (!incoming.length) return;

      setIsLoading(true);
      setErrorMessage(null);

      try {
        const validFiles = validateFiles(incoming);
        if (validFiles.length) {
          applyFiles(mergeFileLists(selectedFiles, validFiles));
        }
        event.target.value = "";
      } catch {
        setErrorMessage("Não foi possível ler os arquivos. Tente de novo.");
      } finally {
        setIsLoading(false);
      }
    },
    [selectedFiles, validateFiles, applyFiles],
  );

  const handleRemoveFile = useCallback(
    (index: number) => {
      applyFiles(removeFileAtIndex(selectedFiles, index));
    },
    [selectedFiles, applyFiles],
  );

  const handleDragOver = useCallback((event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  }, []);

  const handleDrop = useCallback(
    async (event: DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      if (disabled) return;
      const incoming = Array.from(event.dataTransfer.files);
      if (!incoming.length) return;

      setIsLoading(true);
      setErrorMessage(null);

      try {
        const filesToAdd = multiple ? incoming : [incoming[0]];
        const validFiles = validateFiles(filesToAdd);
        if (validFiles.length) {
          applyFiles(
            mergeFileLists(multiple ? selectedFiles : null, validFiles),
          );
        }
      } catch {
        setErrorMessage("Não foi possível ler os arquivos. Tente de novo.");
      } finally {
        setIsLoading(false);
      }
    },
    [selectedFiles, multiple, disabled, validateFiles, applyFiles],
  );

  return {
    selectedFiles,
    imagePreviews,
    isLoading,
    errorMessage,
    fileInputRef,
    handleButtonClick,
    handleFileChange,
    handleRemoveFile,
    handleDragOver,
    handleDrop,
  };
}
