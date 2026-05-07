const LanguageButtons = ({ setLanguage, language }) => {
    const languages = ["English", "Spanish", "French", "Japanese", "Chinese"];

    return (
        <div className="language-container">
            {
                languages.map((lang) => (
                    <button
                        key={lang}
                        onClick={() => setLanguage(lang)}
                        className={`language-btn ${language === lang ? "active" : ""}`}
                    >
                        {lang}
                    </button>
                ))
            }
        </div >
    );
};

export default LanguageButtons;