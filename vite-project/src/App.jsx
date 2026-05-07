import { useState } from "react";
import Greeting from "./components/Greeting";
import LanguageButtons from "./components/LanguageButtons";
import SizeControls from "./components/SizeControls";
import ThemeToggle from "./components/ThemeToggle";
import History from "./components/History";

function App() {
    // ✅ 1. STATE (goes here)
    const [language, setLanguage] = useState("English");
    const [fontSize, setFontSize] = useState(20);
    const [darkMode, setDarkMode] = useState(false);
    const [history, setHistory] = useState([]);

    // ✅ 2. LOGIC (also here)
    const greetings = {
        English: "Hello (Hello)",
        Spanish: "Hola (OH-la)",
        French: "Bonjour (bohn-ZHOOR)",
        Japanese: "こんにちは (Konnichiwa)",
        Chinese: "你好 (Nǐ hǎo)"
    };
    // Create a handler in App
    const handleLanguageChange = (lang) => {
        setLanguage(lang);

        const greetingText = greetings[lang];
        const historyItem = `${lang} - ${greetingText}`;

        setHistory((prevHistory) => {
            const newHistory = [
                historyItem,
                ...prevHistory.filter(item => item !== historyItem)
            ];
            return newHistory.slice(0, 5);
        });
    };


    // ✅ 3. UI (JSX goes here)
    return (
        <div
            className={`app-container ${darkMode ? "dark" : "light"}`}>


            {/* 🌙 Theme Toggle */}
            <ThemeToggle
                darkMode={darkMode}
                setDarkMode={setDarkMode}
            />

            {/* 🌍 Language Buttons */}
            <LanguageButtons
                setLanguage={handleLanguageChange}
                language={language}
            />

            {/* 🕓 History */}
            <History
                history={history}
                setHistory={setHistory}
            />

            {/* 🔤 Size Controls */}
            <SizeControls
                fontSize={fontSize}
                setFontSize={setFontSize}
            />

            {/* 💬 Greeting */}
            <Greeting
                text={greetings[language]}
                fontSize={fontSize}
            />
        </div>
    );
}
export default App;