import { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../../redux/authSlice";
import { useNavigate } from "react-router";

const credentials: Record<string, { password: string; role: string }> = {
  "admin@gmail.com": { password: "admin123", role: "admin" },
  "editor@gmail.com": { password: "editor123", role: "editor" },
};

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = () => {
    const user = credentials[email];

    if (!user) {
      setError("User not found");
      return;
    }

    if (user.password !== password) {
      setError("Invalid password");
      return;
    }

    dispatch(login({ token: "fake-jwt-token", role: user.role }));
    navigate("/dashboard/home");
  };

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="flex flex-col gap-4 border border-gray-300 rounded-md p-5 w-80">
        <h2 className="text-lg font-bold text-center">Please Login</h2>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none"
        />

        <button
          onClick={handleLogin}
          className="w-full bg-[#18181B] text-white py-2 px-4 rounded font-medium"
        >
          Login
        </button>
        <p className="text-xs text-gray-500 text-center mt-2">
          Demo accounts:
          <br />
          admin@gmail.com / admin123
          <br />
          editor@gmail.com / editor123
          <br />
        </p>
      </div>
    </div>
  );
};

export default Login;
