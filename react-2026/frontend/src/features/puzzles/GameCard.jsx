import { useState } from "react";


export default function GameCard({ children, name, colours, setSelectedGame, setisGameSelected }) {

    function handleClick(){
        setisGameSelected(true)
        setSelectedGame(name)
        
    }

    return (
        <button onClick={handleClick}
            className="shrink-0 border border-brand rounded-card bg-neutral-50 w-40 h-30
            hover:scale-104 active:scale-107 transition-all
            ">
            {children}
        </button>
    );
}
