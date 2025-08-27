import React from "react";
import footerLeafRight from "../../public/images/footer-right-leaf.png";
import footerLeafLeft from "../../public/images/footer-left-leaf.png";
import { openingHours, socials } from "../Context";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/all";
import gsap from "gsap";
gsap.registerPlugin(SplitText);
const Contact = () => {
  useGSAP(() => {
    const titleSplit = SplitText.create(".footer-content h1", {
      type: "words",
    });
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".contact",
        start: "top center",
      },
      ease: "power1.inOut",
    });
    tl.from(titleSplit.words, {
      opacity: 0,
      yPercent: 100,
      stagger: 0.03,
    }).from(".second h3, .contact h2", {
      opacity: 0,
      yPercent: 100,
      stagger: 0.02,
    });
  });
  return (
    <footer className="contact h-screen w-screen">

      <div className="left absolute h-screen w-screen">
        <img
          className="left-leaf absolute bottom-0 left-0"
          src={footerLeafLeft}
          alt="Left Image"
        />
        <img
          className="right-leaf absolute right-0"
          src={footerLeafRight}
          alt="Leaf Image"
        />
      </div>
      <div className="footer-content mt-60 flex flex-col items-center justify-center h-screen gap-10 px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-2 tracking-wide text-center">
          Where to Find Us
        </h1>
        <div className="second flex flex-col items-center mb-4">
          <h3 className="text-lg md:text-xl font-semibold mb-1">
            Visit Our Bar
          </h3>
          <h3 className="text-base md:text-lg text-gray-300 text-center">
            456, Raq Blvd. #404, Los Angeles, CA 90210
          </h3>
        </div>
        <div className="contact flex flex-col items-center mb-4">
          <h2 className="text-lg md:text-xl font-semibold mb-1">Contact Us</h2>
          <h2 className="text-base md:text-lg text-gray-300">(555) 987-6543</h2>
          <h2 className="text-base md:text-lg text-gray-300">
            support@jsmcocktail.com
          </h2>
        </div>
        <div className="hours flex flex-col items-center mb-4">
          <h2 className="text-lg md:text-xl font-semibold mb-1">
            Open Every Day
          </h2>
          <div className="flex flex-col gap-1">
            {openingHours.map((hours, index) => (
              <h2 key={index} className="text-base md:text-lg text-gray-300">
                {hours.day}: {hours.time}
              </h2>
            ))}
          </div>
        </div>
        <div className="social flex flex-row items-center gap-6 mt-2">
          {socials.map((social, index) => (
            <a
              key={index}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-110 transition-transform duration-200"
            >
              <img
                src={social.icon}
                alt={social.name + " Icon"}
                className="w-8 h-8 md:w-10 md:h-10 object-contain cursor-pointer"
              />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Contact;
