/* eslint-disable react/prop-types */
import { useInView } from "../hooks/useInView";

const directionMap = {
  up: "translate-y-7",
  down: "-translate-y-7",
  left: "translate-x-7",
  right: "-translate-x-7",
  scale: "scale-95",
};

export default function Reveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}) {
  const [ref, isVisible] = useInView();
  const hiddenTransform = directionMap[direction] || "translate-y-7";

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out will-change-transform ${
        isVisible
          ? "opacity-100 translate-y-0 translate-x-0 scale-100"
          : `opacity-0 ${hiddenTransform}`
      } ${className}`}
    >
      {children}
    </div>
  );
}
