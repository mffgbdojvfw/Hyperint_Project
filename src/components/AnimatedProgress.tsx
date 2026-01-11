// import { useEffect, useState } from "react";

// type Props = {
//   percentage: number;
//   color: string;
//   delay?: number;
// };

// export default function AnimatedProgress({
//   percentage,
//   color,
//   delay = 0,
// }: Props) {
//   const [width, setWidth] = useState(0);

//   useEffect(() => {
//     const t = setTimeout(() => setWidth(percentage), delay);
//     return () => clearTimeout(t);
//   }, [percentage, delay]);

//   return (
//     <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
//       <div
//         className="h-full rounded-full transition-all duration-700 ease-out"
//         style={{
//           width: `${width}%`,
//           backgroundColor: color,
//         }}
//       />
//     </div>
//   );
// }



import { useEffect, useState } from "react";

type Props = {
  percentage: number;
  color: string;
  duration: number;
  delay: number;
};

export default function AnimatedProgress({
  percentage,
  color,
  duration,
  delay,
}: Props) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setWidth(percentage), delay);
    return () => clearTimeout(t);
  }, [percentage, delay]);

  return (
    <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
      <div
        className="h-full rounded-full ease-out"
        style={{
          width: `${width}%`,
          backgroundColor: color,
          transition: `width ${duration}ms cubic-bezier(0.4, 0, 0.2, 1)`,
        }}
      />
    </div>
  );
}
