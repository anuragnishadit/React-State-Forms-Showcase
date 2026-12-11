import React, { useState } from 'react'

function Counter() {
    const [count, setCount] = useState(0);
    const increase = () => {
        setCount(count + 1)
    }
    const decrease = () => {
        setCount(count - 1)
    }
    return (
        <section className="card">
            <div className="card-header">
                <h2 className="card-title">Counter</h2>
                <span className="badge">useState</span>
            </div>
            <div className="card-body">
                <div className="counter-display">
                    <span className="counter-label">Current Count</span>
                    <span className="counter-value">{count}</span>
                </div>
                <div className="btn-group">
                    <button type="button" className="btn btn-primary" onClick={increase}>
                        + Increase
                    </button>
                    <button type="button" className="btn btn-secondary" onClick={decrease}>
                        - Decrease
                    </button>
                </div>
            </div>
        </section>
    )
}

export default Counter
