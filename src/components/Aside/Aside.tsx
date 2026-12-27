import React from "react";
import { useFocusTrap } from "../../hooks/useFocusTrap";
import ButtonIcon from "../ButtonIcon/ButtonIcon";
import { AsideProps } from "./Aside.types";
import "./Aside.scss";
import { warnDeprecated } from "../../utils/warnDeprecated";

interface AsideHeaderProps {
  title: string;
  description?: string;
  onClose: () => void;
  closeLabel: string;
}

const AsideHeader: React.FC<AsideHeaderProps> = ({
  title,
  description,
  onClose,
  closeLabel,
}) => (
  <div className="aside-header">
    <div className="aside-title">
      <span>{title}</span>
      <ButtonIcon
        appearance="plain"
        variant="primary"
        icon="close"
        size="md"
        onClick={onClose}
        type="button"
        aria-label={closeLabel}
      />
    </div>
    {description && <p className="aside-description">{description}</p>}
  </div>
);

AsideHeader.displayName = "Aside.Header";

const Aside: React.FC<AsideProps> = ({
  isOpen,
  title,
  description,
  onClose,
  toggleAside,
  content,
  footer,
  closeLabel = "Fechar painel",
}) => {
  if (toggleAside) warnDeprecated("Aside", "toggleAside", "onClose");
  const close = onClose ?? toggleAside ?? (() => {});
  // Focus trap, Esc to close, scroll lock and focus return while the panel is open.
  const panelRef = useFocusTrap<HTMLDivElement>({
    active: isOpen,
    onEscape: close,
  });

  return (
    <>
      <div
        className={`zz-aside-overlay ${isOpen ? "open" : "hidden"}`}
        onClick={close}
        aria-hidden="true"
      />
      <div
        ref={panelRef}
        className={`zz-aside-root ${isOpen ? "open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
      >
        <div className="aside">
          <AsideHeader
            title={title}
            description={description}
            onClose={close}
            closeLabel={closeLabel}
          />
          <div className="aside-children">{content}</div>
          {footer && <div className="aside-footer">{footer}</div>}
        </div>
      </div>
    </>
  );
};

Aside.displayName = "Aside";

export default Aside;
