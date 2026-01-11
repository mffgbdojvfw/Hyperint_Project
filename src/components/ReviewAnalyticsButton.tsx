type Props = {
  onClick: () => void;
};

export default function ReviewAnalyticsButton({ onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className="
        cursor-pointer px-6 py-3 rounded-xl
        border border-emerald-300
        text-emerald-700 font-medium
        shadow-sm
        transition-all duration-300
        hover:bg-emerald-50 hover:-translate-y-0.5
        active:scale-95
      "
    >
      Detailed Analytics
    </button>
  );
}
