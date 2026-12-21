
import { useState } from "react";

import SorguGame from "../features/puzzles/SorguGame.jsx"

export default function Puzzles({ languageSelect, todaysDate }) {


  return (
    <main data-id="main-puzzles" className=" bg-parchment-pattern p-10 flex justify-center items-center
      transition-all duration-200 starting:opacity-0 starting:translate-x-15
      ">
      <SorguGame languageSelect={languageSelect} todaysDate={todaysDate}/>
    </main>
  );
}
