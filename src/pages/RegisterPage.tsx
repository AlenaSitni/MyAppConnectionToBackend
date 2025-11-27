import React, { useState } from "react";
import { supabase } from "../supabaseClient";

export default function RegisterPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    async function handleRegister() {
        setError("");
        setSuccess("");

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        // ---------------------------
        // Supabase register user
        // ---------------------------
        const { data, error } = await supabase.auth.signUp({
            email,
            password
        });

        if (error) {
            setError(error.message);
            return;
        }

        setSuccess("Account created! Check your email inbox to confirm.");
    }

    return (
        <div style={{ maxWidth: 400, margin: "60px auto" }}>
            <h2>Register</h2>

            {/* Email */}
            <div style={{ marginBottom: 15 }}>
                <label>Email</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{ width: "100%", padding: 8 }}
                />
            </div>

            {/* Password */}
            <div style={{ marginBottom: 15 }}>
                <label>Password</label>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ width: "100%", padding: 8 }}
                />
            </div>

            {/* Confirm password */}
            <div style={{ marginBottom: 15 }}>
                <label>Confirm Password</label>
                <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    style={{ width: "100%", padding: 8 }}
                />
            </div>

            {/* Error message */}
            {error && (
                <div style={{ color: "red", marginBottom: 15 }}>
                    {error}
                </div>
            )}

            {/* Success message */}
            {success && (
                <div style={{ color: "green", marginBottom: 15 }}>
                    {success}
                </div>
            )}

            <button
                onClick={handleRegister}
                style={{ padding: "10px 20px", width: "100%" }}
            >
                Register
            </button>

            <p style={{ marginTop: 15 }}>
                Already have an account?{" "}
                <a href="/login" style={{ color: "blue" }}>Login</a>
            </p>
        </div>
    );
}
