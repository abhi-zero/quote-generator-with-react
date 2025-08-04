import { useRef, useEffect } from "react";

function BgIntractiveCircle() {
  const circleRef = useRef(null);

  useEffect(() => {
    function moveCircle(e) {
      const circle = circleRef.current;
      if (circle) {
        circle.style.left = `${e.clientX - 50}px`;
        circle.style.top = `${e.clientY - 50}px`;
      }
    }

    document.addEventListener("mousemove", moveCircle);

    return () => {
      document.removeEventListener("mousemove", moveCircle);
    };
  }, []);

  return (
    <div
      ref={circleRef}
      className="circle w-28 h-28 bg-[#9ede1e] rounded-full blur-xl -z-10"
    ></div>
  );
}

export default BgIntractiveCircle;
