import { useState, useRef } from "react";
import { useOnClickOutside } from "usehooks-ts";

export default function LoginForm(loggedIn, setLoggedIn) {
  const [isVisible, setIsVisible] = useState(false);
  const className = isVisible ? "block" : "hidden";

  const [errorMessage, setErrorMessage] = useState("");
  const showError = errorMessage ? "block" : "hidden";

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const loginRef = useRef();

  const handleClickOutside = () => {
    // Your custom logic here
    setIsVisible(false);
  };

  useOnClickOutside(loginRef, handleClickOutside);

  function handleLogin(e) {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users"));

    const user = {
      username: username,
      password: password,
    };

    const existingUsers = users || [];
    let userExists = false;

    existingUsers.forEach((u) => {
      if (u.username === user.username) {
        if (u.password === user.password) {
          setIsLoggedIn(true);
          return userExists = true;
        } else {
          setErrorMessage("Falsches Password");
          return userExists = false;
        }
      }
    });
    
    if (errorMessage) {
      setPassword("");
      return;
    }

    if (!userExists && user.username && user.password) {
      existingUsers.push(user);
      localStorage.setItem("users", JSON.stringify(existingUsers));
    }

    setUsername("");
    setPassword("");
  }

  return (
    <div className="relative">
      <button
        className="px-4 py-2 border-white border-1 rounded-lg hover:border-orange-500"
        type="button"
        onClick={() => setIsVisible(!isVisible)}
      >
        Login
      </button>
      {isVisible && (
        <div
          className="{className} z-100 p-8 text-blue-700 absolute top-10 right-0 bg-white shadow-md rounded-lg"
          ref={loginRef}
        >
          <form className="flex flex-col gap-4" autoComplete="on">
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
            <p value={errorMessage} className="{ showError } text-red-500"></p>
            <button
              onClick={(e) => handleLogin(e)}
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
