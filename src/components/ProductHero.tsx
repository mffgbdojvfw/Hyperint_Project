// // // import Button from "./Button";

// // // export default function ProductHero() {
// // //   return (
// // //     <section className="grid md:grid-cols-2 gap-14 items-center">
// // //       <div>
// // //         <span className="text-sm uppercase tracking-wide text-gray-500">
// // //           MaskaButters
// // //         </span>

// // //         <h1 className="text-5xl font-extrabold text-gray-900 mt-2 mb-6">
// // //           MaskaButters Natural Face Oil
// // //         </h1>

// // //         <p className="text-lg text-gray-600 mb-8">
// // //           Cold-pressed, chemical-free skincare loved by thousands.
// // //         </p>

// // //         <div className="flex gap-4">
// // //           <Button>Add to Cart</Button>
// // //           <Button variant="secondary">View Reviews</Button>
// // //         </div>
// // //       </div>

// // //       <div className="flex justify-center">
// // //         <img
// // //           src="https://via.placeholder.com/420x420"
// // //           alt="MaskaButters"
// // //           className="rounded-3xl shadow-xl"
// // //         />
// // //       </div>
// // //     </section>
// // //   );
// // // }



// // import Button from "./Button";

// // export default function ProductHero() {
// //   return (
// //     <section className="grid md:grid-cols-2 gap-14 items-center">
// //       {/* TEXT CONTENT */}
// //       <div>
// //         <span className="text-sm uppercase tracking-wide text-gray-500">
// //           MaskaButters
// //         </span>

// //         <h1 className="text-5xl font-extrabold text-gray-900 mt-2 mb-6">
// //           MaskaButters Natural Face Oil
// //         </h1>

// //         <p className="text-lg text-gray-600 mb-8">
// //           Cold-pressed, chemical-free skincare loved by thousands.
// //         </p>

// //         <div className="flex gap-4">
// //           <Button>Add to Cart</Button>
// //           <Button variant="secondary">View Reviews</Button>
// //         </div>
// //       </div>

// //       {/* IMAGE */}
// //       <div className="flex justify-center">
// //         <img
// //           src="../../public/product-hero.gif"
// //           alt="MaskaButters Face Oil"
// //           className="
// //             w-full max-w-md
// //             rounded-3xl
// //             shadow-[0_30px_60px_rgba(0,0,0,0.25)]
// //             object-cover
// //           "
// //         />
// //       </div>
// //     </section>
// //   );
// // }

// import Button from "./Button";

// export default function ProductHero() {
//   return (
//     <section className="grid md:grid-cols-2 gap-14 items-center">
//       {/* TEXT CONTENT */}
//       <div>
//         <span className="text-sm uppercase tracking-wide text-gray-500">
//           MaskaButters
//         </span>

//         <h1 className="text-5xl font-extrabold text-gray-900 mt-2 mb-6">
//           MaskaButters Natural Face Oil
//         </h1>

//         <p className="text-lg text-gray-600 mb-8">
//           Cold-pressed, chemical-free skincare loved by thousands.
//         </p>

//         <div className="flex gap-4">
//           <Button>Add to Cart</Button>
//           <Button variant="secondary">View Reviews</Button>
//         </div>
//       </div>

//       {/* IMAGE */}
//       {/* IMAGE */}
// {/* IMAGE */}
// {/* IMAGE */}
// <div className="flex justify-center">
//   <img
//     src="/prodcut-hero1.jpg"
//     alt="MaskaButters Face Oil"
//     className="
//       h-[420px] md:h-[520px]
//       w-auto
//       rounded-3xl
//       shadow-[0_30px_60px_rgba(0,0,0,0.25)]
//       object-cover
//     "
//   />
// </div>


//     </section>
//   );
// }




import { useEffect, useState } from "react";
import Button from "./Button";

const images = [
  "/product-hero01.jpg",
  "/product-hero02.gif",
  "/product-hero03.jpg",
];

export default function ProductHero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="-mt-22 grid md:grid-cols-[1fr_1.3fr] gap-14 items-start">

      {/* TEXT CONTENT */}
<div className="flex flex-col justify-center h-full">
  <span className="text-sm uppercase tracking-wide text-gray-500">
    MaskaButters
  </span>

  <h1 className="text-5xl font-extrabold text-gray-900 mt-2 mb-6">
    MaskaButters Natural Face Oil
  </h1>

  <p className="text-lg text-gray-600 mb-8 max-w-xl">
    Cold-pressed, chemical-free skincare loved by thousands.
  </p>

  <div className="flex gap-4">
    <Button>Add to Cart</Button>
    <Button variant="secondary">View Reviews</Button>
  </div>
</div>

      {/* IMAGE CAROUSEL — SLIDE TRANSITION */}
{/* IMAGE CAROUSEL — PREMIUM FADE */}
<div
  className="
    relative
    w-full
    h-[480px] md:h-[600px]
    overflow-hidden
    rounded-3xl
    flex items-center justify-center
  "
>
  {images.map((src, index) => (
    <img
      key={src}
      src={src}
      alt="MaskaButters Face Oil"
      className={`
        absolute
        max-h-full max-w-full
        object-contain

        transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)]

        ${
          index === current
            ? "opacity-100 scale-100 translate-y-0 blur-0"
            : "opacity-0 scale-[1.03] translate-y-2 blur-sm"
        }
      `}
    />
  ))}
</div>


    </section>
  );
}
