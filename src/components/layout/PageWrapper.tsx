"use client";

import { ReactNode } from "react";
import LoadingScreen from "./LoadingScreen";

interface PageWrapperProps {
  children: ReactNode;
}

export default function PageWrapper({ children }: PageWrapperProps) {
  return (
    <>
      <LoadingScreen />
      {children}
    </>
  );
}
