// // // // // // // import type { Review } from "../data/reviews";

// // // // // // // type Props = {
// // // // // // //   review: Review;
// // // // // // // };

// // // // // // // export default function ReviewCard({ review }: Props) {
// // // // // // //   return (
// // // // // // //     <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all">
// // // // // // //       <div className="flex items-center gap-4 mb-3">
// // // // // // //         <img
// // // // // // //           src={review.image}
// // // // // // //           alt={review.name}
// // // // // // //           className="w-12 h-12 rounded-full"
// // // // // // //         />
// // // // // // //         <div>
// // // // // // //           <h4 className="font-semibold">{review.name}</h4>
// // // // // // //           <p className="text-sm text-gray-500">{review.city}</p>
// // // // // // //         </div>
// // // // // // //       </div>

// // // // // // //       <div className="text-yellow-500 mb-2">
// // // // // // //         {"★".repeat(review.rating)}
// // // // // // //       </div>

// // // // // // //       <p className="text-gray-600">{review.text}</p>

// // // // // // //       {review.verified && (
// // // // // // //         <span className="text-xs text-green-600 font-medium mt-2 inline-block">
// // // // // // //           ✔ Verified Buyer
// // // // // // //         </span>
// // // // // // //       )}
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // }


// // // // // // import type { Review } from "../data/reviews";

// // // // // // type Props = {
// // // // // //   review: Review;
// // // // // //   layout?: "grid" | "list";
// // // // // // };

// // // // // // export default function ReviewCard({ review }: Props) {
// // // // // //   return (
// // // // // //     <div
// // // // // //       className={`
// // // // // //     group relative overflow-hidden
// // // // // //     rounded-2xl bg-white p-6 border
// // // // // //     transition-all duration-300
// // // // // //     ${layout === "list" ? "flex gap-6 items-start" : ""}
// // // // // //   `}
// // // // // //     >
// // // // // //       {/* Animated radial glow */}
// // // // // //       <div
// // // // // //         className="
// // // // // //           pointer-events-none
// // // // // //           absolute inset-0
// // // // // //           opacity-0 group-hover:opacity-100
// // // // // //           transition-opacity duration-500
// // // // // //         "
// // // // // //         style={{
// // // // // //           background:
// // // // // //             "radial-gradient(600px circle at var(--x,50%) var(--y,50%), rgba(16,185,129,0.15), transparent 40%)",
// // // // // //         }}
// // // // // //       />

// // // // // //       {/* Content */}
// // // // // //       <div className="relative z-10">
// // // // // //         <div className="flex items-center gap-4 mb-3">
// // // // // //           <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
// // // // // //             {review.name.charAt(0)}
// // // // // //           </div>

// // // // // //           <div>
// // // // // //             <h4 className="font-semibold">{review.name}</h4>
// // // // // //             <p className="text-sm text-gray-500">{review.city}</p>
// // // // // //           </div>
// // // // // //         </div>

// // // // // //         <div className="text-yellow-500 mb-2">
// // // // // //           {"★".repeat(review.rating)}
// // // // // //         </div>

// // // // // //         <p className="text-gray-600 leading-relaxed">
// // // // // //           {review.text}
// // // // // //         </p>

// // // // // //         {review.verified && (
// // // // // //           <span className="mt-3 inline-block text-xs font-medium text-emerald-600">
// // // // // //             ✔ Verified Buyer
// // // // // //           </span>
// // // // // //         )}
// // // // // //       </div>
// // // // // //     </div>
// // // // // //   );
// // // // // // }



// // // // // import type { Review } from "../data/reviews";

// // // // // type Props = {
// // // // //   review: Review;
// // // // //   layout: "grid" | "list";
// // // // // };

// // // // // export default function ReviewCard({ review, layout }: Props) {
// // // // //   return (
// // // // //     <div
// // // // //       className="
// // // // //         relative overflow-hidden
// // // // //         bg-white rounded-2xl
// // // // //         border border-gray-200
// // // // //         p-6
// // // // //         transition-all duration-300 ease-out
// // // // //         hover:shadow-xl
// // // // //       "
// // // // //     >
// // // // //       {/* MAIN CONTENT */}
// // // // //       <div
// // // // //         className="
// // // // //           transition-all duration-300
// // // // //           group-hover:scale-[0.98]
// // // // //           group-hover:blur-[1px]
// // // // //         "
// // // // //       >
// // // // //         <div className={`flex gap-4 ${layout === "list" ? "items-start" : "items-center"} mb-3`}>
// // // // //           {/* Avatar */}
// // // // //           <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
// // // // //             {review.name.charAt(0)}
// // // // //           </div>

// // // // //           <div>
// // // // //             <h4 className="font-semibold">{review.name}</h4>
// // // // //             <p className="text-sm text-gray-500">{review.city}</p>
// // // // //           </div>
// // // // //         </div>

// // // // //         <div className="text-yellow-500 mb-2">
// // // // //           {"★".repeat(review.rating)}
// // // // //         </div>

// // // // //         <p className="text-gray-600">
// // // // //           {review.text}
// // // // //         </p>
// // // // //       </div>

// // // // //       {/* FOCUS REVEAL PANEL */}
// // // // //       <div
// // // // //         className="
// // // // //           absolute inset-x-0 bottom-0
// // // // //           bg-white/90 backdrop-blur-md
// // // // //           border-t border-gray-200
// // // // //           px-6 py-4
// // // // //           translate-y-full
// // // // //           hover:translate-y-0
// // // // //           transition-transform duration-300 ease-out
// // // // //           flex items-center justify-between
// // // // //         "
// // // // //       >
// // // // //         <span className="text-sm text-emerald-600 font-medium">
// // // // //           ✔ Verified Buyer
// // // // //         </span>

// // // // //         <button
// // // // //           className="
// // // // //             text-sm font-semibold text-emerald-700
// // // // //             hover:underline
// // // // //           "
// // // // //         >
// // // // //           Read full review →
// // // // //         </button>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // }



// // // // import type { Review } from "../data/reviews";

// // // // type Props = {
// // // //   review: Review;
// // // //   layout: "grid" | "list";
// // // // };

// // // // export default function ReviewCard({ review, layout }: Props) {
// // // //   return (
// // // //     <div
// // // //       className="
// // // //         group relative overflow-hidden
// // // //         bg-white rounded-2xl
// // // //         border border-emerald-100
// // // //         p-6
// // // //         transition-all duration-500 ease-out
// // // //         hover:-translate-y-1.5
// // // //         hover:shadow-[0_20px_50px_rgba(16,185,129,0.15)]
// // // //       "
// // // //     >
// // // //       {/* ACCENT ARC (TOP RIGHT) */}
// // // //       <div
// // // //         className="
// // // //           absolute -top-24 -right-24
// // // //           w-64 h-64 rounded-full
// // // //           bg-emerald-100/60
// // // //           opacity-0
// // // //           group-hover:opacity-100
// // // //           transition-all duration-500
// // // //           group-hover:scale-100 scale-75
// // // //         "
// // // //       />

// // // //       {/* CONTENT */}
// // // //       <div className={`relative z-10 ${layout === "list" ? "flex gap-6" : ""}`}>
// // // //         {/* Avatar */}
// // // //         <div className="flex-shrink-0">
// // // //           <div
// // // //             className="
// // // //               w-12 h-12 rounded-full
// // // //               bg-emerald-200 text-emerald-700
// // // //               flex items-center justify-center
// // // //               font-semibold
// // // //               transition-transform duration-300
// // // //               group-hover:scale-110
// // // //             "
// // // //           >
// // // //             {review.name.charAt(0)}
// // // //           </div>
// // // //         </div>

// // // //         {/* Text */}
// // // //         <div className="flex-1">
// // // //           <h4 className="font-semibold text-gray-900">
// // // //             {review.name}
// // // //           </h4>
// // // //           <p className="text-sm text-gray-500">
// // // //             {review.city}
// // // //           </p>

// // // //           {/* Stars */}
// // // //           <div className="text-yellow-500 my-2">
// // // //             {"★".repeat(review.rating)}
// // // //           </div>

// // // //           <p className="text-gray-600 leading-relaxed">
// // // //             {review.text}
// // // //           </p>

// // // //           {review.verified && (
// // // //             <span className="inline-flex items-center gap-1 mt-3 text-sm text-emerald-600 font-medium">
// // // //               ✔ Verified Buyer
// // // //             </span>
// // // //           )}
// // // //         </div>
// // // //       </div>

// // // //       {/* MORE BUTTON */}
// // // //       <button
// // // //         className="
// // // //           absolute right-6 bottom-6
// // // //           text-emerald-600 font-medium text-sm
// // // //           opacity-0 translate-y-2
// // // //           group-hover:opacity-100 group-hover:translate-y-0
// // // //           transition-all duration-300
// // // //         "
// // // //       >
// // // //         More →
// // // //       </button>
// // // //     </div>
// // // //   );
// // // // }



// // // import type { Review } from "../data/reviews";

// // // type Props = {
// // //   review: Review;
// // //   layout: "grid" | "list";
// // // };

// // // export default function ReviewCard({ review, layout }: Props) {
// // //   return (
// // //     <div
// // //       className="
// // //         group relative overflow-hidden
// // //         bg-white rounded-2xl
// // //         border border-emerald-100
// // //         p-6
// // //         transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)]
// // //         hover:-translate-y-2 hover:scale-[1.02]
// // //         hover:shadow-[0_30px_70px_rgba(16,185,129,0.25)]
// // //       "
// // //     >
// // //       {/* 🔥 SPOTLIGHT GLOW */}
// // //       <div
// // //         className="
// // //           absolute inset-0
// // //           bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.18),transparent_60%)]
// // //           opacity-0 group-hover:opacity-100
// // //           transition-opacity duration-500
// // //         "
// // //       />

// // //       {/* ✨ BORDER GLOW */}
// // //       <div
// // //         className="
// // //           pointer-events-none absolute inset-0 rounded-2xl
// // //           ring-1 ring-emerald-300/40
// // //           opacity-0 group-hover:opacity-100
// // //           transition-opacity duration-500
// // //         "
// // //       />

// // //       {/* CONTENT */}
// // //       <div
// // //         className={`relative z-10 ${
// // //           layout === "list" ? "flex items-start gap-6" : ""
// // //         }`}
// // //       >
// // //         {/* AVATAR */}
// // //         <div className="flex-shrink-0">
// // //           <div
// // //             className="
// // //               w-12 h-12 rounded-full
// // //               bg-emerald-200 text-emerald-700
// // //               flex items-center justify-center
// // //               font-semibold
// // //               transition-all duration-300
// // //               group-hover:scale-110
// // //               group-hover:shadow-lg
// // //             "
// // //           >
// // //             {review.name.charAt(0)}
// // //           </div>
// // //         </div>

// // //         {/* TEXT */}
// // //         <div className="flex-1">
// // //           <h4 className="font-semibold text-gray-900">
// // //             {review.name}
// // //           </h4>

// // //           <p className="text-sm text-gray-500">
// // //             {review.city}
// // //           </p>

// // //           {/* STARS */}
// // //           <div
// // //             className="
// // //               text-yellow-500 my-2
// // //               transition-transform duration-300
// // //               group-hover:scale-105
// // //             "
// // //           >
// // //             {"★".repeat(review.rating)}
// // //           </div>

// // //           {/* REVIEW TEXT */}
// // //           <p
// // //             className="
// // //               text-gray-600 leading-relaxed
// // //               transition-colors duration-300
// // //               group-hover:text-gray-800
// // //             "
// // //           >
// // //             {review.text}
// // //           </p>

// // //           {/* VERIFIED */}
// // //           {review.verified && (
// // //             <span className="inline-flex items-center gap-1 mt-3 text-sm font-medium text-emerald-600">
// // //               ✔ Verified Buyer
// // //             </span>
// // //           )}
// // //         </div>
// // //       </div>

// // //       {/* MORE BUTTON */}
// // //       <button
// // //         className="
// // //           absolute right-6 bottom-6
// // //           text-emerald-600 font-medium text-sm
// // //           opacity-0 translate-y-2
// // //           group-hover:opacity-100 group-hover:translate-y-0
// // //           transition-all duration-300
// // //         "
// // //       >
// // //         More →
// // //       </button>
// // //     </div>
// // //   );
// // // }



// // import type { Review } from "../data/reviews";

// // type Props = {
// //   review: Review;
// //   layout: "grid" | "list";
// // };

// // export default function ReviewCard({ review, layout }: Props) {
// //   return (
// //     <div
// //       className="
// //         group relative overflow-hidden
// //         bg-white rounded-2xl
// //         border border-gray-200
// //         p-6
// //         transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)]
// //         hover:-translate-y-2 hover:scale-[1.02]
// //         hover:shadow-[0_30px_70px_rgba(0,0,0,0.15)]
// //       "
// //     >
// //       {/* ✅ PRIMARY THEME COLOR FILL (AUTOMATIC) */}
// //       <div
// //         className="
// //           absolute inset-0
// //           bg-[rgb(var(--primary))]
// //           translate-y-full
// //           group-hover:translate-y-0
// //           transition-transform duration-500
// //           ease-[cubic-bezier(.22,1,.36,1)]
// //         "
// //       />

// //       {/* SOFT LIGHT OVERLAY */}
// //       <div
// //         className="
// //           absolute inset-0
// //           bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.2),transparent_60%)]
// //           opacity-0 group-hover:opacity-100
// //           transition-opacity duration-500
// //         "
// //       />

// //       {/* CONTENT */}
// //       <div
// //         className={`relative z-10 ${
// //           layout === "list" ? "flex items-start gap-6" : ""
// //         }`}
// //       >
// //         {/* ✅ AVATAR — ONLY THIS IS UPDATED */}
// //         <div className="flex-shrink-0">
// //           <div
// //             className="
// //               w-12 h-12 rounded-full
// //               bg-[rgb(var(--primary))]
// //               text-white
// //               flex items-center justify-center
// //               font-semibold
// //               transition-all duration-300
// //               group-hover:bg-white
// //               group-hover:text-[rgb(var(--primary))]
// //               group-hover:scale-110
// //             "
// //           >
// //             {review.name.charAt(0)}
// //           </div>
// //         </div>

// //         {/* TEXT */}
// //         <div className="flex-1">
// //           <h4 className="font-semibold transition-colors duration-300 text-gray-900 group-hover:text-white">
// //             {review.name}
// //           </h4>

// //           <p className="text-sm transition-colors duration-300 text-gray-500 group-hover:text-white/80">
// //             {review.city}
// //           </p>

// //           <div className="my-2 text-yellow-400">
// //             {"★".repeat(review.rating)}
// //           </div>

// //           <p className="leading-relaxed transition-colors duration-300 text-gray-600 group-hover:text-white/90">
// //             {review.text}
// //           </p>

// //           {review.verified && (
// //             <span className="inline-flex items-center gap-1 mt-3 text-sm font-medium transition-colors duration-300 text-[rgb(var(--primary))] group-hover:text-white">
// //               ✔ Verified Buyer
// //             </span>
// //           )}
// //         </div>
// //       </div>

// //       <button
// //         className="
// //           absolute right-6 bottom-6
// //           text-sm font-medium
// //           text-[rgb(var(--primary))]
// //           opacity-0 translate-y-2
// //           group-hover:opacity-100 group-hover:translate-y-0
// //           group-hover:text-white
// //           transition-all duration-300
// //         "
// //       >
// //         More →
// //       </button>
// //     </div>
// //   );
// // }

// import type { Review } from "../data/reviews";

// type Props = {
//   review: Review;
//   layout: "grid" | "list";
// };

// export default function ReviewCard({ review, layout }: Props) {
//   return (
//     <div
//       className="
//         group relative overflow-hidden
//         bg-white rounded-2xl
//         border border-gray-200
//         p-6
//         transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)]
//         hover:-translate-y-2 hover:scale-[1.02]
//         hover:shadow-[0_30px_70px_rgba(0,0,0,0.15)]
//       "
//     >
//       {/* 🔼 TOP BACKGROUND FILL */}
//       <div
//         className="
//           absolute top-0 left-0 w-full h-1/2
//           bg-emerald-50
//           -translate-y-full
//           group-hover:translate-y-0
//           transition-transform duration-500
//           ease-[cubic-bezier(.22,1,.36,1)]
//         "
//       />

//       {/* 🔽 BOTTOM BACKGROUND FILL */}
//       <div
//         className="
//           absolute bottom-0 left-0 w-full h-1/2
//           bg-emerald-50
//           translate-y-full
//           group-hover:translate-y-0
//           transition-transform duration-500
//           ease-[cubic-bezier(.22,1,.36,1)]
//         "
//       />

//       {/* CONTENT */}
//       <div
//         className={`relative z-10 ${
//           layout === "list" ? "flex items-start gap-6" : ""
//         }`}
//       >
//         {/* AVATAR */}
//         <div className="flex-shrink-0">
//           <div
//             className="
//               w-12 h-12 rounded-full
//               bg-emerald-200 text-emerald-700
//               flex items-center justify-center
//               font-semibold mb-2
//               transition-all duration-300
//               group-hover:scale-110
//               group-hover:bg-white
//               group-hover:text-emerald-600
//             "
//           >
//             {review.name.charAt(0)}
//           </div>
//         </div>

//         {/* TEXT */}
//         <div className="flex-1">
//           <h4 className="font-semibold text-gray-900">
//             {review.name}
//           </h4>

//           <p className="text-sm text-gray-500">
//             {review.city}
//           </p>

//           {/* STARS */}
//           <div className="my-2 text-yellow-500">
//             {"★".repeat(review.rating)}
//           </div>

//           {/* REVIEW TEXT */}
//           <p className="text-gray-600 leading-relaxed">
//             {review.text}
//           </p>

//           {/* VERIFIED */}
//           {review.verified && (
//             <span className="inline-flex items-center gap-1 mt-3 text-sm font-medium text-emerald-600">
//               ✔ Verified Buyer
//             </span>
//           )}
//         </div>
//       </div>

//       {/* MORE BUTTON */}
//       <button
//         className="
//           absolute right-6 bottom-6
//           text-sm font-medium text-emerald-600
//           opacity-0 translate-y-2
//           group-hover:opacity-100 group-hover:translate-y-0
//           transition-all duration-300
//         "
//       >
//         More →
//       </button>
//     </div>
//   );
// }



// import type { Review } from "../data/reviews";

// type Props = {
//   review: Review;
//   layout: "grid" | "list";
// };

// export default function ReviewCard({ review, layout }: Props) {
//   return (
//     <div
//       className="
//         group relative overflow-hidden
//         bg-white rounded-2xl
//         border border-gray-200
//         p-6
//         transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)]
//         hover:-translate-y-2 hover:scale-[1.02]
//         hover:shadow-[0_30px_70px_rgba(0,0,0,0.15)]
//       "
//     >
//       {/* 🔼 TOP BACKGROUND FILL */}
//       <div
//         className="
//           absolute top-0 left-0 w-full h-1/2
//           bg-emerald-50
//           -translate-y-full
//           group-hover:translate-y-0
//           transition-transform duration-500
//           ease-[cubic-bezier(.22,1,.36,1)]
//         "
//       />

//       {/* 🔽 BOTTOM BACKGROUND FILL */}
//       <div
//         className="
//           absolute bottom-0 left-0 w-full h-1/2
//           bg-emerald-50
//           translate-y-full
//           group-hover:translate-y-0
//           transition-transform duration-500
//           ease-[cubic-bezier(.22,1,.36,1)]
//         "
//       />

//       {/* CONTENT */}
//       <div
//         className={`relative z-10 ${
//           layout === "list" ? "flex items-start gap-6" : ""
//         }`}
//       >
//         {/* AVATAR */}
//         <div className="flex-shrink-0">
//           <div
//             className="
//               w-12 h-12 rounded-full
//               bg-emerald-200 text-emerald-700
//               flex items-center justify-center
//               font-semibold mb-2
//               transition-all duration-300
//               group-hover:scale-110
//               group-hover:bg-white
//               group-hover:text-emerald-600
//             "
//           >
//             {review.name.charAt(0)}
//           </div>
//         </div>

//         {/* TEXT */}
//         <div className="flex-1">
//           <h4 className="font-semibold text-gray-900">
//             {review.name}
//           </h4>

//           <p className="text-sm text-gray-500">
//             {review.city}
//           </p>

//           {/* ⭐ STARS — ANIMATED */}
//           <div
//             className="
//               my-2 text-yellow-500
//               inline-block
//               transition-all duration-300
//               group-hover:scale-110
//               group-hover:drop-shadow-[0_0_6px_rgba(250,204,21,0.9)]
//             "
//           >
//             {"★".repeat(review.rating)}
//           </div>

//           {/* REVIEW TEXT */}
//           <p className="text-gray-600 leading-relaxed">
//             {review.text}
//           </p>

//           {/* VERIFIED */}
//           {review.verified && (
//             <span className="inline-flex items-center gap-1 mt-3 text-sm font-medium text-emerald-600">
//               ✔ Verified Buyer
//             </span>
//           )}
//         </div>
//       </div>

//       {/* MORE BUTTON */}
//       <button
//         className="
//           absolute right-6 bottom-6
//           text-sm font-medium text-emerald-600
//           opacity-0 translate-y-2
//           group-hover:opacity-100 group-hover:translate-y-0
//           transition-all duration-300
//         "
//       >
//         More →
//       </button>
//     </div>
//   );
// }


import type { Review } from "../data/reviews";

type Props = {
  review: Review;
  layout: "grid" | "list";
};

export default function ReviewCard({ review, layout }: Props) {
  return (
    <div
      className="
        group relative overflow-hidden
        cursor-pointer
        bg-white rounded-2xl
        border border-gray-200
        p-6

        /* 🌤️ DEFAULT SOFT SHADOW */
        shadow-[0_6px_18px_rgba(0,0,0,0.08)]

        transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)]
        hover:-translate-y-2 hover:scale-[1.02]

        /* 🌥️ HOVER SHADOW */
        hover:shadow-[0_18px_40px_rgba(0,0,0,0.15)]
      "
    >
      {/* 🔼 TOP BACKGROUND FILL */}
      <div
        className="
          absolute top-0 left-0 w-full h-1/2
          bg-emerald-50
          -translate-y-full
          group-hover:translate-y-0
          transition-transform duration-500
          ease-[cubic-bezier(.22,1,.36,1)]
        "
      />

      {/* 🔽 BOTTOM BACKGROUND FILL */}
      <div
        className="
          absolute bottom-0 left-0 w-full h-1/2
          bg-emerald-50
          translate-y-full
          group-hover:translate-y-0
          transition-transform duration-500
          ease-[cubic-bezier(.22,1,.36,1)]
        "
      />

      {/* CONTENT */}
      <div
        className={`relative z-10 ${
          layout === "list" ? "flex items-start gap-6" : ""
        }`}
      >
        {/* AVATAR */}
        <div className="flex-shrink-0">
          <div
            className="
              w-12 h-12 rounded-full
              bg-emerald-200 text-emerald-700
              flex items-center justify-center
              font-semibold mb-2
              transition-all duration-300
              group-hover:scale-110
              group-hover:bg-white
              group-hover:text-emerald-600
            "
          >
            {review.name.charAt(0)}
          </div>
        </div>

        {/* TEXT */}
        <div className="flex-1">
          <h4 className="font-semibold text-gray-900">
            {review.name}
          </h4>

          <p className="text-sm text-gray-500">
            {review.city}
          </p>

          {/* ⭐ STARS — ANIMATED */}
          <div
            className="
              my-2 text-yellow-500 inline-block
              transition-all duration-300
              group-hover:scale-110
              group-hover:drop-shadow-[0_0_6px_rgba(250,204,21,0.9)]
            "
          >
            {"★".repeat(review.rating)}
          </div>

          {/* REVIEW TEXT */}
          <p className="text-gray-600 leading-relaxed">
            {review.text}
          </p>

          {/* VERIFIED */}
          {review.verified && (
            <span className="inline-flex items-center gap-1 mt-3 text-sm font-medium text-emerald-600">
              ✔ Verified Buyer
            </span>
          )}
        </div>
      </div>

      {/* MORE BUTTON */}
      <button
        className="
          absolute right-6 bottom-6
          text-sm font-medium text-emerald-600
          opacity-0 translate-y-2
          group-hover:opacity-100 group-hover:translate-y-0
          transition-all duration-300
        "
      >
        More →
      </button>
    </div>
  );
}
