"use client";

import { useEffect, useRef } from "react";

type VidalyticsEmbedProps = {
  /** The unique embed ID, e.g. "592beuUPiyoHLoQn". */
  embedId: string;
  /** The "channel" segment in the embed URL, e.g. "w8Yplnf_". */
  channel: string;
  className?: string;
};

/**
 * Wraps the official Vidalytics embed snippet in a React-safe component.
 * Loads the player loader/script tags once the wrapper mounts.
 */
export function VidalyticsEmbed({ embedId, channel, className }: VidalyticsEmbedProps) {
  const ref = useRef<HTMLDivElement>(null);
  const loadedRef = useRef(false);

  useEffect(() => {
    if (loadedRef.current) return;
    loadedRef.current = true;

    const baseUrl = `https://fast.vidalytics.com/embeds/${channel}/${embedId}/`;

    // Mirrors the IIFE Vidalytics ships, adapted to run inside React.
    (function (
      v: Window & Record<string, unknown>,
      d: Document,
      a: string,
      l: string,
    ) {
      const D = "Vidalytics";
      const y = "_" + D.toLowerCase();
      const c = D + "L";
      if (!v[D]) v[D] = {};
      if (!v[c]) v[c] = {};
      if (!v[y]) v[y] = {};

      const ns = v[y] as Record<string, unknown>;
      const cns = v[c] as Record<string, unknown>;
      const Dns = v[D] as Record<string, unknown>;

      const vl = "Loader";
      let vli = ns[vl] as { loadScript: (u: string, cb: () => void) => void } | undefined;
      let vsl = cns[vl + "Script"] as ((u: string, cb: () => void) => void) | undefined;
      let vlf = cns[vl + "Loaded"] as number | undefined;
      const ve = "Embed";
      let t: { run: (a: string) => void } | undefined;
      let s: HTMLScriptElement;

      if (!vsl) {
        vsl = function (u: string, cb: () => void) {
          if (vlf) {
            cb();
            return;
          }
          s = d.createElement("script");
          s.type = "text/javascript";
          s.async = true;
          s.src = u;
          s.onload = function () {
            vlf = 1;
            cb();
          };
          d.getElementsByTagName("head")[0].appendChild(s);
        };
        cns[vl + "Script"] = vsl;
      }

      vsl(l + "loader.min.js", function () {
        if (!vli) {
          const vlc = cns[vl] as new () => { loadScript: (u: string, cb: () => void) => void };
          vli = new vlc();
          ns[vl] = vli;
        }
        vli!.loadScript(l + "player.min.js", function () {
          const vec = Dns[ve] as new () => { run: (a: string) => void };
          t = new vec();
          t.run(a);
        });
      });
    })(window as unknown as Window & Record<string, unknown>, document, `vidalytics_embed_${embedId}`, baseUrl);
  }, [channel, embedId]);

  return (
    <div
      ref={ref}
      id={`vidalytics_embed_${embedId}`}
      className={className}
      style={{ width: "100%", position: "relative", paddingTop: "56.25%" }}
    />
  );
}
