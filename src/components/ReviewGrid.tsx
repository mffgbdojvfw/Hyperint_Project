// import { useState } from "react";
// import ViewToggle from "./ViewToggle";
// import ReviewCard from "./ReviewCard";
// import reviews from "../data/reviews";

// export default function ReviewGrid() {
//   const [view, setView] = useState<"grid" | "list">("grid");

//   return (
//     <div>
//       {/* Toggle */}
//       <div className="flex justify-end mb-8">
//         <ViewToggle view={view} onChange={setView} />
//       </div>

//       {/* Reviews */}
//       <div
//         className={
//           view === "grid"
//             ? "grid md:grid-cols-2 lg:grid-cols-3 gap-6"
//             : "flex flex-col gap-6"
//         }
//       >
//         {reviews.map((review) => (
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

export default function ReviewGrid() {
  const [view, setView] = useState<"grid" | "list">("grid");

  return (
    <div>
      {/* Toggle */}
      <div className="flex justify-end mb-8">
        <ViewToggle view={view} onChange={setView} />
      </div>

      {/* CARD CONTAINER */}
      <div
        className={
          view === "grid"
            ? "grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            : "flex flex-col gap-6 "
        }
      >
        {reviews.map((review: Review) => (
          <ReviewCard
            key={review.id}
            review={review}
            layout={view}
          />
        ))}
      </div>
    </div>
  );
}
