import { useEffect, useState } from "react";

import ContactForm from "./ContactForm.jsx";
import ContactList from "./ContactList.jsx";

function App() {

  
  const [contacts, setContacts] = useState([]);


  const addContact = (newContact) => {
    setContacts([...contacts, newContact]);
  };

  
  useEffect(() => {
    console.log(" App mounted (first render)");
  }, []);

  
  useEffect(() => {
    console.log(" Contacts updated:", contacts);
  }, [contacts]);

  
  useEffect(() => {
    return () => {
      console.log(" App unmounted");
    };
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      
      <h1> Contact Manager App</h1>

      {/* FORM CHILD */}
      <ContactForm addContact={addContact} />

      {/* LIST CHILD */}
      <ContactList contacts={contacts} />

    </div>
  );
}

export default App;
