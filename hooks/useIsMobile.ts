"use client";

import { useEffect, useState } from "react";

const MOBILE_BREAKPOINT = 768;  

export function useIsMobile(): boolean {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkDevice = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    }; 

    checkDevice();  
    window.addEventListener("resize", checkDevice);

    return () => window.removeEventListener("resize", checkDevice);
  }, []);

  return isMobile;
} 

const MIN_TABLET_BREAKPOINT = 768;
const MAX_TABLET_BREAKPOINT = 1024;

export function useIsTablet(): boolean {
  const [isTablet, setIsTablet] = useState(false);

  useEffect(() => {
    const checkDevice = () => {
      const width = window.innerWidth;
      setIsTablet(width >= MIN_TABLET_BREAKPOINT && width <= MAX_TABLET_BREAKPOINT);
    };

    checkDevice(); 
    window.addEventListener("resize", checkDevice);

    return () => window.removeEventListener("resize", checkDevice);
  }, []);

  return isTablet;
}

