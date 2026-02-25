"use client";
import { useState } from "react";
import { Droppable } from "react-beautiful-dnd";
import { Card, Button, Modal, Form } from "react-bootstrap";
import TaskCard from "./TaskCard";
import AddTaskForm from "./AddTaskForm";
import { Column as ColumnData, Task } from "@/types/task";

interface ColumnProps {
  column: ColumnData;
  onAddTask: (columnId: string, title: string, description: string) => void;
  onUpdateTask: (
    columnId: string,
    taskId: string,
    updatedTask: Partial<Task>
  ) => void;
  onDeleteTask: (columnId: string, taskId: string) => void;
  onDeleteColumn?: (columnId: string) => void;
  onUpdateColumnTitle?: (columnId: string, newTitle: string) => void;
}

export default function Column({
  column,
  onAddTask,
  onUpdateTask,
  onDeleteTask,
  onDeleteColumn,
  onUpdateColumnTitle,
}: ColumnProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [editTitle, setEditTitle] = useState(column.title);

  const handleAddTask = (title: string, description: string) => {
    onAddTask(column.id, title, description);
    setShowAddForm(false);
  };

  const handleSaveTitle = () => {
    if (editTitle.trim() && onUpdateColumnTitle) {
      onUpdateColumnTitle(column.id, editTitle.trim());
    }
    setIsEditingTitle(false);
  };

  const handleDeleteColumn = () => {
    if (onDeleteColumn) {
      onDeleteColumn(column.id);
    }
  };

  return (
    <Card className="h-100 glass-column card_box">
      <Card.Header className="glass-header glass-text-white">
        <div className="d-flex justify-content-between align-items-center">
          {isEditingTitle ? (
            <div className="d-flex gap-2 flex-grow-1">
              <Form.Control
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSaveTitle()}
                autoFocus
                size="sm"
              />
              <Button variant="light" size="sm" onClick={handleSaveTitle}>
                ✓
              </Button>
              <Button
                variant="light"
                size="sm"
                onClick={() => {
                  setIsEditingTitle(false);
                  setEditTitle(column.title);
                }}
              >
                ✕
              </Button>
            </div>
          ) : (
            <>
              <h5
                className="mb-0 flex-grow-1"
                onClick={() => {
                  if (onUpdateColumnTitle) {
                    setIsEditingTitle(true);
                    setEditTitle(column.title);
                  }
                }}
                style={{ cursor: onUpdateColumnTitle ? "pointer" : "default" }}
              >
                {column.title}
              </h5>
              {onDeleteColumn && (
                <Button
                  variant="danger"
                  size="sm"
                  onClick={handleDeleteColumn}
                  className="ms-2 glass-button glass-text-white"
                >
                  ×
                </Button>
              )}
            </>
          )}
        </div>
      </Card.Header>
      <Card.Body
        className="p-0 glass-body"
        style={{ minHeight: "400px", maxHeight: "70vh", overflowY: "auto" }}
      >
        <Droppable droppableId={column.id}>
          {(provided, snapshot) => (
            <div
              {...provided.droppableProps}
              ref={provided.innerRef}
              className={`p-3 ${snapshot.isDraggingOver ? "drag-over" : ""}`}
              style={{ minHeight: "400px" }}
            >
              {column.tasks.map((task, index) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  index={index}
                  columnId={column.id}
                  onUpdateTask={onUpdateTask}
                  onDeleteTask={onDeleteTask}
                />
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </Card.Body>
      <Card.Footer className="glass-footer">
        {!showAddForm ? (
          <Button
            // variant="outline-primary"
            className="w-100  glass-text-white add_task_btn"
            onClick={() => setShowAddForm(true)}
          >
            + Add Task
          </Button>
        ) : (
          <AddTaskForm
            onSubmit={handleAddTask}
            onCancel={() => setShowAddForm(false)}
          />
        )}
      </Card.Footer>
    </Card>
  );
}
