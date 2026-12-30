import { useEffect, useState } from "react";

function resolveImageSrc(src, fallback) {
  if (typeof src === "string") {
    const trimmed = src.trim();
    if (trimmed) return trimmed;
  }
  if (typeof fallback === "string") {
    const trimmedFallback = fallback.trim();
    return trimmedFallback || "";
  }
  return fallback || "";
}

export default function CardImage({
  src,
  alt = "",
  fallback = "",
  className = "",
  style,
  loading = "lazy",
  decoding = "async",
  onError,
  ...rest
}) {
  const [imgSrc, setImgSrc] = useState(() => resolveImageSrc(src, fallback));

  useEffect(() => {
    setImgSrc(resolveImageSrc(src, fallback));
  }, [src, fallback]);

  const handleError = (event) => {
    const nextFallback = resolveImageSrc("", fallback);
    setImgSrc((current) => (current !== nextFallback ? nextFallback : current));
    if (typeof onError === "function") {
      onError(event);
    }
  };

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading={loading}
      decoding={decoding}
      className={className}
      style={style}
      onError={handleError}
      {...rest}
    />
  );
}