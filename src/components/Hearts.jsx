import { useEffect, useState } from "react";

export default function Hearts() {
  const [hearts, setHearts] = useState([]);
  const [mouse, setMouse] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const interval = setInterval(() => {
      const size = Math.random() * 10 + 10;
      const left = Math.random() * window.innerWidth;
      setHearts((prev) => [...prev, { id: Date.now(), size, left }]);
      setHearts((prev) => prev.slice(-50)); // limit hearts
    }, 300);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const move = (e) => setMouse({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      {hearts.map((h) => (
        <div
          key={h.id}
          className="heart"
          style={{
            width: h.size + "px",
            height: h.size + "px",
            left: h.left + "px",
            top: "100vh",
            animation: `float 6s linear forwards`,
          }}
        />
      ))}
      <div
        className="heart"
        style={{
          width: "20px",
          height: "20px",
          left: mouse.x + "px",
          top: mouse.y + "px",
        }}
      />
    </>
  );
}