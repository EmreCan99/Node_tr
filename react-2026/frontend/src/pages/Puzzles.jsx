
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react-sync";

import GameCard from "../features/puzzles/GameCard.jsx";
import SorguGame from "../features/puzzles/SorguGame.jsx"
import { Opacity } from "lucide-react";


export default function Puzzles({ languageSelect, todaysDate }) {

  const [isGameSelected, setisGameSelected] = useState(false)
  const [selectedGame, setSelectedGame] = useState("")


  return (
    <main id="main-puzzles" className=" bg-parchment-pattern p-10 flex justify-center items-center
      transition-all duration-200 starting:opacity-0 starting:translate-x-15
      ">

      <AnimatePresence mode="popLayout">
        {!isGameSelected ?

          /* GameCards-container - Central Card */
          <motion.div key="GameCards-container" className=" bg-white p-3 pt-5 px-8 h-full min-w-100 w-3/5 max-w-160 
            grid grid-cols-[repeat(auto-fill,10rem)] auto-rows-max justify-center gap-3
            rounded-md drop-shadow-[0px_1px_5px] drop-shadow-gray-300"
            initial={{ opacity: 1, scaleX: 1 }}
            exit={{ opacity: 0, scaleX: 0.5 }}
            
          >

            <GameCard name={"günlük"} setisGameSelected={setisGameSelected} setSelectedGame={setSelectedGame} >
              Günlük Kelime
            </GameCard>
            <GameCard>-</GameCard>

          </motion.div>
          :
          selectedGame === "günlük" ?
            <SorguGame languageSelect={languageSelect} todaysDate={todaysDate} />

            : null
        }
      </AnimatePresence>


    </main>
  );
}
