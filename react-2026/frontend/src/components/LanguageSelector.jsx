import { clsx } from 'clsx';


export default function LanguageSelector(props) {

/* *** Incoming Props ***
- languageSelect 
*/


    
    return (
        
        <select 
            className= {clsx(" border-gray-200 p-2 rounded-lg hover:bg-surface-soft active:bg-gray-300", 
                props.languageSelect === "tr" ? "bg-brand hover:bg-brand-hover text-white" : "bg-accent-soft text-accent-ink" )}
                
            name="languageSelection" 
            id="languageSelection"
            value={props.languageSelect}
            onChange={(e) => props.setLanguageSelect(e.target.value)}
            >,
            <option value="en">English</option>
            <option value="tr">Türkçe</option>
        </select>
        
    )
}