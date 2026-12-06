import { Menu } from 'lucide-react';



export default function BurgerMenuButton(props) {

    return (
        <button onClick={props.toggleDrawerMenu} className="relative self-end bottom-0 py-5 pb-5 px-4">
            <Menu />
        </button>
        
    )
}