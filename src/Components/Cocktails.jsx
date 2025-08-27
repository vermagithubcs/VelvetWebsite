import React, { useRef } from "react";
import leftLeaf from "../../public/images/cocktail-left-leaf.png";
import RightLeaf from "../../public/images/cocktail-right-leaf.png";
import { cocktailLists, mockTailLists } from "../Context";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
gsap.registerPlugin(ScrollTrigger)
const Cocktails = () => {
  const leftRef = useRef(null);
  const rightRef = useRef(null);
    useGSAP(()=>{
        const tl = gsap.timeline({
            scrollTrigger:{
              trigger: '.cocktails',
              start: 'top 30%',
              end: 'bottom 80%', 
              scrub: true,
            }
        })
        tl
        .from(leftRef.current,{
            x: -100, y: 100,
        })
        .from(rightRef.current,{
          x: 100, y: 100,
        })
    })
  return (
    <>
      <section className="cocktails h-screen w-screen relative overflow-hidden">
        {/* Decorative Leaves */}
        <div className="absolute bottom-0 left-0 z-10">
          <img ref={leftRef} src={leftLeaf} alt="Left Leaf" className="w-40 md:w-60" />
        </div>
        <div className="absolute bottom-0 right-0 z-10">
          <img ref={rightRef} id="right-leaf" src={RightLeaf} alt="Right Leaf" className="w-40 md:w-60" />
        </div>

        {/* Cocktails Lists */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-around gap-10 md:gap-24 w-full h-full relative z-20 px-4 md:px-20 py-16">
          <div className=" rounded-xl p-8 w-full md:w-1/2 max-w-lg">
            <div>
              <h2 className="text-2xl font-bold mb-6 text-[#E7D393]">Most Popular Cocktails:</h2>
              <ul className="space-y-6">
                {cocktailLists.map(({ name, country, detail, price }) => (
                  <li
                    className="flex items-center justify-between gap-6 rounded-lg p-4"
                    key={name}
                  >
                    <div>
                      <h3 className="text-lg font-semibold text-[#E7D393]">{name}</h3>
                      <p className="text-sm text-white/80">
                        {country} | {detail}
                      </p>
                    </div>
                    <span className="text-[#E7D393] font-bold">- {price}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className=" rounded-xl shadow-lg p-8 w-full md:w-1/2 max-w-lg">
            <div>
              <h2 className="text-2xl font-bold mb-6 text-[#E7D393]">Most Loved Cocktails:</h2>
              <ul className="space-y-6">
                {mockTailLists.map(({ name, country, detail, price }) => (
                  <li
                    className="flex items-center justify-between gap-6  rounded-lg p-4"
                    key={name}
                  >
                    <div>
                      <h3 className="text-lg font-semibold text-[#E7D393]">{name}</h3>
                      <p className="text-sm text-white/80">
                        {country} | {detail}
                      </p>
                    </div>
                    <span className="text-[#E7D393] font-bold">- {price}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Cocktails;
