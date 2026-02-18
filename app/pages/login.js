"use client";
import { useState } from "react";
import { useAuth } from "@/lib/AuthContext";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const { login } = useAuth();
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            await login(email, password);
            router.push("/admin"); // Send them to admin after success
        } catch (err) {
            setError("Invalid credentials");
        }
    };

    return (
        <div className="p-10 max-w-md mx-auto">
            <h1 className="text-2xl mb-4">Admin Login</h1>
            {error && <p className="text-red-500">{error}</p>}
            <form onSubmit={handleLogin} className="flex flex-col gap-4">
                <input
                    type="email"
                    placeholder="Email"
                    className="border p-2"
                    onChange={(e) => setEmail(e.target.value)}
                />
                <input
                    type="password"
                    placeholder="Password"
                    className="border p-2"
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button type="submit" className="bg-black text-white p-2">Login</button>
            </form>
        </div>
    );
}