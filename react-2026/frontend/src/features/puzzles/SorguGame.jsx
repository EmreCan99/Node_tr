import { useState } from "react";

export default function SorguGame(props) {

    // States
    const [currentWord, setCurrentWord] = useState("Çengel")




    // Letter Slots
    const letterSlotsClasses = "p-3 border"

    const letterSlots = currentWord.toLocaleUpperCase().split("").map((letter, index) => {
        console.log("letter: ", letter)
        return (
            <span className={letterSlotsClasses} key={index}>
                {letter}
            </span>
        )
    });

    // Keyboard
    const alphabetTR = "abcçdefghıijklmnoöprsştuüvyz"

    const keyboardKeyClasses = "p-2 border h-10 w-8"


    const KeyboardKeys = alphabetTR.toLocaleUpperCase().split("").map((letter) => {
        console.log("letter: ", letter)
        return (
            <button className={keyboardKeyClasses} key={letter}>
                {letter}
            </button>
        )
    });


    return (
        <div /* game-container */ className="border p-3 pt-10 px-8 h-full min-w-85 w-1/2 max-w-160 
            flex flex-col  items-center gap-5">

            <section /* letter-slots-container */
                className="border p-2 mb-2 0 w-full flex flex-wrap justify-center gap-2">
                {letterSlots}
            </section>

            <section /* question-container */
                className="border p-2 px-8 w-full text-center">
                Bir yere takılmaya veya ucuna bir şey asmaya yarayan eğri demir, kanca
            </section>

            <section /* keyboard-container */
                className="border p-2 mt-10 w-full flex flex-wrap justify-center gap-1">
                {KeyboardKeys}
            </section>

        </div>
    )
}