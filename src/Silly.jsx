import { useState } from 'react';

function Silly() {
    const [text, setText] = useState("hehe");
    return (
        <section>
            <p>{text}</p>
            <button onClick={() => setText(text + " " + "hehe")}>What will I do?</button>
        </section>
    );
}

export default Silly;
