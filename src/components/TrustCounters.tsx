
export default function TrustCounters() {
  const stats = [
    { value: "12,430+", label: "Happy Customers" },
    { value: "4.8 ★", label: "Average Rating" },
    { value: "92%", label: "Repeat Buyers" },
  ];

  return (
    <div className="grid gap-8 md:grid-cols-3">
      {stats.map((item, index) => (
        <div
          key={index}
          className="cursor-pointer
            group relative overflow-hidden
            bg-white rounded-2xl p-8 text-center
            border border-gray-200
            shadow-[0_6px_18px_rgba(0,0,0,0.08)]
            transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)]
            hover:-translate-y-2 hover:scale-[1.02]
            hover:shadow-[0_18px_40px_rgba(0,0,0,0.15)]
          "
        >
          {/* Left Shape */}
          <div
            className="
              absolute top-1/2 left-[-4rem] w-16 h-16
              bg-emerald-300 rounded-full
              -translate-y-1/2 transition-all duration-400
              group-hover:left-1/2 group-hover:-translate-x-[50%]
              ease-[cubic-bezier(.22,1,.36,1)]
            "
          />

          {/* Right Shape */}
          <div
            className="
              absolute top-1/2 right-[-4rem] w-16 h-16
              bg-emerald-300 rounded-full
              -translate-y-1/2 transition-all duration-400
              group-hover:right-1/2 group-hover:translate-x-[50%]
              ease-[cubic-bezier(.22,1,.36,1)]
            "
          />

          {/* Background expand (visible after collision) */}
          <div
            className="
              absolute inset-0 bg-emerald-50
              scale-0 origin-center
              group-hover:scale-100
              transition-transform duration-500
              delay-500
              ease-[cubic-bezier(.22,1,.36,1)]
            "
          />

          {/* hide balls after collision */}
          <div
            className="
              absolute inset-0 pointer-events-none
              group-hover:opacity-0
              transition-opacity duration-200
              delay-500
            "
          />

          {/* Content */}
          <div className="relative z-20">
            <h3
              className="
                text-3xl font-bold text-emerald-600
                transition-all duration-300 delay-500
                group-hover:scale-110
              "
            >
              {item.value}
            </h3>
            <p
              className="
                mt-2 text-gray-500
                transition-colors duration-300 delay-500
                group-hover:text-emerald-700
              "
            >
              {item.label}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
