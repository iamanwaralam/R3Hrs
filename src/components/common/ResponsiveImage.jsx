export default function ResponsiveImage({
  asset,
  alt,
  className,
  style,
  sizes,
  loading = "lazy",
  fetchPriority,
  decoding = "async"
}) {
  const resolvedAlt = alt || asset.alt;
  const resolvedSizes = sizes || asset.sizes;
  const priorityProps = fetchPriority ? { fetchpriority: fetchPriority } : {};

  return (
    <picture>
      {asset.sources?.map((source) => (
        <source
          key={`${source.type}-${source.srcSet}`}
          srcSet={source.srcSet}
          type={source.type}
          sizes={source.sizes || resolvedSizes}
        />
      ))}
      <img
        src={asset.src}
        srcSet={asset.srcSet}
        sizes={resolvedSizes}
        alt={resolvedAlt}
        width={asset.width}
        height={asset.height}
        className={className}
        style={style}
        loading={loading}
        decoding={decoding}
        {...priorityProps}
      />
    </picture>
  );
}
