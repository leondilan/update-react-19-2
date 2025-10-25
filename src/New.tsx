import { useState, useEffect, useEffectEvent } from "react";

export default function CounterWithEffectEvent() {
    const [count, setCount] = useState(0);
    const [isRunning, setIsRunning] = useState(false);

    // 🔹 Fonction stable qui a toujours accès à la valeur à jour
    const increment = useEffectEvent(() => {
        setCount(prev => prev + 1);
    });

    useEffect(() => {
        if (!isRunning) return;

        const interval = setInterval(() => {
            increment(); // ✅ Fonction toujours à jour
        }, 1000);

        return () => clearInterval(interval);
    }, [isRunning]);

    return (
        <div style={{ textAlign: "center", marginTop: "40px" }}>
            <h2>✅ Avec useEffectEvent</h2>
            <h3>Count : {count}</h3>
            <button onClick={() => setIsRunning(!isRunning)}>
                {isRunning ? "Pause" : "Démarrer"}
            </button>
            <button onClick={() => setCount(0)} style={{ marginLeft: "10px" }}>
                Reset
            </button>
        </div>
    );
}
