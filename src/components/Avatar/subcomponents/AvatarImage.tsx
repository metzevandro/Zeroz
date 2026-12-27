import React, { useEffect, useRef } from "react";
import type { AvatarSize } from "../Avatar.types";

interface AvatarImageProps {
  size: AvatarSize;
  src: string;
  onError: () => void;
}

/**
 * Avatar variant that displays an image.
 * @internal — For exclusive use inside the Avatar component
 */
const AvatarImage: React.FC<AvatarImageProps> = ({ size, src, onError }) => {
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth === 0 && img.currentSrc) onError();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);

  return (
    <span className="zz-avatar-image">
      <img ref={imgRef} className={size} src={src} alt="" onError={onError} />
    </span>
  );
};

AvatarImage.displayName = "AvatarImage";

export default AvatarImage;
