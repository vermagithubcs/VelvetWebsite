import React, { useState, useRef } from "react";
import leftLeaf from "../../public/images/slider-left-leaf.png";
import rightLeaf from "../../public/images/slider-right-leaf.png";
import leftArrow from "../../public/images/right-arrow.png";
import rightArrow from "../../public/images/left-arrow.png";
import { cocktailSliderLists } from "../Context";
import { useGSAP } from "@gsap/react";
import gsap from 'gsap';
const Menu = () => {
  const contentRef = useRef(null);
  const [currentIndex, setcurrentIndex] = useState(0);

  useGSAP(()=>{
    gsap.fromTo('.recipe', {opacity: 0}, {opacity: 1, duration: 1});
    gsap.fromTo('.cocktail img', {opacity: 0, xPercent: -100},{
      xPercent: 0, opacity: 1, duration: 1, ease: 'power1.inOut'
    })
    gsap.fromTo('.details h2',{yPercent: 100, opacity: 0},{
      yPercent: 0, opacity: 100, ease: 'power1.inOut'
    })
  },[currentIndex])
  const totalCocktails = cocktailSliderLists.length;
  const goSlider = (index) => {
    const newIndex = (index + totalCocktails) % totalCocktails;
    setcurrentIndex(newIndex);
  };

  const currentName = cocktailSliderLists[currentIndex];
  const preName =
    cocktailSliderLists[
      (currentIndex - 1 + cocktailSliderLists.length) %
        cocktailSliderLists.length
    ];
  const nextName =
    cocktailSliderLists[(currentIndex + 1) % cocktailSliderLists.length];

  return (
    <section className="min-h-screen relative w-screen">
      <div className="leftImage absolute left-0 bottom-0">
        <img src={leftLeaf} alt="Left-Image" />
      </div>
      <div className="rightImage absolute right-0 top-0">
        <img src={rightLeaf} alt="Right-Image" />
      </div>
      <nav className="w-full relative top-40 flex items-center justify-evenly">
        {cocktailSliderLists.map((cocktail, index) => {
          const isActive = index === currentIndex;
          return (
            <button
              className={`${
                isActive
                  ? "text-white border-white"
                  : "text-white/50 border-white/50"
              } border-b border-white gap-2 h-10 w-60 font-[ModerFonts] text-4xl text-nowrap cursor-pointer`}
              key={cocktail.id}
              onClick={() => goSlider(index)}
            >
              {cocktail.name}
            </button>
          );
        })}
      </nav>

      <div className="content">
        <div className="arrow">
          <div className="left flex flex-col-reverse gap-2 absolute left-0 top-80">
            <button
              onClick={() => goSlider(currentIndex - 1)}
              className="cursor-pointer"
            >
              <img src={leftArrow} alt="Previous"/>
            </button>
            <span className="prevName text-3xl font-[ModerFonts]">
              {preName.name}
            </span>
          </div>
          <div className="next font-[ModerFonts] flex flex-col-reverse gap-2 absolute right-0 top-80">
            <button
            className="cursor-pointer p-2"
              onClick={() => goSlider(currentIndex + 1)}
            >
              <img src={rightArrow} alt="Next" />
            </button>
            <span className="nextName text-3xl text-wrap">{nextName.name}</span>
          </div>
          <div className="cocktail absolute left-[30rem] top-[15rem]">
            <img src={currentName.image} alt={currentName.name} />
          </div>
        </div>
        <div className="recipe relative left-20 top-[35rem] flex justify-around">
          <div ref={contentRef} className="info">
            <p className="text-xl">Recipe Info: </p>
            <p className="text-[#E7D393] text-3xl">{currentName.name}</p>
          </div>
          <div className="details">
            <h2 className="text-3xl mb-2">{currentName.title}</h2>
            <p className="w-96 text-xl">{currentName.description}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Menu;
