import type { CSSProperties } from "react";

type BlobStyle = CSSProperties & Record<`--${string}`, string>;

const blobs: { tone: "sky" | "royal" | "pale"; style: BlobStyle }[] = [
  {
    tone: "sky",
    style: { width: "58vmax", height: "58vmax", top: "-22vmax", left: "-16vmax", "--blob-duration": "28s" },
  },
  {
    tone: "royal",
    style: {
      width: "52vmax",
      height: "52vmax",
      bottom: "-24vmax",
      right: "-18vmax",
      "--blob-duration": "34s",
      "--blob-x1": "-7vw",
      "--blob-y1": "-6vh",
      "--blob-x2": "4vw",
      "--blob-y2": "-9vh",
      "--blob-x3": "-3vw",
      "--blob-y3": "2vh",
    },
  },
  {
    tone: "pale",
    style: {
      width: "44vmax",
      height: "44vmax",
      top: "18vh",
      right: "-10vmax",
      "--blob-duration": "24s",
      "--blob-x1": "-9vw",
      "--blob-y1": "6vh",
      "--blob-x2": "-2vw",
      "--blob-y2": "-8vh",
      "--blob-x3": "-6vw",
      "--blob-y3": "-2vh",
    },
  },
  {
    tone: "sky",
    style: {
      width: "36vmax",
      height: "36vmax",
      bottom: "-6vmax",
      left: "6vw",
      "--blob-duration": "38s",
      "--blob-x1": "8vw",
      "--blob-y1": "-8vh",
      "--blob-x2": "14vw",
      "--blob-y2": "2vh",
      "--blob-x3": "4vw",
      "--blob-y3": "-5vh",
    },
  },
];

/** Slow overlapping blue blobs behind a white base. Purely decorative. */
export function LiquidBackground() {
  return (
    <div className="liquid-bg" aria-hidden="true">
      {blobs.map((blob, index) => (
        <span key={index} className={`liquid-blob liquid-blob--${blob.tone}`} style={blob.style} />
      ))}
    </div>
  );
}
