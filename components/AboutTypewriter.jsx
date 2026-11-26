"use client";

import { useTypewriter, Cursor } from "react-simple-typewriter";

export default function AboutTypewriter() {
  const [text] = useTypewriter({
    words: [
      "Web Developer",
      "MERN Stack Developer",
      "Next JS Developer",
      "Solidity Developer",
      "Smart Contract Developer",
    ],
    loop: true,
    delaySpeed: 2000,
  });

  return (
    <>
      <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
        {text}
        <Cursor cursorColor="#f97316" />
      </h1>
    </>
  );
}
