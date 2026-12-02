import { clsx } from 'clsx';


export default function LanguageSelector(props) {

/* *** Incoming Props ***
- languageSelect 
*/
    
    return (
        
        <select 
            className= {clsx("bg-accent-soft text-accent-ink border- border-gray-200 p-2 rounded-lg hover:bg-surface-soft active:bg-gray-300", 
                props.languageSelect === "turkish" && "bg-brand hover:bg-brand-hover text-white")}
                
            name="languageSelection" 
            id="languageSelection"
            onChange={(e) => props.setLanguageSelect(e.target.value)}
            >,
            <option value="english">English</option>
            <option value="turkish">Türkçe</option>
        </select>
        
    )
}