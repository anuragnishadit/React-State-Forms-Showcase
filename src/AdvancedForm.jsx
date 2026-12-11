import React, { useState } from 'react'

function AdvancedForm() {
    const [formData, setFormData] = useState({
        gender: "",
        country: "India",
        agree: false
    })
    const handleSubmit = (e) => {
        e.preventDefault()
        alert("Form Submitted")
        console.log(formData)
    }
    const handleChange = (e) => {
        const { name, type, value, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value
        }))
    }
    return (
        <section className="card">
            <div className="card-header">
                <h2 className="card-title">Checkbox, Radio &amp; Select</h2>
                <span className="badge badge-form">Advanced Controls</span>
            </div>
            <form className="form-stack" onSubmit={handleSubmit}>
                <div className="field">
                    <span className="field-label">Gender</span>
                    <div className="radio-group">
                        <label className="choice-pill">
                            <input
                                type="radio"
                                name="gender"
                                value="Male"
                                onChange={handleChange}
                                checked={formData.gender === "Male"}
                            />
                            Male
                        </label>
                        <label className="choice-pill">
                            <input
                                type="radio"
                                name="gender"
                                value="Female"
                                onChange={handleChange}
                                checked={formData.gender === "Female"}
                            />
                            Female
                        </label>
                    </div>
                </div>
                <div className="field">
                    <label className="field-label" htmlFor="advanced-country">Country</label>
                    <select
                        id="advanced-country"
                        className="select"
                        name="country"
                        onChange={handleChange}
                        value={formData.country}
                    >
                        <option value="India">India</option>
                        <option value="USA">USA</option>
                        <option value="UK">UK</option>
                    </select>
                </div>
                <label className="checkbox-row">
                    <input
                        type="checkbox"
                        name="agree"
                        onChange={handleChange}
                        checked={formData.agree}
                    />
                    I agree to terms and conditions
                </label>
                <button className="btn btn-primary btn-full" type="submit">Submit</button>
            </form>
        </section>
    );
}

export default AdvancedForm;
