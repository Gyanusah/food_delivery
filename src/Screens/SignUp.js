

import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function SignUp() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        location: "",
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Frontend validation
        if (!formData.email.includes("@")) {
            alert("Please enter a valid email address");
            return;
        }
        if (formData.password.length < 4) {
            alert("Password must be at least 4 characters long");
            return;
        }

        try {
            const response = await fetch("http://localhost:5000/api/SignUp", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: formData.name.trim(),
                    email: formData.email.trim(),
                    password: formData.password.trim(),
                    location: formData.location.trim(),
                }),
            });

            const data = await response.json();
            console.log("Response:", data);

            if (response.ok) {
                alert("User created successfully!");
                setFormData({ name: "", email: "", password: "", location: "" });
            } else {
                if (data.errors) {
                    alert(data.errors.map((err) => err.msg).join("\n"));
                } else {
                    alert("Failed to create user.");
                }
            }
        } catch (error) {
            console.error("Error creating user:", error);
            alert("Something went wrong.");
        }
    };

    const onChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="container">
            <form onSubmit={handleSubmit}>
                {/* Name */}
                <div className="mb-3">
                    <label className="form-label">Name</label>
                    <input type="text" className="form-control" name="name" value={formData.name} onChange={onChange} required />
                </div>

                {/* Email */}
                <div className="mb-3">
                    <label className="form-label">Email address</label>
                    <input
                        type="email" className="form-control" name="email" value={formData.email} onChange={onChange} required/>
                    <div className="form-text"> We'll never share your email with anyone else. </div>
                </div>

                {/* Password */}
                <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input type="password" className="form-control" name="password" value={formData.password} onChange={onChange}  required/>
                </div>

                {/* Address */}
                <div className="mb-3">
                    <label className="form-label">Address</label>
                    <input type="text" className="form-control" name="location"   value={formData.location} onChange={onChange} />
                </div>
                <button type="submit" className="btn btn-primary">Submit</button>
                <Link to="/Login" className="m-3 btn btn-danger ms-2">Already have an account</Link>
            </form>
        </div>
    );
}
