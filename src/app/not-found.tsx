import Link from "next/link";
import { LogoMark } from "@/components/Logo";
import { MountFade } from "@/components/motion";
import { CharsUp, CircleReveal } from "@/components/motion2";
import { Img } from "@/components/page";

export default function NotFound() {
  return (
    <section className="px-3 pt-24 pb-10 sm:px-5 sm:pt-28">
      <CircleReveal className="relative mx-auto flex min-h-[78vh] max-w-[1240px] items-center justify-center overflow-hidden rounded-2xl px-6 text-center text-white">
        <div className="absolute inset-0">
          <Img src="/images/hero-dusk.jpg" position="50% 60%" />
        </div>
        <div className="absolute inset-0 bg-[#140b15]/45" />
        <div className="relative">
          <MountFade delay={0.6}>
            <LogoMark className="float-slow mx-auto h-12 w-12" />
          </MountFade>
          <p className="mt-6 text-[110px] leading-none font-medium tracking-[-0.07em] tnum sm:text-[180px]">
            <CharsUp text="404" delay={0.5} />
          </p>
          <MountFade delay={0.9}>
            <h1 className="mt-2 text-[28px] font-medium tracking-[-0.03em] sm:text-[36px]">
              This page lost its <span className="accent-serif">direction.</span>
            </h1>
            <p className="mx-auto mt-3 max-w-[420px] text-[16px] text-white/75">The page you’re looking for doesn’t exist or has moved.</p>
          </MountFade>
          <MountFade delay={1.05} className="mt-8 flex justify-center gap-3">
            <Link href="/" className="rounded-xl bg-white px-5 py-3 text-[15px] font-medium text-[#241025]">
              Back home
            </Link>
            <Link href="/tools" className="rounded-xl border border-white/30 px-5 py-3 text-[15px] font-medium hover:bg-white/10">
              Try a free tool
            </Link>
          </MountFade>
        </div>
      </CircleReveal>
    </section>
  );
}
