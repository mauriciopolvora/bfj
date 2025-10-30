export default function CloseButton({
  onClick,
  "aria-label": ariaLabel = "Close",
}: {
  onClick: () => void;
  "aria-label"?: string;
}) {
  return (
    <button
      aria-label={ariaLabel}
      className="rounded-full p-2 transition-colors hover:bg-gray-100"
      onClick={onClick}
      type="button"
    >
      <svg
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <title>Close</title>
        <path
          d="M6 18L18 6M6 6l12 12"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
        />
      </svg>
    </button>
  );
}
