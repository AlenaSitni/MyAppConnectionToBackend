import React, { useState } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleLogin = async () => {
        setError(null);
        setLoading(true);

        const { data, error: loginError } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        setLoading(false);

        if (loginError) {
            setError(loginError.message);
            return;
        }

        console.log("LOGGED IN → TOKEN:", data?.session?.access_token);

        // Redirect to dashboard
        navigate("/");
    };

    return (
        <div style={{ maxWidth: 400, margin: "60px auto" }}>
            <h2>Login</h2>

            <div style={{ marginBottom: 15 }}>
                <label>Email</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{ width: "100%", padding: 8 }}
                />
            </div>

            <div style={{ marginBottom: 15 }}>
                <label>Password</label>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ width: "100%", padding: 8 }}
                />
            </div>

            {error && (
                <p style={{ color: "red", marginBottom: 10 }}>
                    {error}
                </p>
            )}

            <button
                onClick={handleLogin}
                disabled={loading}
                style={{ padding: "10px 20px" }}
            >
                {loading ? "Logging in…" : "Login"}
            </button>
        </div>
    );
}
