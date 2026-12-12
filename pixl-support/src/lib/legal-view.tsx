import type { LegalBlock, LegalDocument } from "@/lib/privacy-policy";

/** Renders inline `**bold**` spans used in the legal text. */
function inline(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={i} className="font-semibold text-[#E0FBFC]">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

export function LegalBlocks({ blocks }: { blocks: LegalBlock[] }) {
  return (
    <div className="space-y-4">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "sub":
            return (
              <h3 key={i} className="pt-2 font-display text-xl font-semibold text-[#E0FBFC]">
                {block.text}
              </h3>
            );
          case "list":
            return (
              <ul key={i} className="list-disc space-y-2 pl-6 text-[#B8C7D8]">
                {block.items.map((item, j) => (
                  <li key={j}>{inline(item)}</li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i} className="list-decimal space-y-2 pl-6 text-[#B8C7D8]">
                {block.items.map((item, j) => (
                  <li key={j}>{inline(item)}</li>
                ))}
              </ol>
            );
          case "strong":
            return (
              <p key={i} className="font-semibold text-[#E0FBFC]">
                {inline(block.text)}
              </p>
            );
          case "em":
            return (
              <p key={i} className="italic text-[#B8C7D8]">
                {inline(block.text)}
              </p>
            );
          default:
            return (
              <p key={i} className="text-[#B8C7D8]">
                {inline(block.text)}
              </p>
            );
        }
      })}
    </div>
  );
}

export function LegalDocView({ doc }: { doc: LegalDocument }) {
  return (
    <article className="mx-auto max-w-3xl px-6 pb-24">
      <header className="border-b border-[#D4A958]/15 pb-8">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-[#E0FBFC] sm:text-5xl">{doc.title}</h1>
        {(doc.lastUpdated || doc.effectiveDate) && (
          <p className="mt-4 text-sm text-[#6F86A0]">
            {doc.effectiveDate ? <>Effective {doc.effectiveDate}</> : null}
            {doc.lastUpdated ? <> · Last updated {doc.lastUpdated}</> : null}
          </p>
        )}
      </header>

      <div className="mt-8 space-y-10">
        <LegalBlocks blocks={doc.intro} />
        {doc.sections.map((section, i) => (
          <section key={i} aria-label={section.heading}>
            <h2 className="text-gold-gradient mb-4 font-display text-2xl font-semibold">
              {section.heading}
            </h2>
            <LegalBlocks blocks={section.blocks} />
          </section>
        ))}
      </div>
    </article>
  );
}
