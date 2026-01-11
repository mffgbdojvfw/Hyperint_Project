// type Props = {
//   stars: number;
//   percentage: number;
//   count: number;
//   color: string;
// };

// export default function RatingBar({
//   stars,
//   percentage,
//   count,
//   color,
// }: Props) {
//   return (
//     <div className="flex items-center gap-4">
//       <div className="w-20 text-sm font-medium">
//         {stars} ★
//       </div>

//       <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
//         <div
//           className="h-full rounded-full transition-all duration-700 ease-out"
//           style={{
//             width: `${percentage}%`,
//             backgroundColor: color,
//           }}
//         />
//       </div>

//       <div className="w-14 text-right text-sm text-gray-700">
//         {count}
//       </div>
//     </div>
//   );
// }



import { useEffect, useState } from "react";

type Props = {
  stars: number;
  percentage: number;
  count: number;
  color: string;
  delay?: number;
};

export default function RatingBar({
  stars,
  percentage,
  count,
  color,
  delay = 0,
}: Props) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setWidth(percentage);
    }, delay);

    return () => clearTimeout(timer);
  }, [percentage, delay]);

  return (
    <div className="flex items-center gap-4">
      {/* Stars */}
      <div className="w-20 text-sm font-medium">
        {stars} ★
      </div>

      {/* Bar */}
      <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700 ease-out"
          style={{
            width: `${width}%`,
            backgroundColor: color,
          }}
        />
      </div>

      {/* Count */}
      <div className="w-14 text-right text-sm text-gray-700">
        {count}
      </div>
    </div>
  );
}
