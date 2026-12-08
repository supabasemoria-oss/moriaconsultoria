"use client";

import { useEffect } from "react";

interface GlassPreset {
  refr: number;
  blur: number;
  disp: number;
  bez: number;
}

const PRESETS: Record<string, GlassPreset> = {
  cristal: { refr: 46, blur: 3, disp: 0.34, bez: 26 },
  fosco: { refr: 24, blur: 13, disp: 0.16, bez: 22 },
  gelo: { refr: 34, blur: 7, disp: 0.22, bez: 26 },
  fume: { refr: 38, blur: 9, disp: 0.2, bez: 28 },
  liquido: { refr: 64, blur: 4, disp: 0.4, bez: 36 },
};

export function GlassEngine() {
  useEffect(() => {
    const defs = document.getElementById("glass-defs");
    if (!defs) return;

    const isChromium =
      /Chrome\//.test(navigator.userAgent) &&
      !/Firefox/.test(navigator.userAgent);

    const normalMapCache: Record<string, string> = {};

    function getNormalMapURL(
      w: number,
      h: number,
      r: number,
      bevel: number
    ): string {
      const key = `${w}x${h}x${r}x${bevel}`;
      if (normalMapCache[key]) return normalMapCache[key];

      const sw = Math.max(2, w >> 1);
      const sh = Math.max(2, h >> 1);
      const canvas = document.createElement("canvas");
      canvas.width = sw;
      canvas.height = sh;

      const ctx = canvas.getContext("2d");
      if (!ctx) return "";

      const imgData = ctx.createImageData(sw, sh);
      const data = imgData.data;
      const k = sw / w;
      const hw = w / 2;
      const hh = h / 2;
      const clampedR = Math.min(r, hw, hh);
      const safeBevel = Math.max(1, bevel);

      for (let j = 0; j < sh; j++) {
        for (let i = 0; i < sw; i++) {
          const px = (i + 0.5) / k - hw;
          const py = (j + 0.5) / k - hh;
          const qx = Math.abs(px) - (hw - clampedR);
          const qy = Math.abs(py) - (hh - clampedR);
          const ox = Math.max(qx, 0);
          const oy = Math.max(qy, 0);
          const len = Math.hypot(ox, oy);
          const depth = -(len + Math.min(Math.max(qx, qy), 0) - clampedR);

          const sx = px < 0 ? -1 : 1;
          const sy = py < 0 ? -1 : 1;
          let nx = 0;
          let ny = 0;
          if (len > 0) {
            nx = (ox / len) * sx;
            ny = (oy / len) * sy;
          } else if (qx > qy) {
            nx = sx;
          } else {
            ny = sy;
          }

          const t = Math.min(1, Math.max(0, 1 - depth / safeBevel));
          const f = t * t * (3 - 2 * t);
          const idx = (j * sw + i) * 4;

          data[idx] = 128 - 127 * nx * f;
          data[idx + 1] = 128 - 127 * ny * f;
          data[idx + 2] = 128;
          data[idx + 3] = 255;
        }
      }

      ctx.putImageData(imgData, 0, 0);
      normalMapCache[key] = canvas.toDataURL();
      return normalMapCache[key];
    }

    function buildFilters() {
      if (!defs) return;
      const elements = document.querySelectorAll<HTMLElement>(".glass");
      let svgFilters = "";

      elements.forEach((el, index) => {
        const w = el.offsetWidth;
        const h = el.offsetHeight;
        if (!w || !h) return;

        const presetName = el.dataset.glass || "fosco";
        const conf = PRESETS[presetName] || PRESETS.fosco;

        if (!isChromium) {
          el.style.setProperty(
            "--rf",
            `blur(${6 + conf.blur * 1.4}px) saturate(1.55) brightness(1.06)`
          );
          return;
        }

        const radius =
          parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
        const bevelScale = parseFloat(el.dataset.bezelScale || "1") || 1;
        const bevel = Math.min(conf.bez * bevelScale, Math.min(w, h) / 2);
        const mapURL = getNormalMapURL(w, h, radius, bevel);
        if (!mapURL) return;

        const scale = conf.refr;
        const dispOffset = conf.disp * 0.22;

        const dm = (sc: number, res: string) =>
          `<feDisplacementMap in="blurLayer" in2="mapLayer" scale="${sc}" xChannelSelector="R" yChannelSelector="G" result="${res}"/>`;

        svgFilters += `
          <filter id="glass-filter-${index}" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="${conf.blur}" result="blurLayer"/>
            <feImage href="${mapURL}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="mapLayer"/>
            ${dm(scale * (1 + dispOffset), "r_disp")}
            <feColorMatrix in="r_disp" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="red_chan"/>
            ${dm(scale, "g_disp")}
            <feColorMatrix in="g_disp" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="green_chan"/>
            ${dm(scale * (1 - dispOffset), "b_disp")}
            <feColorMatrix in="b_disp" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="blue_chan"/>
            <feBlend in="red_chan" in2="green_chan" mode="screen" result="rg_blend"/>
            <feBlend in="rg_blend" in2="blue_chan" mode="screen"/>
          </filter>
        `;

        el.style.setProperty(
          "--rf",
          `url(#glass-filter-${index}) saturate(1.5) brightness(1.06)`
        );
      });

      defs.innerHTML = svgFilters;
    }

    let rafId = 0;
    const scheduleRebuild = () => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(buildFilters);
    };

    const resizeObserver = new ResizeObserver(scheduleRebuild);
    const observeAll = () => {
      resizeObserver.disconnect();
      document
        .querySelectorAll<HTMLElement>(".glass")
        .forEach((el) => resizeObserver.observe(el));
      scheduleRebuild();
    };

    const mutationObserver = new MutationObserver(observeAll);
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    if (document.fonts) {
      document.fonts.ready.then(scheduleRebuild);
    }

    let ptrRaf = 0;
    const onPointerMove = (e: PointerEvent) => {
      if (ptrRaf) return;
      ptrRaf = window.requestAnimationFrame(() => {
        ptrRaf = 0;
        document.querySelectorAll<HTMLElement>(".glass").forEach((el) => {
          const rect = el.getBoundingClientRect();
          el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
          el.style.setProperty("--my", `${e.clientY - rect.top}px`);
        });
      });
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("glasscss:rebuild", observeAll);
    observeAll();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.cancelAnimationFrame(ptrRaf);
      resizeObserver.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("glasscss:rebuild", observeAll);
    };
  }, []);

  return (
    <svg
      width="0"
      height="0"
      style={{ position: "absolute", pointerEvents: "none" }}
      aria-hidden="true"
    >
      <defs id="glass-defs" />
    </svg>
  );
}
