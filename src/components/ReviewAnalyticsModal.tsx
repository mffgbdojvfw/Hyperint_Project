// import { useEffect } from "react";
// import RatingBar from "./RatingBar";

// type Props = {
//   open: boolean;
//   onClose: () => void;
// };

// export default function ReviewAnalyticsModal({ open, onClose }: Props) {
//   // Lock scroll when modal open
//   useEffect(() => {
//     document.body.style.overflow = open ? "hidden" : "auto";
//   }, [open]);

//   if (!open) return null;

//   return (
//     <div className="fixed inset-0 z-50">
//       {/* BACKDROP */}
//       <div
//         className="
//           absolute inset-0 bg-black/40
//           backdrop-blur-sm
//           transition-opacity duration-300
//         "
//         onClick={onClose}
//       />

//       {/* MODAL */}
//       <div
//         className="
//           absolute inset-0 flex items-center justify-center
//           p-4
//         "
//       >
//         <div
//           className="
//             w-full max-w-4xl
//             bg-white rounded-3xl
//             shadow-2xl
//             p-8
//             relative
//             animate-modalIn
//           "
//         >
//           {/* CLOSE */}
//           <button
//             onClick={onClose}
//             className="
//               absolute top-4 right-4
//               text-gray-400 hover:text-gray-700
//               text-2xl
//             "
//           >
//             ✕
//           </button>

//           {/* HEADER */}
//           <h2 className="text-2xl font-bold mb-2">
//             Review Insights
//           </h2>
//           <p className="text-gray-500 mb-8">
//             Detailed analytics for MaskaButters reviews
//           </p>

//           {/* STATS */}
//           <div className="grid md:grid-cols-4 gap-6 mb-10">
//   <StatCard
//     label="Average Rating"
//     value={4.8}
//     suffix=" ★"
//     delay={100}
//   />

//   <StatCard
//     label="Total Reviews"
//     value={262}
//     progress={100}
//     progressColor="#f59e0b"
//     delay={200}
//   />

//   <StatCard
//     label="Verified Reviews"
//     value={218}
//     suffix=""
//     progress={83}
//     progressColor="#22c55e"
//     highlight
//     delay={300}
//   />

//   <StatCard
//     label="Recent Reviews"
//     value={13}
//     suffix=""
//     delay={400}
//   />
// </div>


//           {/* RATING BREAKDOWN */}
//           <h3 className="text-lg font-semibold mb-4">
//             Detailed Rating Breakdown
//           </h3>

//           <div className="space-y-4">
           
//   <RatingBar stars={5} percentage={71} count={187} color="#10b981" delay={100} />
//   <RatingBar stars={4} percentage={17} count={45} color="#22c55e" delay={200} />
//   <RatingBar stars={3} percentage={7} count={18} color="#f59e0b" delay={300} />
//   <RatingBar stars={2} percentage={3} count={8} color="#ef4444" delay={400} />
//   <RatingBar stars={1} percentage={2} count={4} color="#dc2626" delay={500} />


//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// function StatCard({ label, value }: { label: string; value: string }) {
//   return (
//     <div className="bg-gray-50 rounded-2xl p-6 text-center">
//       <div className="text-3xl font-bold text-emerald-600">
//         {value}
//       </div>
//       <div className="text-sm text-gray-500 mt-1">
//         {label}
//       </div>
//     </div>
//   );
// }




import { useEffect } from "react";
import RatingBar from "./RatingBar";
import StatCard from "./StatCard";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function ReviewAnalyticsModal({ open, onClose }: Props) {
  // Lock body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* BACKDROP */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* MODAL CONTAINER */}
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div
          className="
            w-full max-w-5xl
            bg-white rounded-3xl
            shadow-2xl
            p-8
            relative
            animate-modalIn
          "
        >
          {/* CLOSE BUTTON */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-2xl text-gray-400 hover:text-gray-700"
          >
            ✕
          </button>

          {/* HEADER */}
          <h2 className="text-2xl font-bold mb-2">Review Insights</h2>
          <p className="text-gray-500 mb-10">
            Detailed analytics for MaskaButters reviews
          </p>

          {/* STATS */}
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            <StatCard
  label="Average Rating"
  value={4.8}
  suffix=" ★"
  index={0}
/>

<StatCard
  label="Total Reviews"
  value={262}
  progress={100}
  progressColor="#f59e0b"
  index={1}
/>

<StatCard
  label="Verified Reviews"
  value={218}
  progress={83}
  progressColor="#22c55e"
  highlight
  index={2}
/>

<StatCard
  label="Recent Reviews"
  value={13}
  index={3}
/>

          </div>

          {/* RATING BREAKDOWN */}
          <h3 className="text-lg font-semibold mb-4">
            Detailed Rating Breakdown
          </h3>

          <div className="space-y-4">
            <RatingBar stars={5} percentage={71} count={187} color="#10b981" delay={100} />
            <RatingBar stars={4} percentage={17} count={45} color="#22c55e" delay={200} />
            <RatingBar stars={3} percentage={7} count={18} color="#f59e0b" delay={300} />
            <RatingBar stars={2} percentage={3} count={8} color="#ef4444" delay={400} />
            <RatingBar stars={1} percentage={2} count={4} color="#dc2626" delay={500} />
          </div>
        </div>
      </div>
    </div>
  );
}
