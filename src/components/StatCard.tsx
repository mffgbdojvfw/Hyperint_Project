// // import AnimatedCounter from "./AnimatedCounter";
// // import AnimatedProgress from "./AnimatedProgress";

// // type Props = {
// //   label: string;
// //   value: number;
// //   suffix?: string;
// //   progress?: number;
// //   progressColor?: string;
// //   highlight?: boolean;
// //   delay?: number;
// // };

// // export default function StatCard({
// //   label,
// //   value,
// //   suffix,
// //   progress,
// //   progressColor = "#10b981",
// //   highlight = false,
// //   delay = 0,
// // }: Props) {
// //   return (
// //     <div
// //       className={`
// //         rounded-2xl p-6 text-center
// //         transition-all duration-300
// //         ${highlight ? "bg-amber-50" : "bg-gray-50"}
// //       `}
// //     >
// //       <div className="text-3xl font-bold text-emerald-600">
// //   {Number.isInteger(value) ? (
// //     <>
// //       <AnimatedCounter value={value} />
// //       {suffix}
// //     </>
// //   ) : (
// //     <>
// //       {value}
// //       {suffix}
// //     </>
// //   )}
// // </div>


// //       <div className="text-sm text-gray-500 mt-1">
// //         {label}
// //       </div>

// //       {progress !== undefined && (
// //         <div className="mt-4">
// //           <AnimatedProgress
// //             percentage={progress}
// //             color={progressColor}
// //             delay={delay}
// //           />
// //         </div>
// //       )}
// //     </div>
// //   );
// // }


// import AnimatedCounter from "./AnimatedCounter";
// import AnimatedProgress from "./AnimatedProgress";

// type Props = {
//   label: string;
//   value: number;
//   suffix?: string;
//   progress?: number;
//   progressColor?: string;
//   highlight?: boolean;
//   delay?: number;
// };

// export default function StatCard({
//   label,
//   value,
//   suffix = "",
//   progress,
//   progressColor = "#10b981",
//   highlight = false,
//   delay = 0,
// }: Props) {
//   return (
//     <div
//       className={`
//         rounded-2xl p-6 text-center
//         transition-all duration-300
//         ${highlight ? "bg-amber-50" : "bg-gray-50"}
//       `}
//     >
//       {/* VALUE */}
//       <div className="text-3xl font-bold text-emerald-600">
//         {Number.isInteger(value) ? (
//           <>
//             <AnimatedCounter value={value}/>
//             {suffix}
//           </>
//         ) : (
//           <>
//             {value}
//             {suffix}
//           </>
//         )}
//       </div>

//       {/* LABEL */}
//       <div className="text-sm text-gray-500 mt-1">{label}</div>

//       {/* PROGRESS */}
//       {progress !== undefined && (
//         <div className="mt-4">
//           <AnimatedProgress
//             percentage={progress}
//             color={progressColor}
//             delay={delay}
//           />
//         </div>
//       )}
//     </div>
//   );
// }


import AnimatedCounter from "./AnimatedCounter";
import AnimatedProgress from "./AnimatedProgress";
import { ANALYTICS_ANIMATION } from "../constants/animation";

type Props = {
  label: string;
  value: number;
  suffix?: string;
  progress?: number;
  progressColor?: string;
  highlight?: boolean;
  index: number;
};

export default function StatCard({
  label,
  value,
  suffix = "",
  progress,
  progressColor = "#10b981",
  highlight = false,
  index,
}: Props) {
  const delay = index * ANALYTICS_ANIMATION.stagger;

  return (
    <div
      className={`rounded-2xl p-6 text-center transition-all duration-300 ${
        highlight ? "bg-amber-50" : "bg-gray-50"
      }`}
    >
      {/* VALUE */}
      <div className="text-3xl font-bold text-emerald-600">
        {Number.isInteger(value) ? (
          <>
            <AnimatedCounter
              value={value}
              duration={ANALYTICS_ANIMATION.duration}
              delay={delay}
            />
            {suffix}
          </>
        ) : (
          <>
            {value}
            {suffix}
          </>
        )}
      </div>

      {/* LABEL */}
      <div className="text-sm text-gray-500 mt-1">{label}</div>

      {/* PROGRESS BAR */}
      {progress !== undefined && (
        <div className="mt-4">
          <AnimatedProgress
            percentage={progress}
            color={progressColor}
            duration={ANALYTICS_ANIMATION.duration}
            delay={delay}
          />
        </div>
      )}
    </div>
  );
}
