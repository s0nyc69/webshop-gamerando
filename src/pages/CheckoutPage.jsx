import { useState, useRef } from "react";
import App from "../App";

export default function CheckoutPage() {
  const [firstName, setFirstName] = useState("");
  const [firstNameError, setFirstNameError] = useState("");
  const firstNameRef = useRef("");
  const [lastName, setLastName] = useState("");
  const [lastNameError, setLastNameError] = useState("");
  const lastNameRef = useRef("");
  const [street, setStreet] = useState("");
  const [streetError, setStreetError] = useState("");
  const streetRef = useRef("");
  const [zip, setZip] = useState("");
  const [zipError, setZipError] = useState("");
  const zipRef = useRef("");
  const [city, setCity] = useState("");
  const [cityError, setCityError] = useState("");
  const cityRef = useRef("");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const emailRef = useRef("");
  // ... die übrigen Felder nach demselben Muster ...

  function handleSubmit(event) {
    event.preventDefault();

    const order = { firstName, lastName, steet, zip, city, email };
    console.log(order);
  }

  return (
      <div className="flex-1 p-8">
        <h1 className="text-3xl text-center mb-4">Kasse</h1>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col max-w-md space-y-4 mx-auto"
        >
          <input
            ref={firstNameRef}
            className="px-2 py-1 border-1 rounded-lg border-blue-500 hover:border-orange-400 text-slate-900"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="Vorname"
          />
          <input
            ref={lastNameRef}
            className="px-2 py-1 border-1 rounded-lg border-blue-500 hover:border-orange-400 text-slate-900"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Nachname"
          />
          <input
            ref={streetRef}
            className="px-2 py-1 border-1 rounded-lg border-blue-500 hover:border-orange-400 text-slate-900"
            value={street}
            onChange={(e) => setStreet(e.target.value)}
            placeholder="Straße und Hausnummer"
          />
          <input
            ref={zipRef}
            className="px-2 py-1 border-1 rounded-lg border-blue-500 hover:border-orange-400 text-slate-900"
            value={zip}
            onChange={(e) => setZip(e.target.value)}
            placeholder="PLZ"
          />
          <input
            ref={cityRef}
            className="px-2 py-1 border-1 rounded-lg border-blue-500 hover:border-orange-400 text-slate-900"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Stadt"
          />
          <input
            ref={emailRef}
            className="px-2 py-1 border-1 rounded-lg border-blue-500 hover:border-orange-400 text-slate-900"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
          />
          {/* ... */}
          <button
            className="bg-blue-500 text-orange-400 hover:bg-orange-400 hover:text-blue-500 py-2 rounded-lg"
            type="submit"
          >
            Bestellung prüfen
          </button>
        </form>
      </div>
  );
}
