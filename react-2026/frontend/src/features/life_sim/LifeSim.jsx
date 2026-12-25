import { useState, useRef } from "react"
import clsx from "clsx"

import DictQuestionPanel from "./DictQuestionPanel.jsx"
import messagesArray from "./demoData"



export default function LifeSim() {

    const [age, setAge] = useState(0)
    const [currentIndex, setCurrentIndex] = useState(0)
    const [isModalOpen, setIsModalOpen] = useState(false)

    const newMessageRef = useRef(null)


    // Prepare and map the messages according to the index state
    const preparedMessages = messagesArray.slice(0, currentIndex)

    const messageElements = preparedMessages.map((item, index) => {

        const message = `> Yaş ${item.age}: ${item.message}`
        const colour = clsx([
            item.type === "question" && "text-[#b37a38]",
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
        <>
            {/* Central Card - The game itself */}
            <div className=" flex flex-col
            bg-white p-3 h-full min-w-85 w-3/5 max-w-160 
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
                    <button onClick={() => setIsModalOpen(true)}
                        className="px-2 py-1 border-[0.5px] hover:scale-105 active:scale-110">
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





            {
                isModalOpen ?
                    <>
                        {/* Dark Overlay */}
                        <div onClick={() => setIsModalOpen((prev) => !prev)}
                            className=" fixed bg-gray-500/20 border h-full w-full z-20 flex justify-center items-center">

                        </div>

                        {/* Question Modal */}
                        <aside className="fixed bg-white border-[0.5px] border-slate-300 rounded-card shadow-card 
                            h-[80%] min-w-85 w-2/5 max-w-150 z-30">
                            <DictQuestionPanel />
                        </aside>

                    </>
                    : null
            }

        </>
    )
}