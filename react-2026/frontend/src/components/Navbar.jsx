import { clsx } from 'clsx';
import { User } from 'lucide-react';

import NavbarDesktop from './NavbarDesktop';
import NavbarMobile from './NavbarMobile';
import LanguageSelector from "./LanguageSelector"

/* *** Incoming Props ***
- whichPage
- languageSelect 
*/


export default function Navbar({ ...props }) {


    return (
       
        <>
            {/* Hidden on Mobile md: */}
            <NavbarDesktop {...props} />

            {/* Displayed on mobile */}
            <NavbarMobile {...props} />
        </>

    )
}

