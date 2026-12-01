import images from "@/lib/generated-images.json";

export default function ResponsiveImage({
  name,
  alt,
  sizes = "100vw",
  priority = false,
  className = "",
}) {
  const image = images[name];

  if (!image) throw new Error(`Unknown image: ${name}`);

  return (
    <img
      src={image.src}
      srcSet={image.sources.map((source) => `${source.src} ${source.width}w`).join(", ")}
      sizes={sizes}
      width={image.width}
      height={image.height}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={className}
    />
  );
}
