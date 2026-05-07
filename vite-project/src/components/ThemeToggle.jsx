const ThemeToggle = ({ darkMode, setDarkMode }) => {
    return (
        <div>
            <button
                className="theme-btn"
                onClick={() => setDarkMode(!darkMode)}
            >
                {darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            </button>

            <h1>Greeting App</h1>
        </div>
    );
};
export default ThemeToggle;