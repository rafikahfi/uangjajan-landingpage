interface HighlightStripItemProps {
  label: string;
  showSeparator: boolean;
}

export default function HighlightStripItem({ label, showSeparator }: HighlightStripItemProps) {
  return (
    <span className="inline-flex items-center gap-4 sm:gap-6">
      <span>{label}</span>
      {showSeparator && (
        <span aria-hidden="true" className="text-white/30">
          •
        </span>
      )}
    </span>
  );
}
