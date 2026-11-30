
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {

    // State variables
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    // Navigation
    const navigate = useNavigate();

    // Form submit function
    const handleSubmit = async (e) => {

        e.preventDefault();

        let newErrors = {};

        // Email validation
        if (email.trim() === "") {
            newErrors.email = "Email is required";
        }
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.email = "Enter a valid email address";
        }

        // Password validation
        if (password.trim() === "") {
            newErrors.password = "Password is required";
        }
        else if (password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        }

        setErrors(newErrors);
        setMessage("");

        // API request
        if (Object.keys(newErrors).length === 0) {

            try {
                setLoading(true);

                const response = await axios.post(
                    "https://login-project-8kcg.onrender.com/api/login",
                    {
                        email: email,
                        password: password
                    }
                );

                setMessage(response.data.message);

                // Redirect to Dashboard
                navigate("/dashboard");

            } catch (error) {

                setMessage(
                    error.response?.data?.message || "Something went wrong"
                );

            } finally {
                setLoading(false);
            }
        }
    };

    return (

        <div className="min-h-screen bg-purple-100 flex items-center justify-center p-4">

            {/* Main Login Card */}

            <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl overflow-hidden grid md:grid-cols-2">

                {/* LEFT SIDE - PURPLE NATURE IMAGE */}

                <div className="relative min-h-[550px]">

                    <img
                        src="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1000"
                        alt="Purple nature background"
                        className="absolute inset-0 w-full h-full object-cover"
                    />

                    {/* Purple Overlay */}

                    <div className="absolute inset-0 bg-purple-900/40 flex items-end p-10">

                        <div className="text-white">

                            <h2 className="text-4xl font-bold mb-3">
                                Welcome Back!
                            </h2>

                            <p className="text-lg">
                                A fresh start begins here.
                            </p>

                        </div>

                    </div>

                </div>

                {/* RIGHT SIDE - LOGIN FORM */}

                <div className="bg-white p-8 md:p-12 flex flex-col justify-center">

                    <h1 className="text-3xl font-bold text-purple-700 text-center mb-3">
                        Welcome Back!
                    </h1>

                    <p className="text-gray-500 text-center mb-8">
                        Login to your account
                    </p>

                    <form onSubmit={handleSubmit}>

                        {/* Email Field */}

                        <label className="block font-semibold mb-2 text-gray-700">
                            Email Address
                        </label>

                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full border border-gray-300 rounded-xl p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-400"
                        />

                        {errors.email && (
                            <p className="text-red-500 text-sm mb-3">
                                {errors.email}
                            </p>
                        )}

                        {/* Password Field */}

                        <label className="block font-semibold mb-2 text-gray-700">
                            Password
                        </label>

                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full border border-gray-300 rounded-xl p-3 mb-4 focus:outline-none focus:ring-2 focus:ring-purple-400"
                        />

                        {errors.password && (
                            <p className="text-red-500 text-sm mb-3">
                                {errors.password}
                            </p>
                        )}

                        {/* Login Button */}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-purple-600 text-white py-3 rounded-xl font-semibold hover:bg-purple-700 transition disabled:opacity-50"
                        >
                            {loading ? "Logging in..." : "Login"}
                        </button>

                    </form>

                    {/* API Response Message */}

                    {message && (
                        <p className="text-center mt-4 font-medium text-red-600">
                            {message}
                        </p>
                    )}

                </div>

            </div>

        </div>
    );
}

export default Login;
