"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { RECEPTIONIST_AGENT_ID } from "@/lib/constants";

const PHONE_QUERY = "(max-width: 639px)"; // Below Tailwind's sm: breakpoint

type Variant = "tiny" | "full";

// AI receptionist "talk to us" button (ElevenLabs).
// To hide it, set RECEPTIONIST_AGENT_ID to "" in lib/constants.ts.
export default function ReceptionistWidget() {
  const [variant, setVariant] = useState<Variant | null>(null);

  // Small button on phones, so it doesn't cover the page
  useEffect(() => {
    const phone = window.matchMedia(PHONE_QUERY);
    const update = () => setVariant(phone.matches ? "tiny" : "full");
    update();
    phone.addEventListener("change", update);
    return () => phone.removeEventListener("change", update);
  }, []);

  if (!RECEPTIONIST_AGENT_ID || !variant) return null;

  return (
    <>
      <elevenlabs-convai agent-id={RECEPTIONIST_AGENT_ID} variant={variant} />
      <Script
        src="https://unpkg.com/@elevenlabs/convai-widget-embed@0.35.0"
        strategy="afterInteractive"
      />
    </>
  );
}
