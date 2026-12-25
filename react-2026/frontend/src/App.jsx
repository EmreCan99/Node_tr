import { useState, useEffect } from 'react'
import './App.css'
import './styles/tokens.css'

import Navbar from "./components/Navbar.jsx"
import DrawerMenuMobile from "./components/DrawerMenuMobile.jsx"
import Landing from "./pages/Landing.jsx"
import Discover from "./pages/Discover.jsx"
import Puzzles from "./pages/Puzzles.jsx"



function App() {

  const VITE_NODE_API_URL = import.meta.env.VITE_NODE_API_URL;

  // ============================================================================
  // STATES
  // ============================================================================
  const [status, setStatus] = useState("Loading...")
  const [whichPage, setWhichPage] = useState("Landing")
  const [isDrawerOpen, setDrawerOpen] = useState("false")
  const [todaysDate, setTodaysDate] = useState()

  // initialize the state from the localstorage
  const [languageSelect, setLanguageSelect] = useState(() => {
    return (localStorage.getItem("languageSelect") || "en")
  })

  

  // Api Check
  useEffect(() => {
    fetch(`${VITE_NODE_API_URL}/api/check`)
      .then((res) => res.json())
      .then((data) => {
        setStatus(data.message)
        console.log("The API Path is: ", VITE_NODE_API_URL)
        console.log("The data is: ", data.message)
      })
      .catch((error) => {
        setStatus("error")
        console.error(error)
      })
  }, [])

  // Api Get Date
  useEffect (() => {
    fetch(`${VITE_NODE_API_URL}/api/date`)
      .then((res) => res.json())
      .then((data) => setTodaysDate(data))
      .catch((err) => console.log("Error while fetching the date: ", err))
  }, [])


  // localstorage => langauge selector
  useEffect(() => {
    if (typeof Storage !== "undefined") {
      localStorage.setItem("languageSelect", languageSelect)
    } else {
      console.log("browser does NOT supports localstorage")
    }

  }, [languageSelect])

  // Keyboard Shortcuts
  useEffect(() => {
    function handleGlobalShortcuts(event) {
      // Check Ctrl (Windows/Linux) OR Cmd (macOS), and ensure Alt/Shift aren't also held
      const isModifierPressed = event.ctrlKey || event.metaKey;

      // Go to Puzzles Page
      if (isModifierPressed && !event.altKey && event.key.toLowerCase() === "p") {
        // Prevent the browser's built-in shortcut (e.g., focusing the address/search bar)
        event.preventDefault();
        setWhichPage("Puzzles");
      }
    }

    window.addEventListener("keydown", handleGlobalShortcuts);
    return () => window.removeEventListener("keydown", handleGlobalShortcuts);
  }, []);

  // ============================================================================
  // UTILITIES
  // ============================================================================

  // Drawer Menu
  function toggleDrawerMenu() {
    setDrawerOpen((prev) => !prev)
  }


  return (
    <div data-app="app-shell" className=' pb-16 md:pb-0 min-h-dvh ?? h-dvh overflow-hidden ?? grid grid-cols-1 grid-rows-[1fr_auto] md:grid-rows-[auto_1fr] bg-page'>

      <Navbar
        whichPage={whichPage} setWhichPage={setWhichPage}
        languageSelect={languageSelect} setLanguageSelect={setLanguageSelect}
        isDrawerOpen={isDrawerOpen} toggleDrawerMenu={toggleDrawerMenu} />
      <DrawerMenuMobile
        languageSelect={languageSelect} setLanguageSelect={setLanguageSelect}
        isDrawerOpen={isDrawerOpen} toggleDrawerMenu={toggleDrawerMenu} />

      {  // Load the Landing page
        whichPage === "Landing" ? (
          <Landing status={status} setWhichPage={setWhichPage} languageSelect={languageSelect} todaysDate={todaysDate}/>

          // Load the Discover page
        ) : whichPage === "Discover" ? (
          <Discover languageSelect={languageSelect} />

          // Load the Puzzles page
        ) : whichPage === "Puzzles" ? (
          <Puzzles languageSelect={languageSelect} todaysDate={todaysDate} />

        ) : null
      }


    </div>
  )
}

export default App
