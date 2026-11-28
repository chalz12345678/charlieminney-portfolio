// Plain <img> tags don't get Next's basePath, so prefix public files by hand.
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}`

// Every photo has 640px and 1200px WebP copies beside it (see scripts/shrink-images.py).
// The browser picks the smallest one that is sharp enough for the screen.
export const img = (path: string, sizes: string) => {
  const base = asset(path).replace(/\.(jpe?g|png)$/i, '')
  return { src: `${base}-1200.webp`, srcSet: `${base}-640.webp 640w, ${base}-1200.webp 1200w`, sizes }
}
