import React from 'react';
import logo from './logo.svg';
import { useState } from 'react';
import './App.css';

function App() {
  
  const [ plantHealth, setPlantHealth] = useState(0);
  const [backgroundColor, changeBackgroundColor] = useState('#282c34');

  const handleWaterPlant = () => {
    setPlantHealth(plantHealth +1);
    const colors = ['#32a852', '#61dafb', '#ff6b6b', '#ffd93d', '#a29bfe'];
    changeBackgroundColor(colors[Math.floor(Math.random() * colors.length)]);
  }
  const handleDryPlant = () => {
    if (plantHealth > 0) {
      setPlantHealth(plantHealth -1);

      if (plantHealth -1 === 0) {
        changeBackgroundColor('#000000');
        alert("your plant died")
      }
      else {
      const colors = ['#32a852', '#61dafb', '#ff6b6b', '#ffd93d', '#a29bfe'];
      changeBackgroundColor(colors[Math.floor(Math.random() * colors.length)]);
    }
    }
  }

  const getPlantStatus = () => {
    if (plantHealth === 0) return "Dead 💀 ";
    if (plantHealth <= 5) return "Wilting 🥀";
    if (plantHealth <= 10) return "Thriving!  🌱";
    if (plantHealth >= 11) return "Unstoppable 🌿";
  }

  return (
    <div className="App">
      <header className="App-header" style={{ backgroundColor: backgroundColor}}>
        <a>
          Plant Health: {plantHealth} {getPlantStatus()}
          <button onClick={handleDryPlant} disabled={plantHealth===0}>
            Dry Plant</button>
          <button onClick={handleWaterPlant}>
            Water Plant</button>     
        </a>
      </header>
    </div>
  );
}

export default App;
