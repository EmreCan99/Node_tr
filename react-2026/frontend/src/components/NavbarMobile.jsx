import { clsx } from 'clsx';
import { House, Compass, BowArrow } from "lucide-react"

import BurgerMenuButton from './BurgerMenuButton';

export default function NavbarMobile(props) {
    return (
        <header /* bottom-Nav-bar */ className="md:hidden fixed bottom-0 z-10
                        px-7  w-full flex items-center justify-between gap-3
                        bg-nav drop-shadow-[0px_1px_5px] drop-shadow-gray-300 border-b-[0.5px] border-b-[#e1ddd7]">
            <button onClick={() => props.setWhichPage("Landing")} className="py-5 px-4">
                <House />
            </button>
            <button className="py-5 px-4">
                <Compass />
            </button>
            <button onClick={() => props.setWhichPage("Puzzles")} className="py-5 px-4">
                <BowArrow />
            </button>
            <BurgerMenuButton toggleDrawerMenu={props.toggleDrawerMenu}/>
        </header>
    )
}