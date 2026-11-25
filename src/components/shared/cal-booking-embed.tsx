"use client";

import { useEffect, useState } from "react";

type CalBookingEmbedProps = {
  calLink: string;
  bookingUrl: string;
  title?: string;
  subtitle?: string;
  compact?: boolean;
};

/**
 * The /embed route stays blank unless Cal's parent script boots it.
 * The public booking page renders the calendar on its own and can be framed.
 * We do not load @calcom/embed-react: that script calls history.replaceState
 * and Next.js App Router then refetches the page in a loop.
 *
 * The box height is fixed. Cal.com's later screens (times, guest form)
 * scroll inside the iframe and must not stretch this card.
 */
function buildEmbedSrc(calLink: string) {
  return `https://cal.com/${calLink}`;
}

function boxHeightFor(compact: boolean, width: number) {
  const narrow = width < 640;
  if (compact) return narrow ? 360 : 420;
  // Contact column beside this card is about 594px. Stay just under it.
  return narrow ? 400 : 580;
}

export function CalBookingEmbed({
  calLink,
  title = "Book your free consultation",
  compact = false,
}: CalBookingEmbedProps) {
  const [boxHeight, setBoxHeight] = useState(compact ? 420 : 580);
  const embedSrc = buildEmbedSrc(calLink);

  useEffect(() => {
    const apply = () => setBoxHeight(boxHeightFor(compact, window.innerWidth));
    apply();
    window.addEventListener("resize", apply);
    return () => window.removeEventListener("resize", apply);
  }, [compact]);

  return (
    <div
      className="w-full min-w-0 overflow-hidden rounded-2xl border border-[#d4af37]/30 bg-white"
      style={{
        height: boxHeight,
        maxHeight: boxHeight,
        width: "100%",
      }}
    >
      <iframe
        title={title}
        src={embedSrc}
        className="block border-0 bg-white"
        style={{ height: boxHeight, width: "100%", border: 0, display: "block" }}
        loading={compact ? "lazy" : "eager"}
        allow="camera; microphone; fullscreen; payment"
      />
    </div>
  );
}
