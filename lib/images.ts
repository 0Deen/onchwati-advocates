import registry from "./images.json";

export type ImageMeta = { kind: "person" | "scene"; ratio: string; alt: string; prompt: string; pos?: string; have?: boolean };

export function imageMeta(key: string): ImageMeta {
  return (registry as Record<string, ImageMeta>)[key] ?? { kind: "scene", ratio: "4/3", alt: "", prompt: "" };
}
/** Photos are looked up at /public/images/<key>.jpg */
export const imageSrc = (key: string) => `/images/${key}.jpg`;
