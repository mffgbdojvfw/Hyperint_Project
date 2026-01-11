// // import { useState } from "react";
// // import ViewToggle from "./ViewToggle";
// // import ReviewCard from "./ReviewCard";
// // import reviews from "../data/reviews";

// // export default function ReviewGrid() {
// //   const [view, setView] = useState<"grid" | "list">("grid");

// //   return (
// //     <div>
// //       {/* Toggle */}
// //       <div className="flex justify-end mb-8">
// //         <ViewToggle view={view} onChange={setView} />
// //       </div>

// //       {/* Reviews */}
// //       <div
// //         className={
// //           view === "grid"
// //             ? "grid md:grid-cols-2 lg:grid-cols-3 gap-6"
// //             : "flex flex-col gap-6"
// //         }
// //       >
// //         {reviews.map((review) => (
// //           <ReviewCard
// //             key={review.id}
// //             review={review}
// //             layout={view}
// //           />
// //         ))}
// //       </div>
// //     </div>
// //   );
// // }



// import { useState } from "react";
// import ViewToggle from "./ViewToggle";
// import ReviewCard from "./ReviewCard";
// import reviews, { type Review } from "../data/reviews";

// export default function ReviewGrid() {
//   const [view, setView] = useState<"grid" | "list">("grid");

//   return (
//     <div>
//       {/* Toggle */}
//       <div className="flex justify-end mb-8">
//         <ViewToggle view={view} onChange={setView} />
//       </div>

//       {/* CARD CONTAINER */}
//       <div
//         className={
//           view === "grid"
//             ? "grid md:grid-cols-2 lg:grid-cols-3 gap-6"
//             : "flex flex-col gap-6 "
//         }
//       >
//         {reviews.map((review: Review) => (
//           <ReviewCard
//             key={review.id}
//             review={review}
//             layout={view}
//           />
//         ))}
//       </div>
//     </div>
//   );
// }



import { useState } from "react";
import ViewToggle from "./ViewToggle";
import ReviewCard from "./ReviewCard";
import reviews, { type Review } from "../data/reviews";

const REVIEWS_PER_PAGE = 6;

export default function ReviewGrid() {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(reviews.length / REVIEWS_PER_PAGE);

  const startIndex = (page - 1) * REVIEWS_PER_PAGE;
  const visibleReviews = reviews.slice(
    startIndex,
    startIndex + REVIEWS_PER_PAGE
  );

  return (
    <div>
      {/* TOGGLE */}
      <div className="flex justify-end mb-8">
        <ViewToggle view={view} onChange={setView} />
      </div>

      {/* REVIEW CARDS */}
      <div
        className={
          view === "grid"
            ? "grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            : "flex flex-col gap-6"
        }
      >
        {visibleReviews.map((review: Review) => (
          <ReviewCard
            key={review.id}
            review={review}
            layout={view}
          />
        ))}
      </div>

      {/* PAGINATION */}
      <div className="flex justify-center gap-3 mt-12">
        {Array.from({ length: totalPages }).map((_, i) => {
          const pageNumber = i + 1;

          return (
            <button
              key={pageNumber}
              onClick={() => setPage(pageNumber)}
              className={`
                w-10 h-10 rounded-lg
                font-medium
                transition-all duration-300
                cursor-pointer
                ${
                  page === pageNumber
                    ? "bg-emerald-600 text-white shadow-md"
                    : "border border-gray-300 text-gray-600 hover:bg-emerald-50"
                }
              `}
            >
              {pageNumber}
            </button>
          );
        })}
      </div>
    </div>
  );
}
