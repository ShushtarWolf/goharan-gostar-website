import { typo } from "@/components/layout/typography";
import { asset } from "@/lib/asset";
import type { ArticleBlock } from "@/content/editorial";

function ContentTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: string[][];
}) {
  return (
    <div className="overflow-x-auto border border-white/10">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="bg-white/5 font-medium text-mist">
            {headers.map((cell) => (
              <th key={cell} scope="col" className="border-t border-white/10 px-3 py-2 text-start">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="text-mist/75">
              {row.map((cell, j) => (
                <td key={j} className="border-t border-white/10 px-3 py-2">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ArticleBlocks({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "h2":
            return (
              <h2 key={i} className={`pt-2 ${typo.subsectionTitle}`}>
                {block.text}
              </h2>
            );
          case "h3":
            return (
              <h3 key={i} className="font-display text-base font-medium text-mist md:text-lg">
                {block.text}
              </h3>
            );
          case "p":
            return <p key={i}>{block.text}</p>;
          case "ul":
            return (
              <ul key={i} className="list-disc space-y-2 ps-6">
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          case "image":
            return (
              <figure key={i} className="space-y-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset(block.src)} alt={block.alt} className="w-full" />
                {block.caption ? <figcaption>{block.caption}</figcaption> : null}
              </figure>
            );
          case "table":
            return <ContentTable key={i} headers={block.headers} rows={block.rows} />;
          case "sources":
            return (
              <ul key={i} className="space-y-3">
                {block.items.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition hover:text-cyan"
                    >
                      {item.label}
                      <span dir="ltr" className="mt-1 block text-sm text-mist/60">
                        {item.href}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
