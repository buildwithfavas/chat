import React, { useRef } from "react";
import { Modal, Form, Button } from "react-bootstrap";
import { useContacts } from "../contexts/ContactsProvider";
import { useSocket } from "../contexts/SocketProvider";

export default function NewContactModal({ closeModal }) {
  const idRef = useRef();
  const { createContact } = useContacts();
  const { checkUserExists } = useSocket();

  async function handleSubmit(e) {
    e.preventDefault();

    const username = idRef.current.value;
    const exists = await checkUserExists(username);

    if (!exists) {
      alert(`The user "${username}" does not exist.`);
      return;
    }

    createContact(username);
    closeModal();
  }

  return (
    <>
      <Modal.Header closeButton>Create Contact</Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleSubmit}>
          <Form.Group>
            <Form.Label>Username</Form.Label>
            <Form.Control type="text" ref={idRef} required />
          </Form.Group>
          <Button type="submit" className="w-100">
            Create
          </Button>
        </Form>
      </Modal.Body>
    </>
  );
}
