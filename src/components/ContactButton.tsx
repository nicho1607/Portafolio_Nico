"use client";

import { useState, type ReactNode } from "react";
import { contactDestination } from "@/app/contact-action";
import { trackEvent } from "@/lib/analytics";

export default function ContactButton({ channel, from, className, children }: {
  channel: "email" | "whatsapp";
  from: string;
  className: string;
  children: ReactNode;
}) {
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  async function openContact() {
    setPending(true);
    setFailed(false);
    try {
      const destination = await contactDestination(channel);
      if (!destination) {
        setFailed(true);
        return;
      }
      if (channel === "email") trackEvent("click_email", { from });
      window.location.assign(destination);
    } catch {
      setFailed(true);
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <button type="button" onClick={openContact} disabled={pending} aria-busy={pending}
        className={className + " cursor-pointer disabled:cursor-wait disabled:opacity-60"}>
        {children}
      </button>
      {failed && <span role="alert">No se pudo abrir el contacto. Inténtalo de nuevo o usa LinkedIn.</span>}
    </>
  );
}
