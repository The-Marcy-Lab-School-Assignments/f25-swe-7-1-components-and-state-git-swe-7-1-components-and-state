const Greeting = ({ text, fontSize }) => {
    return <h2 style={{ fontSize: `${fontSize}px` }}>{text}</h2>;
};

export default Greeting;