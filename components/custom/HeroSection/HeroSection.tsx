"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";

const HeroSection = () => {
  const imageRef = useRef<HTMLImageElement | null>(null);
  useEffect(() => {
    const imageElement = imageRef?.current as HTMLImageElement;
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const scrollThreshold = 100;
      if (scrollPosition > scrollThreshold) {
        imageElement.classList.add("scrolled");
      } else {
        imageElement.classList.remove("scrolled");
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <div className="pb-20 px-4">
      <div className="container mx-auto text-center">
        <h1
          className="text-5xl md:text-8xl lg:text-[105px]  bg-linear-to-br from-blue-600 to-purple-600 
               font-extrabold tracking-tighter 
               pr-2 pb-2 text-transparent bg-clip-text"
        >
          Manage Your Finances <br /> With Intelligence
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          {" "}
          An AI Powered financial management platform that helps you track,
          analyze, and optimize your spending with real-time insights
        </p>
        <div className="flex justify-center space-x-4">
          <Link href="/dashboard">
            <Button variant="default" size="lg" className="px-8">
              Get Started
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button variant="outline" size="lg" className="px-8">
              Watch Demo
            </Button>
          </Link>
        </div>
        <div className="hero-image-wrapper">
          <div ref={imageRef} className="hero-image">
            <Image
              src="/banner.webp"
              width={1280}
              height={720}
              alt="Ledgerly Dashboard Preview"
              priority
              quality={80}
              sizes="(max-width: 768px) 100vw, 1280px"
              className="w-full h-auto rounded-lg shadow-2xl border mx-auto"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
