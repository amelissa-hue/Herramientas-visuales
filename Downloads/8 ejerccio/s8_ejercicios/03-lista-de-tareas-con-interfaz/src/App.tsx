import { useState } from "react";

// 1. Interfaz
interface Tarea {
  id: number;
  texto: string;
  completed: boolean;
}

export default function ListaTareas() {
  // 2. Estado
  const [tareas, setTareas] = useState<Tarea[]>([]);
  const [input, setInput] = useState<string>("");

  // 3. Funciones
  const addTask = () => {
    if (input.trim() === "") return;

    const nuevaTarea: Tarea = {
      id: Date.now(),
      texto: input,
      completed: false,
    };

    setTareas([...tareas, nuevaTarea]);
    setInput("");
  };

  const removeTask = (id: number) => {
    setTareas(tareas.filter((t) => t.id !== id));
  };

  const resetList = () => {
    setTareas([]);
  };

  const toggleTask = (id: number) => {
    setTareas(
      tareas.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  return (
    <div style={{ maxWidth: "500px", margin: "0 auto", padding: "20px" }}>
      <h2 style={{ textAlign: "center", color: "#333" }}>📋 Lista de Tareas</h2>

      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escribe una tarea"
          style={{
            flex: 1,
            padding: "10px",
            border: "1px solid #ddd",
            borderRadius: "5px",
            fontSize: "16px",
          }}
          onKeyPress={(e) => e.key === "Enter" && addTask()}
        />
        <button
          onClick={addTask}
          style={{
            padding: "10px 20px",
            backgroundColor: "#4CAF50",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Agregar
        </button>
        <button
          onClick={resetList}
          style={{
            padding: "10px 20px",
            backgroundColor: "#f44336",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Resetear
        </button>
      </div>

      {/* Lista */}
      {tareas.length === 0 ? (
        <p style={{ textAlign: "center", color: "#999" }}>
          No hay tareas. ¡Agrega una!
        </p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {tareas.map((t) => (
            <li
              key={t.id}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "10px",
                marginBottom: "8px",
                backgroundColor: "#f9f9f9",
                borderRadius: "5px",
                cursor: "pointer",
                transition: "background-color 0.2s",
              }}
              onClick={() => toggleTask(t.id)}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#f0f0f0";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#f9f9f9";
              }}
            >
              <span
                style={{
                  textDecoration: t.completed ? "line-through" : "none",
                  color: t.completed ? "#999" : "#333",
                  flex: 1,
                }}
              >
                {t.texto}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeTask(t.id);
                }}
                style={{
                  padding: "5px 10px",
                  backgroundColor: "#ff4444",
                  color: "white",
                  border: "none",
                  borderRadius: "3px",
                  cursor: "pointer",
                  marginLeft: "10px",
                }}
              >
                ❌
              </button>
            </li>
          ))}
        </ul>
      )}
      
      {/* Contador de tareas */}
      <div style={{ marginTop: "20px", textAlign: "center", color: "#666" }}>
        <small>
          {tareas.filter((t) => !t.completed).length} pendiente(s) |{" "}
          {tareas.length} total(es)
        </small>
      </div>
    </div>
  );
}