import React, { useRef } from "react";
import { Container, Form, Button, Card } from "react-bootstrap";

export default function Login({ onIdSubmit }) {
  const idRef = useRef();

  function handleSubmit(e) {
    e.preventDefault();

    onIdSubmit(idRef.current.value);
  }

  return (
    <Container
      className="align-items-center d-flex justify-content-center"
      style={{ height: "100vh", backgroundColor: "#f0f2f5" }}
    >
      <Card
        className="p-4 shadow-sm"
        style={{ maxWidth: "400px", width: "100%" }}
      >
        <Card.Body>
          <h2 className="text-center mb-4">Welcome</h2>
          <Form onSubmit={handleSubmit}>
            <Form.Group>
              <Form.Label>Enter Your Username</Form.Label>
              <Form.Control
                type="text"
                ref={idRef}
                required
                placeholder="e.g. alice"
              />
            </Form.Group>
            <Button type="submit" className="btn-primary w-100 mb-2">
              Login
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
}
