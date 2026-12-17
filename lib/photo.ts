import manifest from "@/content/photos.manifest.json";

type Meta = { width: number; height: number; blur: string };
const data = manifest as Record<string, Meta>;

export function photo(file: string) {
  const m = data[file];
  if (!m) throw new Error(`Photo "${file}" is not in the manifest. Add it to public/photos and run "npm run photos".`);
  return { src: `/photos/${file}`, ...m };
}
