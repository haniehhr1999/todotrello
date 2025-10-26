"use client";
import { useState } from "react";
import { Form, Button } from "react-bootstrap";

interface AddTaskFormProps {
  onSubmit: (title: string, description: string) => void;
  onCancel: () => void;
}

export default function AddTaskForm({ onSubmit, onCancel }: AddTaskFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onSubmit(title, description);
      setTitle("");
      setDescription("");
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-2">
        <Form.Control
          type="text"
          placeholder="Task title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          autoFocus
        />
      </Form.Group>
      <Form.Group className="mb-2">
        <Form.Control
          as="textarea"
          rows={2}
          placeholder="Task description..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </Form.Group>
      <div className="d-flex gap-2">
        <Button
          variant="primary"
          type="submit"
          size="sm"
          className="glass-button glass-text-white"
        >
          Add
        </Button>
        <Button
          variant="secondary"
          onClick={onCancel}
          size="sm"
          className="glass-button glass-text-white"
        >
          Cancel
        </Button>
      </div>
    </Form>
  );
}
