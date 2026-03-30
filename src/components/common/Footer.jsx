import Image from "next/image";
import Button from "./Button";
import { FOOTER_LINKS, FOOTER_SOCIAL_LINKS } from "@/utils/helper";
import Link from "next/link";

const Footer = () => {
  return (
    <div className="w-full mx-auto bg-ternary pt-9.5 lg:mt-25.25 z-20 ">
      <footer className="max-w-360 w-full mx-auto flex flex-col px-4 sm:px-6 lg:pl-8 lg:pr-[69.89px]">
        <div className="flex flex-col lg:flex-row justify-between gap-10 lg:gap-0 w-full">
          <div className="flex flex-col sm:flex-row w-full lg:w-1/2 gap-8 sm:gap-0 justify-between">
            <Link href={"/"} className="shrink-0">
              <Image
                src={"/images/webp/logo.webp"}
                height={60}
                width={142}
                alt="logo"
                className="md:h-15 md:w-full h-10 w-20 object-contain cursor-pointer mr-0 md:mr-0 sm:mr-10 "
              />
            </Link>

            <ul className="md:flex flex-wrap grid grid-cols-2 gap-6 sm:gap-0 sm:justify-end w-full">
              {FOOTER_LINKS.map((item, i) => (
                <div
                  className="flex flex-col lg:gap-3 gap-1 min-w-30 sm:max-w-33.75 w-full"
                  key={i}
                >
                  <h2 className="text-black font-medium mb-2 leading-150">
                    {item.heading}
                  </h2>
                  {item.links.map((link, index) => (
                    <Link key={index} href={"/"}>
                      <li className="text-gray text-sm leading-150 cursor-pointer list-none">
                        {link}
                      </li>
                    </Link>
                  ))}
                </div>
              ))}
            </ul>
          </div>

          <div
            className="
            lg:-rotate-[3.5deg]
            md:max-w-82.5 max-w-60 w-full
            bg-white
            shadow-[-33px_37px_43.6px_-17px_rgba(0,0,0,0.1)]
            px-4 md:px-[21.89px]
            flex flex-col
            rounded-2xl
            pt-1.5 pb-1.5 md:pb-4.5
            mx-auto lg:mx-0
          "
          >
            <Image
              src={"/images/webp/footer-help.webp"}
              height={49}
              width={49}
              style={{ maxWidth: "47px", height: "47px" }}
              alt="footerHelp"
            />
            <h2 className="md:text-2xl text-lg font-semibold">
              Need some help?
            </h2>
            <div className="flex gap-2.5 mt-3 leading-100">
              <Button
                text={"Chat With Us"}
                className="rounded-full bg-ternary md:px-4 px-2 py-2.5 text-sm font-semibold border border-quadratic leading-100 hover:border-transparent hover:bg-primary hover:text-white duration-300 ease-in"
              />
              <Button
                text={"Contact Us"}
                className="rounded-full bg-ternary md:px-4 px-2 py-2.5 text-sm font-semibold border border-quadratic leading-100 hover:border-transparent hover:bg-primary hover:text-white duration-300 ease-in"
              />
            </div>
          </div>
        </div>

        <div
          className="
          max-w-310.25 w-full mx-auto
          flex flex-col sm:flex-row
          items-center justify-between
          gap-4 sm:gap-0
          border-t border-t-black/10
          mt-10.25 py-5 md:min-h-30.75
          text-center sm:text-left
        "
        >
          <span className="text-sm">
            Twenty Square © {new Date().getFullYear()} All Rights Reserved.
          </span>
          <div className="flex gap-4.25">
            {FOOTER_SOCIAL_LINKS.map((link, index) => (
              <Image
                className="cursor-pointer hover:scale-125 duration-300 ease-in-out"
                key={index}
                src={link.src}
                height={24}
                width={24}
                alt={index}
              />
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
