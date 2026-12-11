import React, { useState } from 'react'

function ToggleText() {
    const [isvisible, setIsVisible] = useState(false);

    return (
        <section className="card">
            <div className="card-header">
                <h2 className="card-title">Toggle Text</h2>
                <span className="badge">Boolean State</span>
            </div>
            <div className="card-body">
                <button
                    type="button"
                    className="btn btn-outline btn-full"
                    onClick={() => setIsVisible(!isvisible)}
                >
                    {isvisible ? "Hide" : "Show"} Text
                </button>
                {isvisible && (
                    <p className="secret-message">This is secret message</p>
                )}
            </div>
        </section>
    )
}

export default ToggleText
