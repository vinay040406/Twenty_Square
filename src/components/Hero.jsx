import React from "react";
import Button from "@/components/common/Button";
import Heading from "@/components/common/Heading";

const Hero = () => {
  return (
    <>
      <div className="flex flex-col max-w-360 w-full mx-auto items-center px-4 lg:px-0 z-20 lg:h-190 xl:h-247.5 ">
        <div className="w-full flex flex-col items-center lg:max-w-182 lg:gap-6.25 gap-2 text-center xl:mt-39.25 mt-20">
          <Heading
            title={"A wonderful way to Transform your walls."}
            className="leading-120 text-xl sm:text-2xl md:text-4xl"
          />
          <p
            className="
          w-full font-medium leading-140
          text-[clamp(10px,1.5vw,100%)] xl:text-xl
          md:px-20 xl:px-4
        "
          >
            No matter your decorating style, we've got the tricks that can give
            life to your walls and bring out your true personality.
          </p>
          <Button
            text={"Square Your Photos"}
            className={
              " bg-primary w-fit text-white font-semibold leading-100 rounded-full border duration-300 ease-in border-transparent  hover:text-primary hover:bg-white hover:border hover:border-primary  shadow-[0px_12px_43.8px_-10px_rgba(237,28,37,1)] text-[clamp(8px,1.2vw,100%)] xl:text-xl  px-2 md:px-3 lg:px-6   py-2 md:py-3 lg:py-3.75"
            }
          />
        </div>
      </div>
    </>
  );
};

export default Hero;

