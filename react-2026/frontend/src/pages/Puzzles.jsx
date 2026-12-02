
import { useState } from "react";

import SorguGame from "../features/puzzles/SorguGame.jsx"

export default function Puzzles() {
  

  return (
    <main data-id="main-puzzles" className=" bg-parchment-pattern p-10 flex justify-center items-center ">
      <SorguGame /> 
    </main>
  );
}