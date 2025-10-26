"use client";
import { Container } from "react-bootstrap";
import Board from "@/components/Board";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    require("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return (
    <Container fluid className="p-4">
      <Board />
    </Container>
  );
}
