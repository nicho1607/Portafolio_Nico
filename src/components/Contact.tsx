import { siWhatsapp } from "simple-icons";
import { Mail } from "lucide-react";
import TrackedLink from "@/components/TrackedLink";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import ContactButton from "./ContactButton";
import { GITHUB_PROFILE, LINKEDIN } from "@/data/links";
const iconStyle = "inline-flex size-14 items-center justify-center rounded-full border border-line-strong text-fg transition-colors hover:bg-fg hover:text-night";

export default function Contact() {
  return (
    <>
      <section id="contacto" className="relative py-20 sm:py-28 bg-plum border-t border-line">
        <h2 className="sr-only">Contacto</h2>
        <div className="flex flex-wrap items-center justify-center gap-3 px-4 sm:gap-6">
          <TrackedLink href={GITHUB_PROFILE} event="click_github_contacto" eventProps={{ from: "contacto" }} className={iconStyle} aria-label="GitHub">
            <GithubIcon className="size-6" />
          </TrackedLink>
          <ContactButton channel="email" from="contacto" className={iconStyle}>
            <Mail aria-hidden="true" />
            <span className="sr-only">Enviar correo</span>
          </ContactButton>
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className={iconStyle} aria-label="LinkedIn">
            <LinkedinIcon className="size-6" />
          </a>
          <ContactButton channel="whatsapp" from="contacto" className={iconStyle}>
            <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden="true">
              <path d={siWhatsapp.path} />
            </svg>
            <span className="sr-only">Iniciar chat en WhatsApp</span>
          </ContactButton>
        </div>
      </section>

      <footer className="bg-plum text-fg-soft border-t border-line">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row gap-3 justify-between text-sm">
          <p>&copy; {new Date().getFullYear()} Nicolás Castañeda Betancur</p>
          <p>Medellín, Colombia</p>
        </div>
      </footer>
    </>
  );
}
