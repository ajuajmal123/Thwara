interface SpotifyEmbedProps {
  url: string | null | undefined;
  /** "full" renders the labelled 152px player used on detail pages; "compact" the 80px card player. */
  variant?: "full" | "compact";
  label?: string;
}

export default function SpotifyEmbed({
  url,
  variant = "full",
  label = "🎙️ Listen to Audio / Podcast",
}: SpotifyEmbedProps) {
  if (!url) return null;

  const iframe = (
    <iframe
      style={{ borderRadius: "12px" }}
      src={url}
      width="100%"
      height={variant === "full" ? "152" : "80"}
      frameBorder="0"
      allowFullScreen
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      loading="lazy"
    />
  );

  if (variant === "compact") {
    return <div className="w-full mt-2">{iframe}</div>;
  }

  return (
    <div className="w-full max-w-full overflow-hidden bg-neutral-50 p-3 rounded-xl border-2 border-(--color-brand-border)">
      <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 block mb-2">
        {label}
      </span>
      {iframe}
    </div>
  );
}
