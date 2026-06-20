import React, { useState } from "react";
import { registerUser } from "../services/AuthService";
import { useNavigate } from "react-router-dom";

function Register() {

    const navigate = useNavigate();

    const [user, setUser] = useState({
        username: "",
        email: "",
        password: ""
    });

    const handleRegister = async (e) => {

        e.preventDefault();

        try {

            await registerUser(user);

            alert("Registration Successful");

            navigate("/login");

        } catch (error) {

            alert("Registration Failed");
        }
    };

    return (
        <div style={{ width: "400px", margin: "100px auto" }}>

            <h2>Register</h2>

            <form onSubmit={handleRegister}>

                <input
                    type="text"
                    placeholder="Username"
                    onChange={(e) =>
                        setUser({
                            ...user,
                            username: e.target.value
                        })}
                    required
                />

                <br /><br />

                <input
                    type="email"
                    placeholder="Email"
                    onChange={(e) =>
                        setUser({
                            ...user,
                            email: e.target.value
                        })}
                    required
                />

                <br /><br />

                <input
                    type="password"
                    placeholder="Password"
                    onChange={(e) =>
                        setUser({
                            ...user,
                            password: e.target.value
                        })}
                    required
                />

                <br /><br />

                <button type="submit">
                    Register
                </button>

            </form>

        </div>
    );
}

export default Register;