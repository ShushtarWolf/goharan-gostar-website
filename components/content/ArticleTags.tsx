export default function ArticleTags({
  categoryFa,
  tagsFa,
}: {
  categoryFa?: string;
  tagsFa?: string[];
}) {
  const tags = tagsFa?.filter(Boolean) ?? [];
  if (!categoryFa && tags.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2 text-sm text-mist/65">
      {categoryFa ? (
        <span className="rounded-full border border-white/15 px-3 py-1">{categoryFa}</span>
      ) : null}
      {tags.map((tag) => (
        <span key={tag} className="rounded-full border border-cyan/25 px-3 py-1 text-cyan/90">
          {tag}
        </span>
      ))}
    </div>
  );
}