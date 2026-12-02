"use client";

import { useRef } from "react";
import HomeClient from "./HomeClient";
import { PageAtmosphere } from "./PageAtmosphere";

export default function AppShell() {
  const mainRef = useRef<HTMLElement>(null);

  return (
    <>
      <PageAtmosphere />
      <HomeClient mainRef={mainRef} />
    </>
  );
}
