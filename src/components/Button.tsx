// import type { ReactNode } from "react";

// type ButtonProps = {
//   children: ReactNode;
//   variant?: "primary" | "secondary";
// };

// export default function Button({
//   children,
//   variant = "primary",
// }: ButtonProps) {
//   const base =
//     "px-6 py-3 cursor-pointer rounded-xl font-semibold transition-all duration-300";

//   const styles = {
//     primary:
//       "bg-green-600 text-white shadow-md hover:bg-green-700 hover:shadow-xl hover:-translate-y-0.5 active:scale-95",
//     secondary:
//       "border border-green-600 text-green-600 hover:bg-green-600 hover:text-white active:scale-95",
//   };

//   return <button className={`${base} ${styles[variant]}`}>{children}</button>;
// }




import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export default function Button({
  children,
  variant = "primary",
}: ButtonProps) {
  const base =
    `
    relative overflow-hidden
    px-6 py-3 rounded-xl
    font-semibold
    cursor-pointer
    transition-all duration-300
    ease-[cubic-bezier(.22,1,.36,1)]
    focus:outline-none
    active:scale-[0.96]
    `;

  const styles = {
    primary: `
      bg-emerald-600 text-white
      shadow-[0_10px_25px_rgba(16,185,129,0.35)]
      hover:bg-emerald-700
      hover:-translate-y-1
      hover:shadow-[0_20px_40px_rgba(16,185,129,0.45)]
    `,
    secondary: `
      border border-emerald-600
      text-emerald-600 bg-white
      hover:bg-emerald-600 hover:text-white
      hover:-translate-y-1
      shadow-sm
      hover:shadow-[0_14px_30px_rgba(16,185,129,0.35)]
    `,
  };

  return (
    <button className={`${base} ${styles[variant]}`}>
      {/* ✨ SHINE EFFECT */}
      <span
        className="
          pointer-events-none
          absolute inset-0
          -translate-x-full
          bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.35),transparent)]
          transition-transform duration-700
          group-hover:translate-x-full
        "
      />

      {/* BUTTON TEXT */}
      <span className="relative z-10">{children}</span>
    </button>
  );
}
