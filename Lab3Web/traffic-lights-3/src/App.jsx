import { useState } from "react";
import TrafficLights from "./TrafficLight";

function App() {
  const [counts, setCounts] = useState({
    red: 0,
    yellow: 0,
    green: 0
  });

  const handleLightClick = (color) => {
    setCounts((prev) => ({
      ...prev,
      [color]: prev[color] + 1
    }));
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Вертикальний світлофор</h2>
      <TrafficLights
        direction="vertical"
        onLightClick={handleLightClick}
      />

      <h2>Горизонтальний світлофор</h2>
      <TrafficLights
        direction="horizontal"
        onLightClick={handleLightClick}
      />

      <h2>Статистика кліків:</h2>
      <p>🔴 Red: {counts.red}</p>
      <p>🟡 Yellow: {counts.yellow}</p>
      <p>🟢 Green: {counts.green}</p>
    </div>
  );
}

export default App;