import ContactItem from "./ContactItem.jsx";
import "./css/ContactList.css";


function ContactList({ contacts }) {
  return (
    <div className="contact-list">
      <h2>Contact List</h2>

      {contacts.length === 0 && <p>No contacts yet</p>}

      {contacts.map((contact) => (
        <ContactItem
          key={contact.id}
          contact={contact}
        />
      ))}
    </div>
  );
}

export default ContactList;
