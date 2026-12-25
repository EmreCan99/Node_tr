import { useState } from "react";
import { searchWord } from "../services/dictionaryService.js"



export default function Landing({ status, setWhichPage, languageSelect, todaysDate }) {

    const [query, setQuery] = useState("")
    const [translationEn, setTranslationEn] = useState([])
    const [hasSearched, setHasSearched] = useState(false)


    const STATUS_LABELS = {
        loading: {
            en: "🟡 Loading...",
            tr: "🟡 Yükleniyor..."
        },
        alive: {
            en: "🟢 Server is Alive",
            tr: "🟢 Sunucuya Bağlanıldı"
        },
        error: {
            en: "🔴 Server Not Reachable",
            tr: "🔴 Sunucuya Bağlanılamadı"
        }
    }


    // Search And bring the Entry from local words_tr JSON
    async function handleSubmit(e) {
        e.preventDefault()
        setHasSearched(true)
        console.log("query: ", query)

        if (query === "q") {
            setWhichPage("Discover")
        }

        const entry = await searchWord(query)
        console.log("entry: ", entry)

        let translations_en = []

        entry?.senses.forEach((sense) => {
            translations_en.push(sense.translations_en[0])
        })
        console.log("translations_en: ", translations_en)

        // set the state for Translation
        setTranslationEn(translations_en)
        console.log("the state is: ", translationEn)
    }

    // Map the results <li> for the state array: translationEn
    // + the styling of the items
    function mapTranslationRender(array) {

        return (
            array.length > 0 ?
                array.map((x) => { return <li className="pb-2 list-decimal list-outside">{x} </li> })
                : <li className="list-none -ml-5">No result</li>
        )
    }



    return (
        <main /* main-landing */ className="w-full p-4 flex flex-col justify-start items-center 
            transition-all duration-200 starting:opacity-0 starting:-translate-x-15">

            <section data-element="card" className='min-h-[50vh] max-w-[90lvw] mt-8 flex flex-col justify-start gap-4 '>
                <h1 className="text-2xl text-center text-brand font-serif font-bold">{languageSelect === "en" ? "Dictionator" : "Sözlük"}</h1>

                {/* API Status message */}
                {/* <p className="text-ink">{STATUS_LABELS[status]?.[languageSelect] ?? status}</p> */}

                <form onSubmit={handleSubmit} className="mt-5 flex justify-start items-center flex-wrap gap-3">
                    <input /* "input-search" */ className="min-w-0 flex-[1_1_200px] py-1 px-2 bg-gray-100 rounded-lg border-[0.5px] border-gray-400 focus:shadow-[0_0_0_1px_#8e062350]"
                        type="text" placeholder={languageSelect === "en" ? "type your word" : "arama sözcüğünü yazın"} name="search-query"
                        value={query} onChange={(e) => setQuery(e.target.value)} />

                    <button /* "btn-search" */ type="submit" className="flex-[0_0_auto] py-1 px-2 bg-button rounded-lg border-[0.5px] text-button-text
                                        hover:bg-button-hover active:bg-brand-soft" >
                        {languageSelect === "en" ? "Search" :
                            languageSelect === "tr" ? "Ara" : null}
                    </button>
                </form>

                {hasSearched &&
                    <ol /* "translation-results" */ className="pl-5" >
                        {mapTranslationRender(translationEn)}
                    </ol>
                }

                {todaysDate ?
                    <p>{todaysDate.fullDateString}</p>
                    : null}


            </section>
        </main>
    )
}