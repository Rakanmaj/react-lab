import { useState } from "react";
import "./css/ContactForm.css";

function ContactForm({ addContact }) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newContact = {
      id: Date.now(),
      name,
      email
    };

    addContact(newContact);

    setName("");
    setEmail("");
  };

  return (
    <div className="form-box">
      <h2>Add Contact</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button type="submit">
          Add Contact
        </button>
      </form>
    </div>
  );
}

export default ContactForm;
