import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { LogoMark } from "@/components/Logo";
import { FadeUp, MountFade, WordsReveal } from "@/components/motion";
import { ParallaxImg, ReadingProgress } from "@/components/motion2";
import { Block, Crumbs, Img, LandscapeCta } from "@/components/page";
import { getPost, posts, formatDate } from "@/content/posts";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  return p ? { title: p.title, description: p.excerpt } : {};
}

const imgs: [string, string][] = [
  ["/images/panel-dusk.jpg", "50% 50%"],
  ["/images/portrait-dusk.jpg", "50% 35%"],
  ["/images/hero-dusk.jpg", "45% 60%"],
];

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const k = posts.indexOf(p) % imgs.length;
  const more = posts.filter((x) => x.slug !== p.slug).slice(0, 2);
  const words = p.title.split(" ");

  return (
    <>
      <ReadingProgress />
      <section className="px-5 pt-32 sm:px-10 sm:pt-40">
        <div className="mx-auto max-w-[900px] text-center">
          <MountFade delay={0.05} className="flex justify-center">
            <Crumbs items={[{ label: "Insights", href: "/insights" }, { label: p.category }]} />
          </MountFade>
          <h1 className="mt-8 text-[38px] leading-[1.04] font-medium tracking-[-0.045em] text-balance sm:text-[60px]">
            <WordsReveal text={words.slice(0, -1).join(" ")} accent={words[words.length - 1]} />
          </h1>
          <MountFade delay={0.5}>
            <p className="mx-auto mt-6 max-w-[620px] text-[18px] leading-relaxed text-muted">{p.excerpt}</p>
          </MountFade>
          <MountFade delay={0.65} className="mt-8 flex flex-wrap items-center justify-center gap-3 text-[13.5px] text-muted">
            <span className="inline-flex items-center gap-2 text-fg">
              <LogoMark className="h-4 w-4" /> {p.author}
            </span>
            <span>·</span>
            <span>{formatDate(p.date)}</span>
            <span>·</span>
            <span>{p.readTime}</span>
          </MountFade>
        </div>
      </section>

      <section className="px-3 pt-12 sm:px-5">
        <MountFade delay={0.8} className="mx-auto max-w-[1240px]">
          <ParallaxImg src={imgs[k][0]} position={imgs[k][1]} className="h-[300px] rounded-2xl sm:h-[480px]" />
        </MountFade>
      </section>

      <Block>
        <div className="grid gap-12 lg:grid-cols-[240px_1fr]">
          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-6">
              <Link href="/insights" className="inline-flex items-center gap-1.5 text-[14px] text-muted hover:text-fg">
                <Icon name="arrow" className="h-4 w-4 rotate-180" strokeWidth={2} /> All insights
              </Link>
              <div className="rounded-2xl border border-line bg-surface/80 p-5 backdrop-blur-sm">
                <p className="text-[15px] leading-snug font-medium">Want this applied to your business?</p>
                <p className="mt-2 text-[13.5px] text-muted">A free 30-minute call with an advisor.</p>
                <a href={site.calendly} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-medium text-accent">
                  Book a call <Icon name="arrow" className="h-4 w-4" strokeWidth={2} />
                </a>
              </div>
            </div>
          </aside>
          <article className="prose-celesta max-w-[720px]">
            {p.sections.map((s, i) => (
              <FadeUp key={i} delay={0.05} y={20} amount={0.15}>
                {s.heading && <h2>{s.heading}</h2>}
                {s.paragraphs?.map((para, j) => <p key={j}>{para}</p>)}
                {s.bullets && (
                  <ul>
                    {s.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </FadeUp>
            ))}
          </article>
        </div>
      </Block>

      <Block className="pt-0 sm:pt-0">
        <p className="text-[12px] tracking-[0.14em] text-muted uppercase">Keep reading</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {more.map((m, i) => {
            const mk = posts.indexOf(m) % imgs.length;
            return (
              <FadeUp key={m.slug} delay={0.1 + i * 0.12}>
                <Link href={`/insights/${m.slug}`} className="group grid h-full grid-cols-[120px_1fr] gap-4 rounded-2xl border border-line bg-surface/80 p-2.5 backdrop-blur-sm sm:grid-cols-[160px_1fr]">
                  <div className="overflow-hidden rounded-[12px]">
                    <Img src={imgs[mk][0]} position={imgs[mk][1]} className="transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <div className="py-3 pr-3">
                    <p className="text-[12.5px] text-muted">
                      {m.category} · {formatDate(m.date)}
                    </p>
                    <p className="mt-2 text-[18px] leading-snug font-medium tracking-[-0.02em] transition-colors group-hover:text-accent">{m.title}</p>
                  </div>
                </Link>
              </FadeUp>
            );
          })}
        </div>
      </Block>

      <LandscapeCta />
    </>
  );
}
