import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

/* The following plugin is a Club GSAP perk */
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(SplitText, ScrollTrigger);

type Params = {
  triggerClass: string;
};

function useTextAnimate({ triggerClass }: Params) {
  useGSAP(() => {
    const quote = document.querySelector(triggerClass);
    if (!quote) return;

    const splitQuote = new SplitText(quote, { type: "words" });

    gsap.set(splitQuote.words, {
      opacity: 0.15,
    });
    console.log("Window has loaded");

    gsap.to(splitQuote.words, {
      opacity: 1,
      stagger: 0.1,
      scrollTrigger: {
        trigger: quote,
        start: "top bottom",
        end: "bottom +=50%",
        scrub: 1,
      },
    });
    return () => splitQuote.revert();
  }, []);
}

export default useTextAnimate;
