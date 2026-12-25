import { useState, useEffect } from "react";
import { clsx } from "clsx";
import { AnimatePresence, easeIn, easeOut, motion, scale, spring, stagger, useAnimate } from "motion/react";
import { User, ArrowRight } from 'lucide-react';
import heartImg from '../../assets/love.png';
import { animate } from "motion";

import sorguData from "../puzzles/sorguData.json"

export default function DictQuestionPanel(props) {


    const totalLives = 5

    // States

    // const [gameStarted, setGameStarted] = useState(false)
    // const [isGameLoading, setIsGameLoading] = useState(true)
    const [currentIndex, setCurrentIndex] = useState(2)
    const [lives, setLives] = useState(totalLives)
    const [guessedLetters, setGuessedLetters] = useState([])
    // const [puzzles, setPuzzles] = useState([])

    const [scope, animate] = useAnimate()


    // Derived values

    const puzzlesLoaded = sorguData.length > 0
    const currentQuestion = puzzlesLoaded ? sorguData[currentIndex] : null
    const currentWord = currentQuestion?.word?.toLocaleLowerCase("tr-TR") ?? ""


    const isGameWon = currentWord.split("").every((letter) => guessedLetters.includes(letter))
    const isGameLost = lives <= 0
    const isGameOver = isGameWon || isGameLost


    // Lives Counter
    function livesCounter() {
        if (lives <= 0) { return null }
        setLives((prev) => prev - 1)
    }

    const heartsArray = [];
    for (let i = 0; i < lives; i++) {
        heartsArray.push(
            <img src={heartImg} alt="heart-logo" key={i}
                className="w-6"
            />
        )
    }


    // RESET the current game
    // incremet the index
    function incrementIndex() {

        if (currentIndex < sorguData.length - 1) {
            setCurrentIndex((i) => i + 1)
            setGuessedLetters((prev) => [])
            setLives((prev) => totalLives)
        }
    }


    // Letter Slots
    const letterSlots = currentWord.split("").map((letter, index) => {
        const isRevealed = guessedLetters.includes(letter)

        isRevealed && animSlotFilled();

        return (
            <span ref={scope} key={index} className={clsx(
                "border rounded-sm h-8 w-8 inline-flex items-center justify-center",
                "transition-all",
                isRevealed ? "" : "")}>
                {
                    isRevealed ? letter.toLocaleUpperCase("tr-TR") : null
                }
            </span>
        )
    });



    // Keyboard
    const alphabetTR = "abcçdefghıijklmnoöprsştuüvyz"

    function handleKeyPressed(letter) {

        // substract 1 life
        if (!currentWord.includes(letter)) {
            livesCounter()
        }

        setGuessedLetters((prev) => {
            return (!guessedLetters.includes(letter) ?
                [...prev,
                    letter
                ] : prev
            )
        })
    }


    const KeyboardKeys = alphabetTR.split("").map((letter) => {

        const isLetterGuessed = guessedLetters.includes(letter)
        const isLetterCorrect = isLetterGuessed && currentWord.includes(letter)
        const isLetterWrong = isLetterGuessed && !currentWord.includes(letter)

        return (
            <button onClick={() => handleKeyPressed(letter)}
                key={letter}
                disabled={guessedLetters.includes(letter)}
                className={clsx("h-10 w-8 inline-flex items-center justify-center",
                    "rounded-md  drop-shadow-xs border-[0.5px] border-slate-300",
                    "cursor-pointer hover:bg-slate-50 active:bg-white hover:scale-105 active:scale-95 transition-all duration-100",
                    "disabled:pointer-events-none",
                    !isLetterGuessed && "bg-slate-50",
                    isLetterWrong && "bg-slate-300",
                    isLetterCorrect && "bg-green-400"
                )}
            >
                {letter.toLocaleUpperCase("tr-TR")}
            </button>
        )
    });

    // For keyboard event listener
    useEffect(() => {
        function handleKeyDown(event) {
            // Ignore shortcuts like Ctrl+R or Cmd+K, and ignore holding down a key
            if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) return;

            // Ignore typing if an input or textarea is focused
            const tag = document.activeElement?.tagName;
            if (tag === "INPUT" || tag === "TEXTAREA") return;

            const key = event.key.toLocaleLowerCase("tr-TR");
            const normalizedAlphabet = alphabetTR.toLocaleLowerCase("tr-TR");

            // Only trigger if it's in the Turkish alphabet and hasn't been guessed yet
            if (normalizedAlphabet.includes(key) && !guessedLetters.includes(key)) {
                handleKeyPressed(key);
            }

        }

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [guessedLetters, currentWord]);

    // ANIMATIONS

    async function animSlotFilled() {
        await animate(
            scope.current,
            { y: [0, -4, -8, -8, -1, 0] },
            { duration: 0.32, ease: "easeInOut" }
        );
    }

    return (
        /* game-container */
        <div className=" bg-white p-3 pt-5 px-8 h-full w-full
            flex flex-col items-center gap-1 rounded-md drop-shadow-[0px_1px_5px] drop-shadow-gray-300">

            {/* game page */}
            <div className="flex flex-col items-center">

                {/* Status Bar */}
                <div className="w-full flex justify-between h-5 ">

                    <p className="text-gray-500 font-light text-sm">
                        Bazı bilgiler burada olacak
                    </p>

                </div>

                <div /* divider line */ className="border-b-[0.5px] border-slate-300 w-full h-0.5 mb-4 mt-2"></div>

                {/* lives-counter */}
                <motion.section className="border-[0.5px] border-slate-300 bg-slate-50 rounded-3xl w-35 min-w-15 p-1 min-h-8 self-center flex flex-wrap justify-center items-center"
                    initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
                    transition={{ ease: easeOut, delay: 0, opacity: { duration: 0.1 }, scale: { duration: 0.6, type: "spring" } }}
                >
                    <div id="heart-container" className="flex">
                        {heartsArray}
                    </div>
                </motion.section>


                <motion.section /* letter-slots-container */
                    className=" py-2 px-1 mt-5 mb-12 0 w-full flex flex-wrap justify-center gap-2"
                    initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} transition={{ ease: easeOut, delay: 0.0 }}
                >
                    {letterSlots}
                </motion.section>

                <motion.section /* question-container */
                    className=" border border-slate-300 rounded-sm p-2 px-8 mb-5 w-full text-center"
                    initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} transition={{ ease: easeOut, delay: 0.05 }}
                >
                    {currentQuestion.question}
                </motion.section>

                <motion.section /* keyboard-container */
                    className=" p-2 w-full flex flex-wrap justify-center gap-1"
                    initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} transition={{ ease: easeOut, delay: 0.10 }}>
                    {KeyboardKeys}
                </motion.section>
            </div>

        </div>

    )
}