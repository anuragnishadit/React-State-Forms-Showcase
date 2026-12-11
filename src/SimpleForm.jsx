import React, { useState } from 'react'

function SimpleForm() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const handleSubmit = (e) => {
        e.preventDefault()
        console.log("Name: ", name)
        console.log("Email: ", email)

    }
    return (
        <section className="card">
            <div className="card-header">
                <h2 className="card-title">React Form Example</h2>
                <span className="badge badge-form">Controlled Form</span>
            </div>
            <form className="form-stack" onSubmit={handleSubmit}>
                <div className="field">
                    <label className="field-label" htmlFor="simple-name">Name</label>
                    <input
                        id="simple-name"
                        className="input"
                        type="text"
                        placeholder="Enter name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>
                <div className="field">
                    <label className="field-label" htmlFor="simple-email">Email</label>
                    <input
                        id="simple-email"
                        className="input"
                        type="email"
                        placeholder="Enter email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <button className="btn btn-primary btn-full" type="submit">Submit</button>
            </form>
        </section>
    )
}

export default SimpleForm;
