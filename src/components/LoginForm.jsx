import { useState, useRef, useContext } from "react";
import { useOnClickOutside } from "usehooks-ts";
import UserContext from "../contexts/UserContext.jsx";

export default function LoginForm() {
  const [isVisible, setIsVisible] = useState(false);
  const className = isVisible ? "block" : "hidden";

  const [errorMessage, setErrorMessage] = useState("");
  const showError = errorMessage ? "block" : "hidden";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const { login, logout, user } = useContext(UserContext);
  const loginRef = useRef();

  const handleClickOutside = () => {
    // Your custom logic here
    setIsVisible(false);
  };

  useOnClickOutside(loginRef, handleClickOutside);

  async function handleLogin(e) {
    e.preventDefault();

    try {
      await login(username, password);
      setUsername("");
      setPassword("");
      setErrorMessage("");
      setIsVisible(false);
    } catch (error) {
      setErrorMessage(error.message);
      setPassword("");
    }
  }

  return (
    <div className="relative">
      {user ? (
        <button
          className="px-4 py-2 border-white border-1 rounded-lg hover:border-orange-500"
          type="button"
          onClick={logout}
        >
          Logout
        </button>
      ) : (
        <button
          className="px-4 py-2 border-white border-1 rounded-lg hover:border-orange-500"
          type="button"
          onClick={() => setIsVisible(!isVisible)}
        >
          Login
        </button>
      )}
      {isVisible && (
        <div
          className={`${className} z-100 p-8 text-blue-700 absolute top-10 right-0 bg-white shadow-md rounded-lg`}
          ref={loginRef}
        >
          <form className="flex flex-col gap-4" autoComplete="on" onSubmit={handleLogin}>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="px-2 py-2 border-blue-500 border-1 rounded-lg"
              type="text"
              placeholder="Username"
              autoComplete="username"
            />
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="px-2 py-2 border-blue-500 border-1 rounded-lg"
              type="password"
              placeholder="Password"
              autoComplete="current-password"
            />
            <p className={`${showError} text-red-500`}>{errorMessage}</p>
            <button
              className="px-4 py-2 border-blue-500 border-1 rounded-lg hover:border-orange-500"
              type="submit"
            >
              Login
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
