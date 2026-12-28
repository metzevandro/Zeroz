import { useEffect } from "react";
import { addons } from "storybook/preview-api";
import { GLOBALS_UPDATED } from "storybook/internal/core-events";

const channel = addons.getChannel();

const getInitialBrand = () =>
  /brand:(\w+)/.exec(
    new URLSearchParams(window.location.search).get("globals") ?? "",
  )?.[1];

export function useBrand(): void {
  useEffect(() => {
    const apply = (brand?: string) => {
      if (brand) document.documentElement.setAttribute("data-company", brand);
    };
    const handleUpdate = ({ globals }: { globals: { brand?: string } }) =>
      apply(globals.brand);

    apply(getInitialBrand());
    channel.on(GLOBALS_UPDATED, handleUpdate);
    return () => channel.off(GLOBALS_UPDATED, handleUpdate);
  }, []);
}
