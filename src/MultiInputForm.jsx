import React, { useState } from 'react'

function MultiInputForm() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        age: ""
    })

    const handleSubmit = (e) => {
        e.preventDefault()
        console.log(formData)
    }
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    return (
        <section className="card">
            <div className="card-header">
                <h2 className="card-title">Multi Input Form</h2>
                <span className="badge badge-form">Shared Handler</span>
            </div>
            <form className="form-stack" onSubmit={handleSubmit}>
                <div className="field">
                    <label className="field-label" htmlFor="multi-name">Name</label>
                    <input
                        id="multi-name"
                        className="input"
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={formData.name}
                        onChange={handleChange}
                    />
                </div>
                <div className="field">
                    <label className="field-label" htmlFor="multi-email">Email</label>
                    <input
                        id="multi-email"
                        className="input"
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={handleChange}
                    />
                </div>
                <div className="field">
                    <label className="field-label" htmlFor="multi-age">Age</label>
                    <input
                        id="multi-age"
                        className="input"
                        type="number"
                        name="age"
                        placeholder="Age"
                        value={formData.age}
                        onChange={handleChange}
                    />
                </div>
                <button className="btn btn-primary btn-full" type="submit">Submit</button>
            </form>
        </section>
    )
}

export default MultiInputForm;
