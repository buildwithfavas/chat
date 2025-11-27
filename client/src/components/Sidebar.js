import React, { useState } from "react";
import { Tab, Nav, Button, Modal } from "react-bootstrap";
import { ChatLeftText, People, Plus } from "react-bootstrap-icons";
import Conversations from "./Conversations";
import Contacts from "./Contacts";
import NewContactModal from "./NewContactModal";
import NewConversationModal from "./NewConversationModal";

const CONVERSATIONS_KEY = "conversations";
const CONTACTS_KEY = "contacts";

export default function Sidebar({ id }) {
  const [activeKey, setActiveKey] = useState(CONVERSATIONS_KEY);
  const [modalOpen, setModalOpen] = useState(false);
  const conversationsOpen = activeKey === CONVERSATIONS_KEY;

  function closeModal() {
    setModalOpen(false);
  }

  return (
    <div
      style={{ width: "250px" }}
      className="d-flex flex-column sidebar-container"
    >
      <Tab.Container activeKey={activeKey} onSelect={setActiveKey}>
        <Nav
          variant="pills"
          className="justify-content-center p-2 mb-2 bg-light rounded mx-2"
        >
          <Nav.Item className="flex-grow-1 text-center">
            <Nav.Link
              eventKey={CONVERSATIONS_KEY}
              className="d-flex align-items-center justify-content-center py-2"
            >
              <ChatLeftText className="mr-2" /> Conversations
            </Nav.Link>
          </Nav.Item>
          <Nav.Item className="flex-grow-1 text-center">
            <Nav.Link
              eventKey={CONTACTS_KEY}
              className="d-flex align-items-center justify-content-center py-2"
            >
              <People className="mr-2" /> Contacts
            </Nav.Link>
          </Nav.Item>
        </Nav>
        <div className="px-2 mb-2">
          <Button
            onClick={() => setModalOpen(true)}
            className="w-100 d-flex align-items-center justify-content-center"
          >
            <Plus className="mr-2" size={20} />
            New {conversationsOpen ? "Conversation" : "Contact"}
          </Button>
        </div>
        <Tab.Content className="border-right overflow-auto flex-grow-1 bg-white">
          <Tab.Pane eventKey={CONVERSATIONS_KEY}>
            <Conversations />
          </Tab.Pane>
          <Tab.Pane eventKey={CONTACTS_KEY}>
            <Contacts />
          </Tab.Pane>
        </Tab.Content>
        <div className="p-3 border-top border-right small bg-light d-flex justify-content-between align-items-center">
          <div className="d-flex flex-column">
            <span className="text-muted mb-1">Your Username:</span>
            <span className="font-weight-bold text-break h5 mb-0">{id}</span>
          </div>
          <Button
            variant="outline-secondary"
            size="sm"
            onClick={() => {
              localStorage.clear();
              window.location.reload();
            }}
            title="Logout and Clear Data"
          >
            Logout
          </Button>
        </div>
      </Tab.Container>

      <Modal show={modalOpen} onHide={closeModal} centered>
        {conversationsOpen ? (
          <NewConversationModal closeModal={closeModal} />
        ) : (
          <NewContactModal closeModal={closeModal} />
        )}
      </Modal>
    </div>
  );
}
