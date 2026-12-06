import { Button, Container } from "@/components/ui";
import { LogoMark } from "@/components/Logo";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center pt-32 pb-20">
      <Container className="text-center">
        <LogoMark className="mx-auto h-12 w-12" />
        <p className="mt-8 text-[96px] leading-none font-medium tracking-[-0.06em] tnum">404</p>
        <h1 className="mt-4 text-[28px] font-medium tracking-[-0.03em]">
          This page lost its <span className="accent-serif text-accent">direction.</span>
        </h1>
        <p className="mx-auto mt-3 max-w-[420px] text-[16px] text-muted">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Button href="/" arrow>
            Back home
          </Button>
          <Button href="/tools" variant="outline">
            Try a free tool
          </Button>
        </div>
      </Container>
    </section>
  );
}
