const getBasePath = () => {
  if (process.env.NEXT_PUBLIC_BASE_PATH !== undefined) {
    return process.env.NEXT_PUBLIC_BASE_PATH;
  }
  if (process.env.RENDER || process.env.VERCEL || process.env.NETLIFY) {
    return "";
  }
  if (process.env.GITHUB_ACTIONS) {
    return "/Sifratech-Website";
  }
  return "";
};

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
  const basePath = getBasePath();
  if (basePath && src.startsWith(basePath)) {
    return src;
  }
  return `${basePath}${src.startsWith("/") ? src : `/${src}`}`;
}
