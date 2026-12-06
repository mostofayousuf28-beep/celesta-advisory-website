import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container, Eyebrow, Section } from "@/components/ui";
import { CtaBand } from "@/components/blocks";
import { Icon } from "@/components/Icon";
import { getPost, posts, formatDate } from "@/content/posts";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  return p ? { title: p.title, description: p.excerpt } : {};
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const more = posts.filter((x) => x.slug !== p.slug).slice(0, 2);

  return (
    <>
      <article className="relative pt-36 pb-10 sm:pt-44">
        <Container>
          <div className="mx-auto max-w-[740px]">
            <Link href="/insights" className="inline-flex items-center gap-1.5 text-[14px] text-muted hover:text-fg">
              <Icon name="arrow" className="h-4 w-4 rotate-180" strokeWidth={2} /> All insights
            </Link>
            <div className="mt-8">
              <Eyebrow>{p.category}</Eyebrow>
            </div>
            <h1 className="mt-6 text-[38px] leading-[1.06] font-medium tracking-[-0.04em] text-balance sm:text-[54px]">{p.title}</h1>
            <p className="mt-5 text-[18px] leading-relaxed text-muted">{p.excerpt}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3 border-y border-line py-4 text-[14px] text-muted">
              <span className="text-fg">{p.author}</span>
              <span>·</span>
              <span>{formatDate(p.date)}</span>
              <span>·</span>
              <span>{p.readTime}</span>
            </div>
            <div className="prose-celesta mt-10">
              {p.sections.map((s, i) => (
                <div key={i}>
                  {s.heading && <h2>{s.heading}</h2>}
                  {s.paragraphs?.map((para, j) => <p key={j}>{para}</p>)}
                  {s.bullets && (
                    <ul>
                      {s.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </article>
      <Section className="pt-6 sm:pt-6">
        <p className="text-[13px] tracking-[0.1em] text-muted uppercase">Keep reading</p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {more.map((m) => (
            <Link key={m.slug} href={`/insights/${m.slug}`} className="group rounded-2xl border border-line bg-surface/80 p-7 backdrop-blur-sm transition-colors hover:border-accent/40">
              <p className="text-[13px] text-muted">{formatDate(m.date)}</p>
              <p className="mt-3 text-[20px] leading-snug font-medium tracking-[-0.02em] group-hover:text-accent">{m.title}</p>
            </Link>
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
