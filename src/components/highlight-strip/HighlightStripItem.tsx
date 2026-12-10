interface HighlightStripItemProps {
  label: string;
  showSeparator: boolean;
}

export default function HighlightStripItem({ label, showSeparator }: HighlightStripItemProps) {
  return (
    <span className="inline-flex items-center justify-center gap-4 sm:gap-6">
      <span>{label}</span>
      {showSeparator && (
        <span aria-hidden="true" className="hidden text-white/30 sm:inline">
          •
        </span>
      )}
    </span>
  );
}
