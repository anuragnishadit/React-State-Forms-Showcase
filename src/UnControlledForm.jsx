import React, { useRef } from 'react'

function UnControlledForm() {
    const nameRef = useRef();
    const emailRef = useRef();
    const handleSubmit = (e) => {
        e.preventDefault()
        console.log("Name: ", nameRef.current.value)
        console.log("Email: ", emailRef.current.value)
    }
    return (
        <section className="card">
            <div className="card-header">
                <h2 className="card-title">Uncontrolled Form</h2>
                <span className="badge badge-ref">useRef</span>
            </div>
            <form className="form-stack" onSubmit={handleSubmit}>
                <div className="field">
                    <label className="field-label" htmlFor="uncontrolled-name">Name</label>
                    <input
                        id="uncontrolled-name"
                        className="input"
                        type="text"
                        ref={nameRef}
                        placeholder="Name"
                    />
                </div>
                <div className="field">
                    <label className="field-label" htmlFor="uncontrolled-email">Email</label>
                    <input
                        id="uncontrolled-email"
                        className="input"
                        type="email"
                        ref={emailRef}
                        placeholder="Email"
                    />
                </div>
                <button className="btn btn-primary btn-full" type="submit">Submit</button>
            </form>
        </section>
    )
}

export default UnControlledForm
