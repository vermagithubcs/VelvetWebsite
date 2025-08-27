import React from "react";
import gsap from 'gsap';
import Img1 from "../../public/images/abt1.png";
import Img2 from "../../public/images/abt2.png";
import Img3 from "../../public/images/abt5.png";
import Img4 from "../../public/images/abt3.png";
import Img5 from "../../public/images/abt4.png";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/all";
const About = () => {
  useGSAP(()=>{
    const titleSplit = SplitText.create('.about h2',{
      type: 'words'
    })

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.about',
        start: 'top center'
      }
    })
    tl
    .from(titleSplit.words,{
      opacity: 0, duration: 1, yPercent: 100, ease: 'expo.out', stagger: 0.02
    })
    .from('.box',{
      opacity: 0, duration: 1, ease: 'power1.inOut', stagger: 0.4,
    },'-=0.5')
  })
  return (
    <>
      <div className="about h-auto mt-20 w-screen px-4 md:px-16 py-10">
        <div className="top flex flex-col md:flex-row items-start md:items-center justify-between gap-10 md:gap-20">
          <div className="left flex-1">
            <button className="bg-white text-lg md:text-2xl cursor-pointer text-black px-6 py-2 rounded-2xl font-semibold mb-6 shadow-md">
              Best Cocktails
            </button>
            <h2 className="text-3xl md:text-6xl font-[ModerFonts] font-bold leading-tight text-[#E7D393] mb-4">
              Where every detail <br className="hidden md:block" /> matters – from muddle <br className="hidden md:block" /> to garnish
            </h2>
          </div>
          <div className="right flex-1">
            <h2 className="text-base md:text-xl text-white/90 leading-relaxed mb-6">
              Every cocktail we serve is a reflection of our obsession with detail — from the first muddle to the final garnish. That care is what turns a simple drink into something truly memorable.
            </h2>
            <div className="rating flex items-center gap-3">
              <span className="text-2xl md:text-3xl font-bold text-[#E7D393]">4.5</span>
              <span className="text-lg md:text-xl text-white/70">/5</span>
              <p className="ml-4 text-sm md:text-base text-white/60">More than <span className="font-semibold text-[#E7D393]">+12,000</span> customers</p>
            </div>
          </div>
        </div>
        <div className="image grid grid-cols-1 md:grid-cols-3 gap-4 mt-10">
          {/* Top Row */}
          <div className="box noise">
            <img
              className="h-60 w-full object-cover rounded-2xl"
              src={Img1}
              alt="Image 1"
            />
          </div>
          <div className="box">
            <img
              className="h-60 w-full object-cover rounded-2xl"
              src={Img2}
              alt="Image 2"
            />
          </div>
          <div className="box">
            <img
              className="h-60 w-full object-cover rounded-2xl"
              src={Img3}
              alt="Image 3"
            />
          </div>

          {/* Bottom Row */}
          <div className="box md:col-span-2">
            <img
              className="h-60 w-full object-cover rounded-2xl"
              src={Img4}
              alt="Image 4"
            />
          </div>
          <div className="box">
            <img
              className="h-60 w-full object-cover rounded-2xl"
              src={Img5}
              alt="Image 5"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
