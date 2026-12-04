import { clsx } from 'clsx';
import { User } from 'lucide-react';

import NavbarDesktop from './NavbarDesktop';
import NavbarMobile from './NavbarMobile';
import LanguageSelector from "./LanguageSelector"

/* *** Incoming Props ***
- whichPage
- languageSelect 
*/


export default function Navbar({ setWhichPage, setLanguageSelect, languageSelect, whichPage }) {
    return (
        /* Hidden on Mobile md: */
        <>
            <NavbarDesktop setWhichPage={setWhichPage} setLanguageSelect={setLanguageSelect} languageSelect={languageSelect} whichPage={whichPage} />
            <NavbarMobile setWhichPage={setWhichPage} setLanguageSelect={setLanguageSelect} languageSelect={languageSelect} whichPage={whichPage} />
        </>

    )
}

