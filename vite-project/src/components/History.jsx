const History = ({ history, setHistory }) => {
    return (
        <div className="history">
            <h3>History</h3>
            <ul>
                {history.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>

            <button onClick={() => setHistory([])}>
                Clear History
            </button>
        </div>
    )
}

export default History;