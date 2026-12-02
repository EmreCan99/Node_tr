import { useState, useEffect } from "react";
import { clsx } from "clsx";
import { User } from 'lucide-react';

export default function SorguGame(props) {

    // States
    const [currentWord, setCurrentWord] = useState("çengel")
    const [guessedLetters, setGuessedLetters] = useState([])

    // Letter Slots
    const letterSlotsClasses = "";

    const letterSlots = currentWord.split("").map((letter, index) => {
        return (
            <span key={index} className=
                "border h-10 w-10 inline-flex items-center justify-center">
                {
                    guessedLetters.includes(letter) ? letter.toLocaleUpperCase("tr-TR") : null
                }
            </span>
        )
    });

    // Keyboard
    const alphabetTR = "abcçdefghıijklmnoöprsştuüvyz"

    function handleKeyPressed(letter) {
        setGuessedLetters((prev) => {
            return (!guessedLetters.includes(letter) ?
                [...prev,
                    letter
                ] : prev
            )
        })
    }

    const keyboardKeyClasses = "";

    console.log("guessedArray: ", guessedLetters)

    const KeyboardKeys = alphabetTR.split("").map((letter) => {

        const isLetterGuessed = guessedLetters.includes(letter)
        const isLetterCorrect = isLetterGuessed && currentWord.includes(letter)
        const isLetterWrong = isLetterGuessed && !currentWord.includes(letter)


        console.log("guessesd: ", isLetterGuessed, " corect: ", isLetterCorrect, " wrong: ", isLetterWrong, " letter: ", letter)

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
            // 1. Ignore shortcuts like Ctrl+R or Cmd+K, and ignore holding down a key
            if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) return;

            // 2. Ignore typing if an input or textarea is focused
            const tag = document.activeElement?.tagName;
            if (tag === "INPUT" || tag === "TEXTAREA") return;

            // 3. Normalize using Turkish locale (crucial for I/ı and İ/i)
            const key = event.key.toLocaleLowerCase("tr-TR");
            const normalizedAlphabet = alphabetTR.toLocaleLowerCase("tr-TR");

            // 4. Only trigger if it's in the Turkish alphabet and hasn't been guessed yet
            if (normalizedAlphabet.includes(key) && !guessedLetters.includes(key)) {
                handleKeyPressed(key);
            }
            if (key === p && event.ctrlKey) {
                console.log("crtl L clicked")
            }

        }

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [guessedLetters, currentWord]);


    return (
        <div /* game-container */ className=" bg-white p-3 pt-20 px-8 h-full min-w-85 w-2/5 max-w-160 
            flex flex-col  items-center gap-5 rounded-md drop-shadow-[0px_1px_5px] drop-shadow-gray-300">

            <section /* letter-slots-container */
                className=" p-2 mb-12 0 w-full flex flex-wrap justify-center gap-2">
                {letterSlots}
            </section>

            <section /* question-container */
                className=" border p-2 px-8 mb-5 w-full text-center">
                Bir yere takılmaya veya ucuna bir şey asmaya yarayan eğri demir, kanca.
            </section>

            <section /* keyboard-container */
                className=" p-2 w-full flex flex-wrap justify-center gap-1">
                {KeyboardKeys}
            </section>

        </div>
    )
}