import React, { useState } from 'react'

function Student() {
    const [student, setStudent] = useState({
        name: "Anurag",
        age: "20",
        city: "Sultanpur"
    })
    const change = () => {
        setStudent({ ...student, city: "Lucknow" })
    }
    return (
        <section className="card">
            <div className="card-header">
                <h2 className="card-title">Student Details</h2>
                <span className="badge">Object State</span>
            </div>
            <div className="card-body">
                <div className="info-list">
                    <div className="info-row">
                        <span className="info-key">Name</span>
                        <span className="info-val">{student.name}</span>
                    </div>
                    <div className="info-row">
                        <span className="info-key">Age</span>
                        <span className="info-val">{student.age}</span>
                    </div>
                    <div className="info-row">
                        <span className="info-key">City</span>
                        <span className="info-val">{student.city}</span>
                    </div>
                </div>
                <button type="button" className="btn btn-primary btn-full" onClick={change}>
                    Change City
                </button>
            </div>
        </section>
    )
}

export default Student
