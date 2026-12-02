
import { useState } from "react";

import Sorgu from "../features/puzzles/SorguGame.jsx"

export default function Puzzles() {
  

  return (
    <main data-id="main-puzzles" className="p-10 flex justify-center items-center ">
      <Sorgu /> 
    </main>
  );
}