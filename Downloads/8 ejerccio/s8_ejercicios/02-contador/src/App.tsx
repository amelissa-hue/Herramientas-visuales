import { useState } from "react";

export default function Contador() {
    const [contador, setContador] = useState<number>(0);

    const sumar = () => setContador(contador + 1);
    const restar = () => setContador(contador - 1);
    const resetear = () => setContador(0);

    return (
        <div style={{ textAlign: "center", padding: "20px" }}>
            <h2 style={{ fontSize: "40px" }}>Contador: {contador}</h2>
            
            <div>
                <button onClick={sumar} style={{ margin: "5px", padding: "10px 20px" }}>
                    Sumar
                </button>
                <button onClick={restar} style={{ margin: "5px", padding: "10px 20px" }}>
                    Restar
                </button>
                <button onClick={resetear} style={{ margin: "5px", padding: "10px 20px" }}>
                    Resetear
                </button>
            </div>
        </div>
    );
}