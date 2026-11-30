import { jsx, jsxs } from 'react/jsx-runtime';
import { S as Skeleton } from './Skeleton-C_0g1VO9.js';
import { I as Icon } from './Icon-gMsUJ-p1.js';

/**
 * Avatar variant that displays an image.
 * @internal — For exclusive use inside the Avatar component
 */
const AvatarImage = ({ size, src }) => (jsx("span", { className: "avatar-image", children: jsx("img", { className: size, src: src, alt: "" }) }));
AvatarImage.displayName = "AvatarImage";

/**
 * Maps the semantic Avatar size to its pixel value.
 * Used by Skeleton, which requires numeric dimensions.
 */
const AVATAR_SIZE_MAP = {
    sm: 24,
    md: 40,
    lg: 64,
};
/**
 * Extracts initials from a name or string.
 *
 * @param letter - Input name or string
 * @returns Uppercase initials (max 2 characters)
 *
 * @example
 * getAvatarInitials("John Smith") // "JS"
 * getAvatarInitials("John")       // "J"
 * getAvatarInitials("j")          // "J"
 */
const getAvatarInitials = (letter) => {
    const trimmed = letter.trim();
    if (trimmed.includes(" ")) {
        const parts = trimmed.split(" ");
        const first = parts[0]?.charAt(0) ?? "";
        const last = parts[parts.length - 1]?.charAt(0) ?? "";
        return `${first}${last}`.toLocaleUpperCase();
    }
    return trimmed.charAt(0).toLocaleUpperCase();
};

/**
 * Avatar variant that displays initials generated from a name.
 * @internal — For exclusive use inside the Avatar component
 */
const AvatarLetter = ({ size, letter }) => (jsx("span", { className: `avatar-letter ${size}`, "aria-hidden": "true", children: getAvatarInitials(letter) }));
AvatarLetter.displayName = "AvatarLetter";

/**
 * Default (fallback) Avatar variant that displays a person icon.
 * Rendered when neither `src` nor `letter` is provided.
 * @internal — For exclusive use inside the Avatar component
 */
const AvatarIcon = ({ size }) => (jsx("span", { className: `avatar-icon ${size}`, "aria-hidden": "true", children: jsx(Icon, { size: size, icon: "person" }) }));
AvatarIcon.displayName = "AvatarIcon";

/**
 * ## Avatar
 *
 * User identity visual component. Displays an image, initials,
 * or a default icon with loading state (skeleton) support.
 *
 * ### Rendering hierarchy
 * `skeleton` → `src` (image) → `letter` (initials) → default icon (fallback)
 *
 * ### Recommended use cases
 * - User identification in lists, tables, and comment sections
 * - Profile headers and account pages
 * - Avatar grouping (avatar stacks)
 * - Async loading states with `skeleton`
 *
 * ### Best practices
 * - Always provide `letter` as a fallback when `src` might fail or be slow to load
 * - Use `skeleton` during API calls to prevent layout shift
 * - Prefer `size="md"` for general use; reserve `lg` for profile pages
 *
 * @example
 * // Image
 * <Avatar size="md" src="https://cdn.example.com/user.jpg" />
 *
 * // Initials
 * <Avatar size="md" letter="Maria Smith" />
 *
 * // Default icon (fallback)
 * <Avatar size="sm" />
 *
 * // Loading state
 * <Avatar size="md" skeleton />
 */
const Avatar = ({ size, src, skeleton: skeletonLegacy, isSkeleton, letter, alt, }) => {
    const skeleton = isSkeleton ?? skeletonLegacy;
    if (skeleton) {
        const sizeInPixels = String(AVATAR_SIZE_MAP[size]);
        return (jsx("div", { className: "avatar", "aria-hidden": "true", children: jsx(Skeleton, { height: `${sizeInPixels}px`, width: `${sizeInPixels}px`, circle: true }) }));
    }
    return (jsxs("div", { className: "avatar", role: alt ? "img" : undefined, "aria-label": alt || undefined, children: [src && jsx(AvatarImage, { size: size, src: src }), !src && letter && jsx(AvatarLetter, { size: size, letter: letter }), !src && !letter && jsx(AvatarIcon, { size: size })] }));
};
Avatar.displayName = "Avatar";

export { Avatar as A };
