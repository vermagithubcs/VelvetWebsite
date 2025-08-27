import React, { useRef } from "react";
import Noise from "../../public/images/noise.png";
import leftLeaf from "../../public/images/hero-left-leaf.png";
import rightLeaf from "../../public/images/hero-right-leaf.png";
import videoGlass from "../../public/videos/output.mp4";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/all";
import gsap from "gsap";
import { useMediaQuery } from "react-responsive";
import ScrollTrigger from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger, SplitText);
const Homescreen = () => {
  const videoRef = useRef(null);
  const isMobile = useMediaQuery({ maxWidth: 767 });

  useGSAP(() => {
    const heroSplit = new SplitText(".title", { type: "chars, words" });
    const paragraphSplit = new SplitText(".paragraph", { type: "lines" });

    gsap.from(heroSplit.chars, {
      duration: 1,
      opacity: 0,
      yPercent: 50,
      stagger: 0.3,
      ease: "power2.out",
    });
    gsap.from(paragraphSplit.lines, {
      opacity: 0,
      yPercent: 100,
      duration: 1.5,
      ease: "power2.inOut",
      stagger: 0.5,
      delay: 0.5,
    });
    gsap
      .timeline({
        scrollTrigger: {
          trigger: "#hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      })
      .to(".left-leaf", { y: 200 }, 0)
      .to(".right-leaf", { y: -200 }, 0);

    const startValue = isMobile ? "top 50%" : "center 60%";
    const endValue = isMobile ? "120% top" : "bottom top";

    let tl = gsap.timeline({
        scrollTrigger: {
           trigger: "video",
           start: startValue,
           end: endValue,
           scrub: true,
           pin: true,
        },
       });
       
       videoRef.current.onloadedmetadata = () => {
        tl.to(videoRef.current, {
           currentTime: videoRef.current.duration,
        });
       };
  }, []);
  return (
    <>
      {/* Hero Section */}
      <section
        id="hero"
        className="h-screen relative w-screen"
      >
        {/* Background video */}
        <video
          className="absolute inset-0  w-full h-full mix-blend-overlay z-0 pointer-events-none object-fill"
          ref={videoRef}
          src={videoGlass}
          muted
          playsInline
          preload="auto"
        ></video>

        <h1
          className="title uppercase text-[15rem] top-60 left-1/2 absolute 
     transform -translate-x-1/2 -translate-y-1/2 text-white 
     font-[ModernFonts] text-nowrap z-10"
        >
          Mojito
        </h1>

        <img className="left-leaf relative top-50 z-10" src={leftLeaf} alt="Leaf" />
        <img
          className="right-leaf absolute right-0 top-10 z-10"
          src={rightLeaf}
          alt="Leaf"
        />

        <div className="paragraph left-text absolute bottom-20 left-40 z-10">
          <p className="text-2xl">Cool. Crisp. Classic.</p>
          <h2 className="text-[#E7D393] text-4xl tracking-wider">
            Sip the Spirit <br /> of Summer
          </h2>
        </div>

        <div className="paragraph absolute bottom-20 right-40 z-10">
          <h3 className="text-2xl">
            Every cocktail on our menu is a <br />
            blend of premium ingredients, <br />
            creative flair, and timeless recipes <br />
            — designed to delight your <br /> senses.
          </h3>
          <button className="cursor-pointer relative top-9">View cocktails</button>
        </div>
      </section>
    </>
  );
};

export default Homescreen;
