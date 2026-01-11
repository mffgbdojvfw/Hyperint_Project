import { useEffect, useState } from "react";

type Props = {
  value: number;
  duration: number;
  delay: number;
};

export default function AnimatedCounter({
  value,
  duration,
  delay,
}: Props) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let start = 0;
    const steps = value;
    const stepTime = duration / steps;

    const startTimer = setTimeout(() => {
      const interval = setInterval(() => {
        start += 1;
        setDisplay(start);
        if (start >= value) clearInterval(interval);
      }, stepTime);
    }, delay);

    return () => clearTimeout(startTimer);
  }, [value, duration, delay]);

  return <>{display}</>;
}
