import { clsx } from 'clsx';
import { User } from 'lucide-react';

import LanguageSelector from "./LanguageSelector"


export default function NavbarDesktop(props) {
    return (
        /* top-Nav-bar */
        <header className="hidden md:grid relative z-10 
                         p-2 px-4  grid-cols-[1fr_auto_1fr] items-center justify-center
                        bg-nav drop-shadow-[0px_1px_5px] drop-shadow-gray-300 border-b-[0.5px] border-b-[#e1ddd7]">
            <div />
            <nav >
                <ul className="mx-3 flex justify-center flex-wrap gap-6 text-nav-link">

                    {/* landing */}
                    <li className={clsx("pb-0.5 transition-colors",
                        props.whichPage === "Landing" && "border-b border-nav-link-active text-nav-link-active"
                    )} >

                        <button type="button" onClick={() => props.setWhichPage("Landing")} >
                            {props.languageSelect === "en" ? "Landing" : "Başlangıç"}
                        </button>
                    </li>

                    {/* discover */}
                    <li className={clsx("pb-0.5 transition-colors",
                        props.whichPage === "Discover" && "border-b border-nav-link-active text-nav-link-active"
                    )}>

                        <button type="button" /* onClick={() => props.setWhichPage("Discover")} */>
                            {props.languageSelect === "en" ? "Discover" : "Keşfet"}
                        </button>
                    </li>

                    {/* puzzles */}
                    <li className={clsx("pb-0.5 transition-colors",
                        props.whichPage === "Puzzles" && "border-b border-nav-link-active text-nav-link-active"
                    )}>

                        <button type="button" onClick={() => props.setWhichPage("Puzzles")}>
                            {props.languageSelect === "en" ? "Puzzles" : "Bulmacalar"}
                        </button>
                    </li>
                </ul>
            </nav>
            {/* Right container */}
            <section className="justify-self-end flex align-center gap-2">
                <button /* user icon */ onClick={() => {}} className=" w-6 hover:bg-amber-50">
                    <User />

                </button>
                <LanguageSelector setLanguageSelect={props.setLanguageSelect} languageSelect={props.languageSelect} />
            </section>

        </header>
    )
}