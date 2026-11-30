import React from "react";
import type { AvatarSize } from "../Avatar.types";

interface AvatarImageProps {
  size: AvatarSize;
  src: string;
}

/**
 * Avatar variant that displays an image.
 * @internal — For exclusive use inside the Avatar component
 */
const AvatarImage: React.FC<AvatarImageProps> = ({ size, src }) => (
  <span className="avatar-image">
    <img className={size} src={src} alt="" />
  </span>
);

AvatarImage.displayName = "AvatarImage";

export default AvatarImage;
