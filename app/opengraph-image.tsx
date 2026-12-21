import { ogSize, renderOgImage } from "@/lib/og-image";

export const alt = "Roshan Lal Yogi, Flutter and AI developer";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    title: "I build Flutter and AI apps.",
    detail: "Voice assistants, VS Code extensions and mobile apps",
  });
}
