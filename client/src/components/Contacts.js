import React from "react";
import { ListGroup, Button } from "react-bootstrap";
import { Trash } from "react-bootstrap-icons";
import { useContacts } from "../contexts/ContactsProvider";

export default function Contacts() {
  const { contacts, removeContact } = useContacts();

  return (
    <ListGroup variant="flush">
      {contacts.map((contact) => (
        <ListGroup.Item
          key={contact.id}
          className="d-flex justify-content-between align-items-center"
        >
          {contact.name}
          <Button
            variant="outline-danger"
            size="sm"
            onClick={() => removeContact(contact.id)}
            className="border-0"
          >
            <Trash />
          </Button>
        </ListGroup.Item>
      ))}
    </ListGroup>
  );
}
