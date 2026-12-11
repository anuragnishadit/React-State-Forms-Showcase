import React, { useState } from 'react'

function UserProfile() {
    const [name, setName] = useState("Guest");
    const [age, setAge] = useState(18);
    return (
        <section className="card">
            <div className="card-header">
                <h2 className="card-title">User Profile</h2>
                <span className="badge">Multiple State</span>
            </div>
            <div className="card-body">
                <div className="info-list">
                    <div className="info-row">
                        <span className="info-key">Name</span>
                        <span className="info-val">{name}</span>
                    </div>
                    <div className="info-row">
                        <span className="info-key">Age</span>
                        <span className="info-val">{age}</span>
                    </div>
                </div>
                <div className="btn-group">
                    <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => setName("Anurag Nishad")}
                    >
                        Change Name
                    </button>
                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => setAge(age + 1)}
                    >
                        Change Age
                    </button>
                </div>
            </div>
        </section>
    )
}

export default UserProfile
