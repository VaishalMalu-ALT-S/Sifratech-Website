export default function imageLoader({
  src,
}: {
  src: string;
  width?: number;
  quality?: number;
}) {
  if (
    src.startsWith("http://") ||
    src.startsWith("https://") ||
    src.startsWith("data:")
  ) {
    return src;
  }
  const isProd = process.env.NODE_ENV === "production";
  const basePath = isProd ? "/Sifratech-Website" : "";
  if (basePath && src.startsWith(basePath)) {
    return src;
  }
  return `${basePath}${src.startsWith("/") ? src : `/${src}`}`;
}
