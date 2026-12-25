// Prefix for files in /public, because plain links do not get the GitHub Pages base path automatically.
export const withBase = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;
