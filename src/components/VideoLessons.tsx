import { eratnaLessons, lessonLabel, type Lesson } from "@/content/eratna-videos";
import { JsonLd } from "./seo";

const watch = (id: string) => `https://www.youtube.com/watch?v=${id}`;
const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

/** First lesson as an embedded player, the rest as linked thumbnails, plus VideoObject schema. */
export function VideoLessons({ lessons = eratnaLessons, product = "eRatna" }: { lessons?: Lesson[]; product?: string }) {
  const [first, ...rest] = lessons;
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${product} training videos`,
    itemListElement: lessons.map((l, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "VideoObject",
        name: `${product} ${lessonLabel(l)}`,
        description: `${product} training: ${l.topic}.`,
        thumbnailUrl: thumb(l.id),
        uploadDate: l.uploaded,
        contentUrl: watch(l.id),
        embedUrl: `https://www.youtube-nocookie.com/embed/${l.id}`,
      },
    })),
  };
  return (
    <div>
      <JsonLd data={schema} />
      <div className="aspect-video overflow-hidden rounded-[var(--radius-card)] border border-line bg-navy-950">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${first.id}`}
          title={`${product} ${lessonLabel(first)}`}
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="h-full w-full"
        />
      </div>
      <p className="mt-2 text-sm text-muted">
        {lessonLabel(first)}. {first.topic}.
      </p>
      {rest.length > 0 && (
        <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((l, i) => (
            <li key={l.id}>
              <a href={watch(l.id)} target="_blank" rel="noopener" className="group block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={thumb(l.id)} alt={`${product} ${lessonLabel(l)} video thumbnail`} width={480} height={360} loading={i === 0 ? "eager" : "lazy"} decoding="async" className="aspect-video w-full rounded-[var(--radius-card)] border border-line object-cover" />
                <span className="mt-2 block font-bold text-navy-900 group-hover:text-amber-600">{lessonLabel(l)}</span>
                <span className="block text-sm text-muted">{l.topic}</span>
              </a>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
