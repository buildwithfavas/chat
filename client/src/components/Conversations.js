import React from "react";
import { ListGroup, Button } from "react-bootstrap";
import { Trash } from "react-bootstrap-icons";
import { useConversations } from "../contexts/ConversationsProvider";

export default function Conversations() {
  const { conversations, selectConversationIndex, removeConversation } =
    useConversations();

  return (
    <ListGroup variant="flush">
      {conversations.map((conversation, index) => (
        <ListGroup.Item
          key={index}
          action
          onClick={() => selectConversationIndex(index)}
          active={conversation.selected}
          className="d-flex justify-content-between align-items-center"
        >
          <span className="text-truncate mr-2">
            {conversation.recipients.map((r) => r.name).join(", ")}
          </span>
          <Button
            variant="outline-danger"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              removeConversation(index);
            }}
            className="border-0"
          >
            <Trash />
          </Button>
        </ListGroup.Item>
      ))}
    </ListGroup>
  );
}
