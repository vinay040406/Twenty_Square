import { SQUARE_DATA } from "@/utils/helper";
import Heading from "./common/Heading";
import Button from "./common/Button";

const Square = () => {
  return (
    <div className="lg:max-w-137.5 items-center lg:items-start text-center lg:text-left xl:mt-10 flex flex-col gap-2 lg:gap-6.75">
      <Heading
        title={"It's so simple, even a child can do it."}
        className="leading-120 text-base sm:text-xl md:text-3xl"
      />
      <div className="">
        {SQUARE_DATA.map((item, index) => (
          <div
            key={index}
            className="flex gap-2 xl:gap-4.25 items-center py-1 xl:py-4"
          >
            <span
              className="
                shrink-0 rounded-full
                flex items-center justify-center
                bg-primary text-white font-semibold leading-100
                h-[clamp(12px,1.5vw,24px)] w-[clamp(12px,1.5vw,24px)]
                xl:h-6 xl:w-6
                text-[clamp(6px,0.8vw,10px)] xl:text-[10px]
              "
            >
              {index + 1}
            </span>
            <span className="font-medium leading-140 text-[10px] md:text-lg xl:text-xl">
              {item}
            </span>
          </div>
        ))}
      </div>
      <Button
        text={"Square Your Photos"}
        className="
            bg-primary w-fit text-white font-semibold
            leading-100 rounded-full border
            duration-300 ease-in border-transparent
            hover:text-primary hover:bg-white hover:border hover:border-primary
            shadow-[0px_12px_43.8px_-10px_rgba(237,28,37,1)]
            text-[clamp(8px,1.2vw,100%)] xl:text-xl
            px-2 md:px-3 lg:px-6
            py-2 md:py-3 lg:py-3.75
          "
      />
    </div>
  );
};

export default Square;
