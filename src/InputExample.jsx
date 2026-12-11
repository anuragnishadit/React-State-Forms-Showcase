import React, { useState } from 'react'

function InputExample() {
    const [name, setName] = useState("");

    return (
        <section className="card">
            <div className="card-header">
                <h2 className="card-title">Live Input Greeting</h2>
                <span className="badge">Controlled Input</span>
            </div>
            <div className="card-body">
                <div className="field">
                    <label className="field-label" htmlFor="input-example-name">Your Name</label>
                    <input
                        id="input-example-name"
                        className="input"
                        type="text"
                        placeholder="Type your name..."
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>
                <div className="preview-box">
                    Hello, {name || "Guest"}
                </div>
            </div>
        </section>
    )
}

export default InputExample
