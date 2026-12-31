import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import TrackedLink from "@/components/TrackedLink";
import { GithubIcon } from "@/components/icons";
import { FEATURED_REPO, GITHUB_PROFILE } from "@/data/links";
import { eventSlug } from "@/lib/analytics";

export default function Hero() {
  return (
    <section id="inicio" className="scene">
      <div className="mx-auto grid max-w-6xl items-center px-5 pt-28 sm:px-8 md:grid-cols-[1.2fr_1fr] md:pt-16 md:min-h-[min(90svh,850px)]">
        <div>
          <p className="eyebrow">Desarrollador Full Stack</p>
          <h1 className="text-[clamp(2.25rem,4.7vw,3.9rem)] leading-[1.08] tracking-[-.045em] font-light">
            Hola, soy<br /><strong className="font-bold">Nicolás Castañeda</strong>
          </h1>
          <p className="mt-6 max-w-[27rem] text-fg-soft leading-relaxed sm:text-lg">
            Desde Medellín, Colombia, desarrollo aplicaciones web con TypeScript, Next.js y PostgreSQL.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-5 text-sm font-semibold">
            <a href="#contacto" className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-violet px-5 py-3 hover:bg-violet-dark transition-colors">
              Contactar <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <TrackedLink href={FEATURED_REPO.url} event={`click_repo_${eventSlug(FEATURED_REPO.slug)}`} eventProps={{ from: "hero" }} className="py-3 text-fg-soft hover:text-fg">
              Ver el código
            </TrackedLink>
            <TrackedLink href={GITHUB_PROFILE} event="click_github_hero" className="p-3 -mx-3 text-fg-soft hover:text-fg">
              <GithubIcon className="size-5" /><span className="sr-only">GitHub</span>
            </TrackedLink>
          </div>
        </div>
        <div className="portrait">
          <Image src="/retrato.webp" alt="Nicolás Castañeda Betancur" width={900} height={1125} sizes="(max-width: 767px) 84vw, 440px" preload />
        </div>
      </div>
    </section>
  );
}
