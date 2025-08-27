import React from "react";
import { featureLists, goodLists } from "../Context";
import Check from "../../public/images/check.png";
import UnderImg from "../../public/images/under-img.jpg";
import { ScrollTrigger } from "gsap/all";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useMediaQuery } from "react-responsive";
gsap.registerPlugin(ScrollTrigger);
const Art = () => {
  const isMobile = useMediaQuery({maxWidth: 767});
  useGSAP(()=>{
    const start = isMobile ? 'top 20%' : 'top top';

    const tl = gsap.timeline({
      scrollTrigger:{
        trigger: '.art',
        start,
        toggleActions: 'play none none reverse',
        scrub: 1.5,
        pin: true,
      }
    })
    tl
    .to('.text', {opacity: 0, ease:'power2.inOut'})
    .to('.will-fade', {opacity: 0, stagger: 0.2, ease: 'power1.inOut'})
    .to('.masked-img', {scale: 0.9, webkitMaskPosition: 'center', webkitMaskSize: '400%', duration: 1, ease: 'power1.inOut'},)
    .to('.masked-content', {opacity: 1, duration: 1, ease: 'power1.inOut'})
  },[])
  return (
    <>
      <div className="art h-screen w-screen">
        <h1 className="text text-[15rem] text-[#505050] font-[ModerFonts] relative top-20 text-center">
          The ART
        </h1>

        <div className="content h-screen flex items-center justify-around w-full relative bottom-80">
          <ul className="will-fade space-y-4 z-10 relative left-40">
            {goodLists.map((feature, index) => (
              <li key={index} className="flex items-center gap-2 text-nowrap">
                <img src={Check} alt="CheckMark" />
                <p>{feature}</p>
              </li>
            ))}
          </ul>
          <div className="cocktail-img z-20">
            <img
              src={UnderImg}
              alt="Image"
              className="masked-img size-full object-contain rounded-4xl"
            />
          </div>
          <ul className="will-fade space-y-4 z-10 relative right-40">
            {featureLists.map((feature, index) => (
              <li
                key={index}
                className="flex items-center justify-start gap-2 text-nowrap"
              >
                <img src={Check} alt="CheckMark" />
                <p>{feature}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="masked-con">
          <h2 className="will-fade text-center text-4xl relative bottom-[27rem]">
            Sip-Worthy Perfection
          </h2>
          <div className="masked-content relative bottom-[32rem] opacity-0 text-center z-100">
            <h3 className="text-3xl">Made with Craft, Poured with <br /> Passion</h3>
            <p className="text-xl">
              This isn’t just a drink. It’s a carefully crafted moment made just
              for you.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Art;
