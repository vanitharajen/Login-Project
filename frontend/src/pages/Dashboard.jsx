
import { useNavigate } from "react-router-dom";

function Dashboard() {

    const navigate = useNavigate();

    const handleLogout = () => {
        navigate("/");
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-purple-100">

            <div className="bg-white p-10 rounded-2xl shadow-lg text-center">

                <h1 className="text-3xl font-bold text-purple-600 mb-4">
                    Welcome to Dashboard!
                </h1>

                <p className="text-gray-600 mb-6">
                    You have logged in successfully.
                </p>

                <button
                    onClick={handleLogout}
                    className="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600"
                >
                    Logout
                </button>

            </div>
        </div>
    );
}

export default Dashboard;
