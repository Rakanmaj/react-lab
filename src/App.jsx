import { useEffect, useState } from "react";
import ContactForm from "./ContactForm.jsx";

function App() {

  const [contacts, setContacts] = useState([]);

  const addContact = (newContact) => {
    setContacts([...contacts, newContact]);
  };

 
  useEffect(() => {
    console.log("App mounted");
  }, []);

 
  useEffect(() => {
    console.log("Contacts updated:", contacts);
  }, [contacts]);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Contact Manager</h1>

      <ContactForm addContact={addContact} />

      {/* temporary preview */}
      <pre>{JSON.stringify(contacts, null, 2)}</pre>
    </div>
  );
}

export default App;
