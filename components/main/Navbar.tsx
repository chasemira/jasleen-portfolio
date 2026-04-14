import Image from "next/image";
import React from "react";

const Navbar = () => {
  return (
    <div className="w-full max-w-[100vw] h-[65px] fixed top-0 left-0 right-0 shadow-lg shadow-[#2A0E61]/50 bg-[#03001417] backdrop-blur-md z-50 px-3 sm:px-5 md:px-10 box-border">
      <div className="w-full h-full flex flex-row items-center justify-between gap-2 min-w-0 m-auto px-0 md:px-[10px]">
        <a
          href="#about-me"
          className="shrink-0 flex flex-row items-center"
        >
          <Image
            src="/NavLogo.png"
            alt="logo"
            width={30}
            height={35}
            className="cursor-pointer hover:animate-slowspin w-7 h-8 md:w-[30px] md:h-[35px]"
          />

          <span className="font-bold ml-[10px] hidden md:block text-gray-300 audiowide-regular">
            Mira
          </span>
        </a>

        <div className="flex-1 min-w-0 h-full flex flex-row items-center justify-center audiowide-regular md:w-[500px] md:flex-none md:max-w-[500px]">
          <div className="flex w-full min-w-0 max-w-full items-center justify-center gap-3 sm:gap-4 md:justify-between md:gap-0 border border-[#7042f861] bg-[#0300145e] md:mr-[15px] px-3 py-2 sm:px-4 md:px-5 md:py-[10px] rounded-full text-gray-200 text-[11px] sm:text-xs md:text-base">
            <a href="#about-me" className="cursor-pointer whitespace-nowrap shrink-0">
              About me
            </a>
            <a href="#skills" className="cursor-pointer whitespace-nowrap shrink-0">
              Skills
            </a>
            <a href="#projects" className="cursor-pointer whitespace-nowrap shrink-0">
              Projects
            </a>
          </div>
        </div>

        <div className="flex flex-row shrink-0 gap-2 md:gap-5">
          <a href="https://www.linkedin.com/in/jasleen-kaur-99a534297/" target="_blank" rel="noopener noreferrer">
            <Image src="/linkedIn.png" alt="linkedIn" width={26} height={30} className="md:w-[30px] md:h-[35px] w-[26px] h-[30px]" />
          </a>

          <a href="https://github.com/chasemira" target="_blank" rel="noopener noreferrer">
            <Image src="/gitwhite.png" alt="gitwhite" width={26} height={30} className="md:w-[30px] md:h-[35px] w-[26px] h-[30px]" />
          </a>

          <a href="mailto:jasleen.matharu@outlook.com" target="_blank" rel="noopener noreferrer">
            <Image src="/email.png" alt="email" width={26} height={30} className="md:w-[30px] md:h-[35px] w-[26px] h-[30px]" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
