import { clsx } from 'clsx';
import { House, Compass, BowArrow, Menu } from "lucide-react"

export default function NavbarMobile(props) {
    return (
        <header /* bottom-Nav-bar */ className="md:hidden fixed bottom-0 z-10
                        px-8 py-5 w-full flex items-center justify-between gap-3
                        bg-nav drop-shadow-[0px_1px_5px] drop-shadow-gray-300 border-b-[0.5px] border-b-[#e1ddd7]">
            <button>
                <House />
            </button>
            <button>
                <Compass />
            </button>
            <button>
                <BowArrow />
            </button>
            <button>
                <Menu />
            </button>
        </header>
    )
}