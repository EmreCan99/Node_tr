import { clsx } from 'clsx';
import { House, Compass, BowArrow } from "lucide-react"

import BurgerMenuButton from './BurgerMenuButton';

export default function NavbarMobile(props) {
    return (
        <header /* bottom-Nav-bar */ className="md:hidden fixed bottom-0 z-10
                        px-7  w-full flex items-center justify-between gap-3
                        bg-nav drop-shadow-[0px_1px_5px] drop-shadow-gray-300 border-t-[0.5px] border-t-[#e1ddd7]">

            {/* landing-nav-item */}
            <button onClick={() => props.setWhichPage("Landing")} className={clsx(
                "py-3 px-4 flex flex-col items-center gap-1",
                props.whichPage === "Landing" ?
                    "text-nav-link-active "
                    : "")}>

                {/* top-border-indicator */}
                {props.whichPage === "Landing" &&
                    <span className="absolute top-0 bg-nav-link-active w-8 h-0.5 " ></span>}


                <House strokeWidth={props.whichPage === "Landing" ? 2 : 1.50} />
                <span className="text-[11px]">
                    {props.languageSelect === "en" ? "Landing" : "Başlangıç"}
                </span>
            </button>


            {/* discover-nav-item */}
            <button /* onClick={() => props.setWhichPage("Discover")} */ className={clsx(
                "py-3 px-4 flex flex-col items-center gap-1",
                props.whichPage === "Discover" ?
                    "text-nav-link-active"
                    : "")}>

                {/* top-border-indicator */}
                {props.whichPage === "Discover" &&
                    <span className="absolute top-0 bg-nav-link-active w-8 h-0.5 " ></span>}

                <Compass strokeWidth={props.whichPage === "Discover" ? 2 : 1.50} />
                <span className="text-[11px]">
                    {props.languageSelect === "en" ? "Discover" : "Keşfet"}
                </span>
            </button>

            {/* puzzles-nav-item */}
            <button onClick={() => props.setWhichPage("Puzzles")} className={clsx(
                "py-3 px-4 flex flex-col items-center gap-1",
                props.whichPage === "Puzzles" ?
                    "text-nav-link-active"
                    : "")}>

                {/* top-border-indicator */}
                {props.whichPage === "Puzzles" &&
                    <span className="absolute top-0 bg-nav-link-active w-8 h-0.5 " ></span>}
                <BowArrow strokeWidth={props.whichPage === "Puzzles" ? 2 : 1.50} />
                <span className="text-[11px]">
                    {props.languageSelect === "en" ? "Puzzles" : "Bulmacalar"}
                </span>
            </button>

            <BurgerMenuButton toggleDrawerMenu={props.toggleDrawerMenu} />
        </header>
    )
}


