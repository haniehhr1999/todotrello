"use client";
import { useState, useEffect } from "react";
import { DragDropContext, DropResult } from "react-beautiful-dnd";
import { Col, Row, Button, Modal, Form } from "react-bootstrap";
import Column from "./Column";
import { ColumnType, Column as ColumnData, Task } from "@/types/task";
import { QuestionAlert } from "@/class/AlertManage";

const INITIAL_COLUMNS: ColumnData[] = [
  { id: "todo", title: "To Do", tasks: [] },
  { id: "doing", title: "Doing", tasks: [] },
  { id: "done", title: "Done", tasks: [] },
];

const STORAGE_KEY = "todo-list-columns";

function loadColumns(): ColumnData[] {
  if (typeof window === "undefined") return INITIAL_COLUMNS;
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      return parsed.map((col: any) => ({
        ...col,
        tasks: col.tasks.map((task: any) => ({
          ...task,
          createdAt: new Date(task.createdAt),
        })),
      }));
    } catch (e) {
      return INITIAL_COLUMNS;
    }
  }
  return INITIAL_COLUMNS;
}

function saveColumns(columns: ColumnData[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(columns));
}

export default function Board() {
  const [columns, setColumns] = useState<ColumnData[]>([]);
  const [showAddColumnModal, setShowAddColumnModal] = useState(false);
  const [newColumnTitle, setNewColumnTitle] = useState("");
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const loadedColumns = loadColumns();
    setColumns(loadedColumns);
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (isInitialized && columns.length > 0) {
      saveColumns(columns);
    }
  }, [columns, isInitialized]);

  const handleDragEnd = (result: DropResult) => {
    const { destination, source } = result;

    if (!destination) return;

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    const sourceColumn = columns.find((col) => col.id === source.droppableId);
    const destinationColumn = columns.find(
      (col) => col.id === destination.droppableId
    );

    if (!sourceColumn || !destinationColumn) return;

    const newSourceTasks = Array.from(sourceColumn.tasks);
    const [movedTask] = newSourceTasks.splice(source.index, 1);

    if (source.droppableId === destination.droppableId) {
      newSourceTasks.splice(destination.index, 0, movedTask);

      setColumns((prev) =>
        prev.map((col) =>
          col.id === source.droppableId
            ? { ...col, tasks: newSourceTasks }
            : col
        )
      );
    } else {
      const newDestinationTasks = Array.from(destinationColumn.tasks);
      newDestinationTasks.splice(destination.index, 0, movedTask);

      setColumns((prev) =>
        prev.map((col) => {
          if (col.id === source.droppableId) {
            return { ...col, tasks: newSourceTasks };
          }
          if (col.id === destination.droppableId) {
            return { ...col, tasks: newDestinationTasks };
          }
          return col;
        })
      );
    }
  };

  const addTask = (columnId: string, title: string, description: string) => {
    const newTask: Task = {
      id: `task-${Date.now()}`,
      title,
      description,
      comments: "",
      createdAt: new Date(),
    };

    setColumns((prev) =>
      prev.map((col) =>
        col.id === columnId ? { ...col, tasks: [...col.tasks, newTask] } : col
      )
    );
  };

  const updateTask = (
    columnId: string,
    taskId: string,
    updatedTask: Partial<Task>
  ) => {
    setColumns((prev) =>
      prev.map((col) =>
        col.id === columnId
          ? {
              ...col,
              tasks: col.tasks.map((task) =>
                task.id === taskId ? { ...task, ...updatedTask } : task
              ),
            }
          : col
      )
    );
  };

  const deleteTask = (columnId: string, taskId: string) => {
    setColumns((prev) =>
      prev.map((col) =>
        col.id === columnId
          ? { ...col, tasks: col.tasks.filter((task) => task.id !== taskId) }
          : col
      )
    );
  };

  const addColumn = () => {
    if (newColumnTitle.trim()) {
      const newColumn: ColumnData = {
        id: `column-${Date.now()}`,
        title: newColumnTitle.trim(),
        tasks: [],
      };
      setColumns((prev) => [...prev, newColumn]);
      setNewColumnTitle("");
      setShowAddColumnModal(false);
    }
  };

  const deleteColumn = async (columnId: string) => {
    const isConfirmed = await QuestionAlert(
      "Delete Column",
      "Are you sure you want to delete this column? This will delete all tasks in it.",
      "Yes, delete it",
      "Cancel"
    );

    if (isConfirmed) {
      setColumns((prev) => prev.filter((col) => col.id !== columnId));
    }
  };

  const updateColumnTitle = (columnId: string, newTitle: string) => {
    setColumns((prev) =>
      prev.map((col) =>
        col.id === columnId ? { ...col, title: newTitle } : col
      )
    );
  };

  if (!isInitialized) {
    return (
      <div className="text-center py-5">
        <p className="glass-placeholder">Loading...</p>
      </div>
    );
  }

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="mb-0 glass-title">Todo Board</h2>
        <Button
          variant="success"
          className="glass-button glass-text-white"
          onClick={() => setShowAddColumnModal(true)}
        >
          + Add Column
        </Button>
      </div>

      <DragDropContext onDragEnd={handleDragEnd}>
        <Row>
          {columns.map((column) => (
            <Col key={column.id} md={3} className="mb-3">
              <Column
                column={column}
                onAddTask={addTask}
                onUpdateTask={updateTask}
                onDeleteTask={deleteTask}
                onDeleteColumn={deleteColumn}
                onUpdateColumnTitle={updateColumnTitle}
              />
            </Col>
          ))}
          {columns.length === 0 && (
            <Col md={12} className="text-center py-5">
              <p className="glass-placeholder">
                No columns yet. Create your first column!
              </p>
            </Col>
          )}
        </Row>
      </DragDropContext>

      <Modal
        show={showAddColumnModal}
        onHide={() => setShowAddColumnModal(false)}
        className="glass-modal bg-dark"
      >
        <Modal.Header closeButton className="glass-header glass-text-white">
          <Modal.Title className="">Add New Column</Modal.Title>
        </Modal.Header>
        <Modal.Body className="glass-body">
          <Form>
            <Form.Group>
              <Form.Label className="glass-text-white">Column Title</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter column title..."
                value={newColumnTitle}
                onChange={(e) => setNewColumnTitle(e.target.value)}
                autoFocus
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer className="glass-footer">
          <Button
            variant="secondary"
            className="glass-button glass-text-white"
            onClick={() => setShowAddColumnModal(false)}
          >
            Cancel
          </Button>
          <Button
            variant="success"
            className="glass-button glass-text-white"
            onClick={addColumn}
          >
            Add Column
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
