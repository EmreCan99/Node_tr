import { useState, useEffect } from "react";
import { clsx } from "clsx";
import { User, ArrowRight } from 'lucide-react';


export default function SorguGame(props) {

    // Environments
    const VITE_NODE_API_URL = import.meta.env.VITE_NODE_API_URL || "https://nodeapi.ilkbetik.cloud";


    // States
    const [gameStarted, setGameStarted] = useState(false)
    const [isGameLoading, setIsGameLoading] = useState(true)
    const [currentIndex, setCurrentIndex] = useState(0)
    const [lives, setLives] = useState(5)
    const [guessedLetters, setGuessedLetters] = useState([])
    const [puzzles, setPuzzles] = useState([])


    // Fetch the questions from Node backend <= postgres puzzles table
    useEffect(() => {
        fetch(`${VITE_NODE_API_URL}/api/puzzles`)
            .then((res) => res.json())
            .then((data) => {
                console.log(data)
                setPuzzles(data)
            })
            .catch((err) => {
                console.log("from SorguGame fetch error: ", err)
            })
            .finally(() => setIsGameLoading(false))
    }, [])


    // Derived values

    const puzzlesLoaded = puzzles.length > 0
    const currentQuestion = gameStarted && puzzlesLoaded ? puzzles[currentIndex] : null
    const currentWord = currentQuestion?.word?.toLocaleLowerCase("tr-TR") ?? ""

    const isGameWon = currentWord.split("").every((letter) => guessedLetters.includes(letter))
    const isGameLost = lives <= 0
    const isGameOver = isGameWon || isGameLost


    // Lives Counter
    function livesCounter() {
        if (lives <= 0) { return null }
        setLives((prev) => prev - 1)
    }

    // incremet the index
    function incrementIndex() {
        console.log(currentIndex)
        if (currentIndex < puzzles.length - 1){
            setCurrentIndex((i) => i + 1)
        }
    }

    console.log("dıştaki: ", currentIndex)
    console.log("puzzles.length: ", puzzles.length)
    console.log("puzzlesLoaded: ", puzzlesLoaded)

    // Letter Slots
    const letterSlots = currentWord.split("").map((letter, index) => {
        const isRevealed = guessedLetters.includes(letter)

        return (
            <span key={index} className={clsx(
                "border h-8 w-8 inline-flex items-center justify-center",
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
                    "rounded-md  drop-shadow-xs ",
                    "cursor-pointer hover:bg-slate-50 active:bg-white hover:scale-105 active:scale-95 transition-all duration-100",
                    "disabled:pointer-events-none",
                    !isLetterGuessed && "bg-slate-100",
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


    return (
        <div /* game-container */ className=" bg-white p-3 pt-10 px-8 h-full min-w-85 w-2/5 max-w-160 
            flex flex-col items-center gap-1 rounded-md drop-shadow-[0px_1px_5px] drop-shadow-gray-300">

            {!gameStarted ?
                <div /* Intro */>
                    <button /* start-game-btn */ onClick={() => setGameStarted(true)} className="py-3 px-2 border rounded-2xl bg-slate-100
                        cursor-pointer hover:bg-slate-50 active:bg-white hover:scale-105 active:scale-95 transition-all duration-100">
                        {props.languageSelect === "tr" ? "Yeni Oyun" : "New Game"}
                    </button>
                </div>

                : isGameLoading ?
                    <div>
                        loading
                    </div>
                    :
                    <div /* loaded-game-page */ className="flex flex-col items-center">

                        {/* Next question button */}
                        <button
                            onClick={() => incrementIndex()} 
                            className="self-end cursor-pointer 
                            hover:scale-105 active:scale-95 transition-all duration-100">
                            <ArrowRight strokeWidth={1.5}/>
                        </button>

                        <section /* lives-counter */ className="border rounded-3xl w-20 min-w-15 p-2 min-h-8 self-center flex flex-wrap justify-center items-center
                        transition-all duration-300 starting:opacity-0 starting:translate-y-3 delay-50">
                            {isGameLost ? "Tekrar dene" : (isGameWon ? "Kazandın" : lives)}
                        </section>
                        <section /* letter-slots-container */
                            className=" py-2 px-1 mt-5 mb-12 0 w-full flex flex-wrap justify-center gap-2
                        transition-all duration-300 starting:opacity-0 starting:translate-y-3 delay-90">
                            {letterSlots}
                        </section>

                        <section /* question-container */
                            className=" border p-2 px-8 mb-5 w-full text-center
                        transition-all duration-300 starting:opacity-0 starting:translate-y-3 delay-130">
                            {currentQuestion.question}
                        </section>

                        <section /* keyboard-container */
                            className=" p-2 w-full flex flex-wrap justify-center gap-1
                        transition-all duration-300 starting:opacity-0 starting:translate-y-3 delay-170">
                            {KeyboardKeys}
                        </section>
                    </div>

            }

        </div>

    )
}