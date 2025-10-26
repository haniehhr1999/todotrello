"use client";
import { useState } from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import { Card, Button, Modal, Form } from "react-bootstrap";
import { Task } from "@/types/task";
import { QuestionAlert } from "../class/AlertManage";

interface TaskCardProps {
  task: Task;
  index: number;
  columnId: string;
  onUpdateTask: (
    columnId: string,
    taskId: string,
    updatedTask: Partial<Task>
  ) => void;
  onDeleteTask: (columnId: string, taskId: string) => void;
}

export default function TaskCard({
  task,
  index,
  columnId,
  onUpdateTask,
  onDeleteTask,
}: TaskCardProps) {
  const [showCommentModal, setShowCommentModal] = useState(false);
  const [comment, setComment] = useState(task.comments);
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description);

  const handleDoubleClick = () => {
    setShowCommentModal(true);
    setComment(task.comments);
  };

  const handleSaveComment = () => {
    onUpdateTask(columnId, task.id, { comments: comment });
    setShowCommentModal(false);
  };

  const handleSaveEdit = () => {
    onUpdateTask(columnId, task.id, {
      title: editTitle,
      description: editDescription,
    });
    setIsEditing(false);
  };

  const handleDelete = async () => {
    const isConfirmed = await QuestionAlert(
      "",
      "Are you sure you want to delete this task?",
      "OK",
      "Cancel"
    );

    if (isConfirmed) {
      onDeleteTask(columnId, task.id);
    }
  };
  // const onDragEnd = () => {
  //   console.log({ result });
  // };

  return (
    <>
      {/* <DragDropContext onDragEnd={onDragEnd}> */}
      <Draggable draggableId={task.id} index={index}>
        {(provided, snapshot) => (
          <Card
            ref={provided.innerRef}
            {...provided.draggableProps}
            {...provided.dragHandleProps}
            className={`mb-3 glass-task ${
              snapshot.isDragging ? "shadow-lg" : ""
            }`}
            style={{
              ...provided.draggableProps.style,
              ...(snapshot.isDragging && {
                background: "rgba(255,255,255,0.1)",
                position: "relative",
                zIndex: 9999,
              }),
            }}
          >
            {isEditing ? (
              <Card.Body>
                <Form.Control
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="mb-2"
                />
                <Form.Control
                  as="textarea"
                  rows={2}
                  value={editDescription}
                  onChange={(e) => setEditDescription(e.target.value)}
                  className="mb-2"
                />
                <div className="d-flex gap-2">
                  <Button
                    variant="success"
                    size="sm"
                    onClick={handleSaveEdit}
                    className="glass-button glass-text-white"
                  >
                    Save
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setIsEditing(false)}
                    className="glass-button glass-text-white"
                  >
                    Cancel
                  </Button>
                </div>
              </Card.Body>
            ) : (
              <Card.Body>
                <div
                  {...provided.dragHandleProps}
                  onDoubleClick={handleDoubleClick}
                >
                  <Card.Title
                    className="h6 glass-text-white"
                    style={{ cursor: "grab" }}
                  >
                    {task.title}
                  </Card.Title>
                  <Card.Text
                    className="small mb-2 glass-text-white"
                    style={{ opacity: 0.9 }}
                  >
                    {task.description}
                  </Card.Text>
                </div>
                <div className="d-flex gap-2">
                  <Button
                    variant="outline-warning"
                    size="sm"
                    onClick={() => setIsEditing(true)}
                    className="glass-button glass-text-white"
                  >
                    Edit
                  </Button>
                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={handleDelete}
                    className="glass-button glass-text-white"
                  >
                    Delete
                  </Button>
                </div>
              </Card.Body>
            )}
          </Card>
        )}
      </Draggable>
      {/* </DragDropContext> */}

      <Modal
        show={showCommentModal}
        onHide={() => setShowCommentModal(false)}
        className="glass-modal"
      >
        <Modal.Header closeButton className="glass-header glass-text-white">
          <Modal.Title className="glass-text-white">
            Comments - {task.title}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="glass-body">
          <Form>
            <Form.Group className="mb-3">
              <Form.Label className="glass-text-white">
                Add or Edit Comment
              </Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Write your comment here..."
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer className="glass-footer">
          <Button
            variant="secondary"
            className="glass-button glass-text-white"
            onClick={() => setShowCommentModal(false)}
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            className="glass-button glass-text-white"
            onClick={handleSaveComment}
          >
            Save Comment
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
