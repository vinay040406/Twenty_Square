"use client";
import Hero from "@/components/Hero";
import Slider from "@/components/Slider";
import Square from "@/components/Square";
import Image from "next/image";

export default function Home() {
  return (
    <div className="w-full mx-auto relative flex flex-col">
      <Image
        src="/images/webp/Home.webp"
        width={1440}
        height={1628}
        alt="logo"
        className="w-full max-w-360 mx-auto h-auto md:h-250 lg:h-auto lg:absolute lg:block hidden top-0 left-0 inset-0"
      />
      <Hero />
      <div className="flex flex-col items-center justify-between lg:items-start mt-5 lg:mt-0 xl:mt-7 lg:flex-row lg:px-17.75 z-20 max-w-360 mx-auto w-full gap-4 lg:gap-7.75">
        <Square />
        <div className="xl:h-176.75 h-auto max-w-[80vw] lg:w-1/2 xl:max-w-176.75 lg:mb-0 mb-10">
          <Slider />
        </div>
      </div>
    </div>
  );
}
