import { clsx } from 'clsx';


export default function LanguageSelector(props) {

/* *** Incoming Props ***
- languageSelect 
*/
    
    return (
        
        <select 
            className= {clsx("bg-[#ffddb8] text-[#754800] border- border-gray-200 p-2 rounded-lg hover:bg-gray-100 active:bg-gray-300", 
                props.languageSelect === "turkish" && "bg-nav-activeline text-white")}
                
            name="languageSelection" 
            id="languageSelection"
            onChange={(e) => props.setLanguageSelect(e.target.value)}
            >,
            <option value="english">English</option>
            <option value="turkish">Türkçe</option>
        </select>
        
    )
}