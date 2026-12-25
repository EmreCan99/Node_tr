import { useState, useRef } from "react"
import clsx from "clsx"



export default function LifeSim() {

    const [age, setAge] = useState(0)
    const [currentIndex, setCurrentIndex] = useState(0)

    const newMessageRef = useRef(null)

    const messagesArray = [
        {
            id: "",
            age: 0,
            message: "Soğuk bir kış günü dünyaya gözlerini açtın.",
            type: "normal"
        },
        {
            id: "",
            age: 0,
            message: "Ev genellikle misafirlerle dolu. Bir kaç defa gülüşme sesleri ile uyandın.",
            type: "normal"
        },
        {
            id: "",
            age: 0,
            message: "Halının üzerinde çok lezzetli bir yemek buldun ve hemen ağzına attın. Annen bu yemeğin adını söyledi ancak henüz bilmediğin bir kelime olduğu için tam anlayamadın.",
            type: "question"
        },
        {
            id: "",
            age: 0,
            message: "------------------- ------------------- ------------------- -------------------",
            type: "normal"
        },
        {
            id: "",
            age: 0,
            message: "------------------- ------------------- -------------------",
            type: "danger"
        },
        {
            id: "",
            age: 0,
            message: "------------------- ------------------- ------------------- -------------------",
            type: "normal"
        },
        {
            id: "",
            age: 0,
            message: "------------------- ------------------- -------------------",
            type: "normal"
        }
    ]


    // Prepare and map the messages according to the index state
    const preparedMessages = messagesArray.slice(0, currentIndex)

    const messageElements = preparedMessages.map((item, index) => {

        const message = `> Yaş ${item.age}: ${item.message}`
        const colour = clsx([
            item.type === "question" && "text-accent",
            item.type === "normal" && "",
            item.type === "danger" && "text-red-600",
            item.type === "green" && "text-emerald-500",
            item.type === "options" && ""
        ])


        return (
            <li key={index}
                className={clsx(
                    "my-3 font-light",
                    "transition-all duration-400 starting:opacity-0 starting:translate-y-7",
                    index === currentIndex - 1 ? "font-medium" : "",
                    colour
                )} >
                {message}
            </li>
        )
    })

    function handleNextButtonClick() {
        setCurrentIndex((prev) => prev + 1)
        newMessageRef.current.scrollIntoView({ behavior: "smooth" })
    }

    return (

        /* Central Card - The game itself  */
        <div className=" flex flex-col
            bg-white p-3 h-full min-w-100 w-3/5 max-w-160 
            rounded-md drop-shadow-[0px_1px_5px] drop-shadow-gray-300">

            {/* status container */}
            <div className=" shrink-0 p-2 h-10 flex justify-between text-sm">
                <p>Yaş: </p>
                <p>Sağlık: </p>
                <p>Mutluluk: </p>
                <p>Tecrübe: </p>
            </div>

            {/* Commands container */}
            <div className="border-t-[0.5px] shrink-0 p-2 flex justify-end gap-4 text-sm">
                <button onClick={handleNextButtonClick}
                    className="px-2 py-1 border-[0.5px] hover:scale-105 active:scale-110">
                    &gt;&gt;
                </button>
                <button className="px-2 py-1 border-[0.5px] hover:scale-105 active:scale-110">
                    Sonraki Soru
                </button>
            </div>

            {/* Scrollable Game Area */}
            <div className="border-t-[0.5px] p-2 flex-1 overflow-y-auto">
                <ul>
                    {messageElements}
                    <div ref={newMessageRef} className=" h-15"></div>
                </ul>
            </div>

        </div>


    )
}