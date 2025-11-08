import React, { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function Navbar() {
  const navRef = useRef(null);

  const navItems = [
    { name: "Cocktails", path: "/cocktails" },
    { name: "About", path: "/about" },
    { name: "The Art", path: "/theart" },
    { name: "Contact", path: "/contact" },
  ];

  useEffect(() => {
    // 🌫️ Scroll-triggered blur and background animation
    gsap.fromTo(
      navRef.current,
      { backgroundColor: 'transparent' },
      {
        backgroundColor: 'rgba(0,0,0,0.5)',
        backdropFilter: 'blur(10px)',
        duration: 1,
        ease: 'power1.inOut',
        scrollTrigger: {
          trigger: navRef.current,
          start: 'top top',
          end: '+=200',
          scrub: true,
        },
      }
    );

    // 🎬 Intro animation for brand name and links
    const tl = gsap.timeline();

    tl.from("#brandname",{

      // y:30,
      // opacity:0,
// duration:0.5,
// delay:1
    })








  }, []); // ✅ all GSAP logic stays inside useEffect

  return (
    <div className='mx-10'>
      <nav ref={navRef} className='fixed px-10 top-0 left-0 w-full z-50'>
        <div className='flex justify-between items-center py-4'>
          <h2 id='brandname' className='text-white text-2xl font-bold'>Mocktail</h2>
          <div className='flex'>
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className="nav-item text-white hover:text-green-600 px-4 transition-colors duration-300"
              >
                {item.name}
              </NavLink>
            ))}
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
