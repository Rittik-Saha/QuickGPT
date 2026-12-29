import React, { useState } from "react";
import { useAppContext } from "../context/AppContext";
import { assets } from "../assets/assets";

const Login = () => {
  const { login, register, loginAsDemo } = useAppContext();

  const [state, setState] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const result =
      state === "register"
        ? register(name, email, password)
        : login(email, password);

    if (!result.ok) {
      setError(result.error);
    }
  };

  const switchMode = (nextState) => {
    setState(nextState);
    setError("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 m-auto items-start p-8 py-10 w-80 sm:w-96 text-gray-600 rounded-xl shadow-2xl border border-gray-200 bg-white"
    >
      <img
        src={assets.logo_full_dark}
        alt="QuickGPT"
        className="w-40 mx-auto mb-1"
      />
      <p className="text-2xl font-medium m-auto text-gray-800">
        <span className="text-purple-700">User</span>{" "}
        {state === "login" ? "Login" : "Sign Up"}
      </p>

      {error && (
        <div className="w-full text-xs text-red-700 bg-red-50 border border-red-200 rounded-md px-3 py-2">
          {error}
        </div>
      )}

      {state === "register" && (
        <div className="w-full">
          <label className="text-sm font-medium text-gray-700">Name</label>
          <input
            onChange={(e) => setName(e.target.value)}
            value={name}
            placeholder="Your full name"
            className="border border-gray-300 rounded-md w-full p-2 mt-1 outline-purple-700 text-sm"
            type="text"
            required
          />
        </div>
      )}

      <div className="w-full">
        <label className="text-sm font-medium text-gray-700">Email</label>
        <input
          onChange={(e) => setEmail(e.target.value)}
          value={email}
          placeholder="admin@example.com"
          className="border border-gray-300 rounded-md w-full p-2 mt-1 outline-purple-700 text-sm"
          type="email"
          required
        />
      </div>

      <div className="w-full">
        <label className="text-sm font-medium text-gray-700">Password</label>
        <input
          onChange={(e) => setPassword(e.target.value)}
          value={password}
          placeholder={state === "register" ? "At least 6 characters" : "password123"}
          className="border border-gray-300 rounded-md w-full p-2 mt-1 outline-purple-700 text-sm"
          type="password"
          required
        />
      </div>

      {state === "register" ? (
        <p className="text-sm">
          Already have an account?{" "}
          <span
            onClick={() => switchMode("login")}
            className="text-purple-700 font-medium cursor-pointer hover:underline"
          >
            Login here
          </span>
        </p>
      ) : (
        <p className="text-sm">
          Don&apos;t have an account?{" "}
          <span
            onClick={() => switchMode("register")}
            className="text-purple-700 font-medium cursor-pointer hover:underline"
          >
            Sign up here
          </span>
        </p>
      )}

      <button
        type="submit"
        className="bg-purple-700 hover:bg-purple-800 transition-all text-white w-full py-2.5 rounded-md cursor-pointer font-medium"
      >
        {state === "register" ? "Create Account" : "Login"}
      </button>

      <div className="w-full flex items-center gap-2 text-xs text-gray-400">
        <span className="flex-1 h-px bg-gray-200" />
        OR
        <span className="flex-1 h-px bg-gray-200" />
      </div>

      <button
        type="button"
        onClick={loginAsDemo}
        className="w-full py-2 rounded-md border border-purple-300 text-purple-700 hover:bg-purple-50 transition-all text-sm font-medium cursor-pointer"
      >
        Continue as Demo User (200 credits)
      </button>
      <p className="w-full text-center text-[11px] text-gray-400">
        Demo login: <span className="font-mono">admin@example.com</span> /{" "}
        <span className="font-mono">password123</span>
      </p>
    </form>
  );
};

export default Login;