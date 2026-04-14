import React from "react";
import HeroContent from "../sub/HeroContent";

const Hero = () => {
  return (
    <div
      className="relative flex flex-col w-full min-h-[calc(100svh-65px)] justify-end md:min-h-0 md:justify-start"
      id="about-me"
    >
      <video
        autoPlay
        muted
        loop
        className="rotate-180 absolute top-[-330px] md:top-[-340px] h-full w-full left-0 z-[1] object-cover pointer-events-none"
      >
        <source src="/blackhole-blue2.mp4" type="video/mp4" />
      </video>
      <HeroContent />
    </div>
  );
};

export default Hero;
