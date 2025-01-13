import { useEffect } from "react";
useEffect(() => {
  const servicesSection = document.querySelector(".services");
  const bigBall = document.querySelector(".cursor__ball--big");
  const hoverables = servicesSection?.querySelectorAll(".hoverable");

  // Mouse move handler
  const onMouseMove = (e) => {
    const bounds = servicesSection.getBoundingClientRect();
    const isInsideSection =
      e.clientX >= bounds.left &&
      e.clientX <= bounds.right &&
      e.clientY >= bounds.top &&
      e.clientY <= bounds.bottom;

    if (isInsideSection) {
      gsap.to(bigBall, {
        duration: 0.4,
        x: e.pageX - 15,
        y: e.pageY - 15,
      });

      bigBall.style.opacity = "1";
    } else {
      bigBall.style.opacity = "0";
    }
  };

  // Hover handlers
  const onMouseHover = () => {
    gsap.to(bigBall, {
      duration: 0.3,
      scale: 4,
    });
  };

  const onMouseHoverOut = () => {
    gsap.to(bigBall, {
      duration: 0.3,
      scale: 1,
    });
  };

  // Add event listeners
  document.body.addEventListener("mousemove", onMouseMove);
  hoverables?.forEach((hoverable) => {
    hoverable.addEventListener("mouseenter", onMouseHover);
    hoverable.addEventListener("mouseleave", onMouseHoverOut);
  });

  // Cleanup on unmount
  return () => {
    document.body.removeEventListener("mousemove", onMouseMove);
    hoverables?.forEach((hoverable) => {
      hoverable.removeEventListener("mouseenter", onMouseHover);
      hoverable.removeEventListener("mouseleave", onMouseHoverOut);
    });
  };
}, []);
}
import { gsap } from "gsap";

export default function useCustomCursor() {
