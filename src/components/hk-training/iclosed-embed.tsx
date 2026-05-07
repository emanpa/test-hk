"use client";

import { useEffect } from "react";

type IclosedEmbedProps = {
  /** The iClosed booking URL (the value iClosed gives you in the snippet's data-url). */
  url: string;
  /** Title for the widget container — used as the rendered widget's accessible title. */
  title?: string;
  /** Pixel height of the widget. Defaults to 620 (iClosed's recommended height). */
  height?: number;
  className?: string;
};

const SCRIPT_SRC = "https://app.iclosed.io/assets/widget.js";

/**
 * Embeds the iClosed inline scheduling widget. Loads the widget script once
 * across the whole app — multiple `<IclosedEmbed />` instances on a page reuse
 * the same script tag.
 */
export function IclosedEmbed({
  url,
  title = "Appel de sélection HK Academy",
  height = 620,
  className,
}: IclosedEmbedProps) {
  useEffect(() => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${SCRIPT_SRC}"]`,
    );
    if (existing) return;

    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <div
      className={`iclosed-widget ${className ?? ""}`.trim()}
      data-url={url}
      title={title}
      style={{ width: "100%", height: `${height}px` }}
    />
  );
}
