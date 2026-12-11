import React, { useState } from 'react'

function BasicValidationForm() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name || !email) {
            setError("Please Fill All Fields");
        } else {
            setError("")
            console.log("Form Submitted: ", { name, email })
            alert("Form Submitted Successfully");
        }
    }
    return (
        <section className="card">
            <div className="card-header">
                <h2 className="card-title">Basic Validation Form</h2>
                <span className="badge badge-validation">Validation</span>
            </div>
            <form className="form-stack" onSubmit={handleSubmit}>
                <div className="field">
                    <label className="field-label" htmlFor="validation-name">Name</label>
                    <input
                        id="validation-name"
                        className="input"
                        type="text"
                        placeholder="Enter Your Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>
                <div className="field">
                    <label className="field-label" htmlFor="validation-email">Email</label>
                    <input
                        id="validation-email"
                        className="input"
                        type="email"
                        placeholder="Enter Your Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                {error && <p className="error-text">{error}</p>}
                <button className="btn btn-primary btn-full" type="submit">Submit</button>
            </form>
        </section>
    )
}

export default BasicValidationForm
