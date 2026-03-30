"use client";
import { NAV_LINKS } from "@/utils/helper";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import Button from "./Button";
import Icons from "./Icons";
import { GiHamburgerMenu } from "react-icons/gi";
import { RxCross2 } from "react-icons/rx";
import Swal from "sweetalert2";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [hamburgerState, setHamburgerState] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 1);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = hamburgerState ? "hidden" : "auto";
  }, [hamburgerState]);
  return (
    <div
      className={`${scrolled ? "bg-white shadow-md" : "bg-[linear-gradient(180deg,#FFFFFF_0%,rgba(255,255,255,0)_100%)] "} 
            w-full mx-auto fixed top-0 left-0 z-50 duration-300 ease-in `}
    >
      <nav className="max-w-360 px-4 py-3 mx-auto flex justify-between items-center">
        <Link
          href={"/"}
          className="z-10 cursor-pointer"
          onClick={(prev) => setHamburgerState(!prev)}
        >
          <Image
            src={"/images/webp/logo.webp"}
            width={"90"}
            height={"38"}
            alt="logo"
          />
        </Link>

        <div
          className={`w-full justify-end items-center hidden menu ${hamburgerState ? "show" : "right-full"} lg:flex gap-10 lg:gap-16 xl:gap-29.75`}
        >
          <ul
            className={`flex  items-center leading-100 ${hamburgerState ? "flex-col gap-4 text-xl" : "gap-10.25"} leading-130 h-fit`}
          >
            {NAV_LINKS.map((item, i) => (
              <li key={i} onClick={() => setHamburgerState(false)}>
                <Link href={item.path}>{item.title}</Link>
              </li>
            ))}
          </ul>
          <div
            className={`flex ${hamburgerState ? "gap-3 flex-col items-center mt-4" : "gap-2.5"}`}
          >
            <Button
              onClick={() =>
                Swal.fire({
                  title: "Downloading!",
                  text: "Download Finished",
                  icon: "success",
                  confirmButtonText: "Back",
                })
              }
              className={
                "border border-secondary group font-semibold leading-100 px-5.25 py-3.25 rounded-full duration-300 ease-in hover:bg-primary hover:text-white hover:border-transparent"
              }
              text={"Download App"}
              icon={
                <Icons icon={"download"} pathClass={"group-hover:fill-white"} />
              }
            />
            <div className="relative lg:flex hidden lg:right-auto group duration-300 ease-in rounded-full border border-transparent hover:border-primary hover:bg-primary">
              <Button
                className="border border-secondary w-fit p-[12.5px] rounded-full duration-300 ease-in hover:text-primary hover:border-transparent"
                icon={
                  <Icons icon={"cart"} pathClass={"group-hover:fill-white"} />
                }
              />
              <span className="h-1.5 w-1.5 rounded-full bg-primary absolute top-[22%] right-[20%] group-hover:bg-white"></span>
            </div>

            <Button
              text={"Sign Up/Log In"}
              className={
                "bg-primary text-white leading-100 font-semibold px-4.75 py-3.25 rounded-full border duration-300 ease-in border-transparent hover:text-primary hover:bg-white hover:border hover:border-primary"
              }
            />
          </div>
        </div>
        <div className="absolute lg:hidden flex top-[10%] right-[15%] md:right-[8%] z-20 lg:relative lg:top-auto lg:translate-y-0  lg:right-auto group duration-300 ease-in rounded-full border border-transparent hover:border-primary hover:bg-primary">
          <Button
            className="border border-secondary w-fit p-[12.5px] rounded-full duration-300 ease-in hover:text-primary hover:border-transparent"
            icon={<Icons icon={"cart"} pathClass={"group-hover:fill-white"} />}
          />
          <span className="h-1.5 w-1.5 rounded-full bg-primary absolute top-[22%] right-[20%] group-hover:bg-white"></span>
        </div>
        {hamburgerState ? (
          <RxCross2
            onClick={() => setHamburgerState(!hamburgerState)}
            className="lg:hidden flex text-2xl z-10"
          />
        ) : (
          <GiHamburgerMenu
            onClick={() => setHamburgerState(!hamburgerState)}
            className="lg:hidden flex text-2xl z-10"
          />
        )}
      </nav>
    </div>
  );
};

export default Navbar;
