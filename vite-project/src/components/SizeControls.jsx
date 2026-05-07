const SizeControls = ({ fontSize, setFontSize }) => {
    return (
        <div className="size-controls">
            <button
                onClick={() =>
                    setFontSize(Math.max(12, fontSize - 2))
                }
            >
                -
            </button>

            <button
                onClick={() =>
                    setFontSize(Math.min(72, fontSize + 2))
                }
            >
                +
            </button>
        </div>
    );
};

export default SizeControls;