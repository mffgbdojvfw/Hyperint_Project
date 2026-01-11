type ViewType = "grid" | "list";

type Props = {
  view: ViewType;
  onChange: (view: ViewType) => void;
};

export default function ViewToggle({ view, onChange }: Props) {
  return (
    <div className="relative flex w-64 bg-emerald-50 rounded-2xl p-1 shadow-sm">
      {/* Sliding background */}
      <div
        className={`
          absolute top-1 bottom-1 w-1/2
          bg-emerald-600 rounded-xl
          transition-all duration-300 ease-out
          ${view === "grid" ? "left-1" : "left-1/2"}
        `}
      />

      {/* Grid Button */}
      <button
        onClick={() => onChange("grid")}
        className={`
          relative cursor-pointer z-10 w-1/2 py-2 font-medium rounded-xl
          transition-colors duration-300
          ${view === "grid" ? "text-white" : "text-emerald-700"}
        `}
      >
        Grid View
      </button>

      {/* List Button */}
      <button
        onClick={() => onChange("list")}
        className={`
          relative cursor-pointer z-10 w-1/2 py-2 font-medium rounded-xl
          transition-colors duration-300
          ${view === "list" ? "text-white" : "text-emerald-700"}
        `}
      >
        List View
      </button>
    </div>
  );
}
