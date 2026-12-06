import { useState } from 'react';
import { clsx } from 'clsx';
import { User } from 'lucide-react';

import BurgerMenuButton from './BurgerMenuButton';
import LanguageSelector from "./LanguageSelector"



export default function DrawerMenuMobile(props) {

    return (
        <>
            {/* dark-overlay */}
            <div onClick={props.toggleDrawerMenu} className={clsx(
                'fixed md:hidden z-30 w-dvw h-dvh bg-black/10 backdrop-blur-[0.8px] transition-all duration-200',
                !props.isDrawerOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
            )}>
            </div>
            
            {/* drawer-panel */}
            <aside className={clsx(
                "flex md:hidden fixed right-0 top-0 h-dvh z-40 min-w-[60%]",
                "px-7 pt-3  flex-col justify-between items-center gap-3",
                "bg-nav drop-shadow-[0px_1px_5px] drop-shadow-gray-300 border-l-[0.5px] border-l-[#e1ddd7]",
                "transition-all duration-300 ease-out",
                props.isDrawerOpen ? "translate-x-full" : "translate-x-0"
            )} >

                {/* top-section */}
                <section className="flex flex-row gap-2 self-end">
                    <LanguageSelector setLanguageSelect={props.setLanguageSelect} languageSelect={props.languageSelect} />
                    {/* user icon */}
                    <button className=" w-6 hover:bg-amber-50">
                        <User />
                    </button>
                </section>
                <ul>
                    <li>aaa</li>
                    <li>aaa</li>
                    <li>aaa</li>
                    <li>aaa</li>
                </ul>

                {/* menu-button-animation */}
                <span className={clsx("relative self-end bottom-0",
                    "transition-all duration-300 delay-200",
                    !props.isDrawerOpen ? " translate-y-0 " : "translate-y-5")}>
                    <BurgerMenuButton toggleDrawerMenu={props.toggleDrawerMenu} />
                </span>
            </aside>
        </>
    )
}

