import React, { useRef, useEffect } from "react";
import Navbar from "../component/Navbar";
import left_leaf from "../assets/images/hero-left-leaf.png";
import right_leaf from "../assets/images/hero-right-leaf.png";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import abt1 from "../assets/images/abt1.png";
import abt2 from "../assets/images/abt2.png";
import abt3 from "../assets/images/abt3.png";
import abt4 from "../assets/images/abt4.png";
import abt5 from "../assets/images/abt5.png";


gsap.registerPlugin(ScrollTrigger);

function Hero() {
  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(
      "h1",
      { y: 150, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power4.out",
        delay: 0.5,
      }
    );

    tl.fromTo(
      ".bro-code",
      { y: 150, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power4.out",
        delay: 0.2,
      }
    );

    gsap
      .timeline({
        scrollTrigger: {
          trigger: ".hero-container",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      })
      .to("#left-leaf", { y: 230 }, 0)

      .to("#right-leaf", { y: -200 }, 0);

    // Scroll-triggered text animation (for "HAVE A DRINK")
    gsap.to(".text-section p", {
      xPercent: -100, // ← Final state (end value)
      scrollTrigger: {
        trigger: ".text-section",
        start: "top center", // ← Animation starts here (xPercent: 0)
        end: "bottom top", // ← Animation ends here (xPercent: -100)
        scrub: 3,
      },
    });
  }, []);

  return (
    <div
      className=" w-full bg-cover bg-black bg-center relative"
      style={{ backgroundImage: "url('/images/noise.png')" }}
    >
      <div className="hero-container relative">
        <div
          className="min-h-screen w-full bg-cover bg-black bg-center relative"
          style={{ backgroundImage: "url('/images/noise.png')" }}
        >
          <div className="pt-5 text-white">
            <Navbar />
          </div>
          <div className="h-full flex justify-center items-start pt-10">
            <h1 className="font-black text-white text-[250px]">MOJITO</h1>
          </div>
          {/* Leaves */}
          <img
            src={left_leaf}
            alt="left leaf"
            id="left-leaf"
            className="left-leaf absolute top-60 left-0 w-40 h-70"
          />
          <img
            id="right-leaf"
            src={right_leaf}
            alt="right leaf"
            className="right-leaf absolute top-5 right-0 w-40 h-70"
          />
          {/* Text content */}
          <div className="flex justify-between mx-10 mt-20">
            <div className="bro-code">
              <p className="text-white text-xl">Cool. Crisp. Classic.</p>
              <p className="text-[#E7D393] font-bold text-5xl">
                Sip the Spirit <br /> of Summer
              </p>
            </div>
            <div className="bro-code">
              <p className="text-white text-xl max-w-sm">
                Every cocktail on our menu is a blend of premium ingredients,
                creative flair, and timeless recipes — designed to delight your
                senses.
              </p>
              <p className="text-white text-xl text-end pr-10 max-w-sm pt-5">
                -view Mocktail
              </p>
            </div>
          </div>
          {/* Video */}/
        </div>
      </div>

      {/* section 2 for have a drink */}
      <div
        className="text-section relative z-20 h-screen w-full bg-cover bg-black bg-center flex items-center justify-center overflow-x-visible "
        style={{ backgroundImage: "url('/images/noise.png')" }}
      >
        <p className="text-white text-center text-[200px] md:text-[350px] lg:text-[450px] leading-none  ">
          Ri<span className="">zzzzzz</span>
        </p>
      </div>

      <div className="  w-full bg-cover bg-black  p-12 ">
        <div className="flex  justify-between">
          <div className="">
            <div className="bg-white inline-block text-black px-5 rounded-full text-center py-3 text-2xl font-semibold text-wrap">
              <p>Best Cocktails </p>
            </div>
            <div>
              <p className="text-white px-5 py-5 font-bold text-5xl">
                Where every <br />
                Detail-matters<br></br> to us.{" "}
              </p>
            </div>
          </div>

          <div className=" text-white">
            <div className="w-lg text-xl pt-15">
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam
                aspernatur laudantium modi, nobis perferendis suscipit
                necessitatibus quas magni labore consequuntur harum temporibus
                error nesciunt expedita.
              </p>
            </div>

            <div className="flex justify-between pt-10 ">
              <div>
                <p className="text-lg"> 4.5/5</p>
                <p>more than 12000+ customers</p>
              </div>

              <div className="bg-gray-600 py-3 px-5 rounded-full flex ">
                <div className="bg-white w-12 h-12 rounded-full"></div>
                <div className="bg-white w-12 h-12 rounded-full"></div>
                <div className="bg-white w-12 h-12 rounded-full"></div>
                <div className="bg-white w-12 h-12 rounded-full"></div>
                
                
              </div>
            </div>
          </div>
        </div>


        <div className="grid grid-cols-4 grid-rows-2 px-5">

          <div className="col-span-1 row-span-1">
            <img src={abt1} alt="" />
          </div>

          <div className="col-span-2 row-span-1">
            <img src={abt3} alt="" />
          </div>

          <div className="col-span-1 row-span-1">
            <img src={abt5} alt="" />
          </div>
          <div className="col-span-1 row-span-1">
            <img src={abt4} alt="" />
          </div>
          <div className="col-span-2  row-span-1">
            <img src={abt2} alt="" />
          </div>

        </div>
      </div>
    </div>
  );
}

export default Hero;
