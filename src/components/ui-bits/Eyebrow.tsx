/** Shared tiny UI bits — eyebrow labels with the red accent micro-dose.
 *  Italic 600 caps = the annotation voice of the Chakra Petch range. */

export function Eyebrow({ index, label }: { index: string; label: string }) {
  return (
    <p className="flex items-center gap-3">
      <span className="flare-dot" aria-hidden />
      <span className="label-caps italic text-fog">
        {index} — {label}
      </span>
    </p>
  );
}
