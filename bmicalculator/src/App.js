import React, { useMemo, useState } from "react";
import './App.css';

const App = () => {
  const [height, setHeight] = useState(180);
  const [weight, setWeight] = useState(70);
  const onHeightChange=(event)=>{
    setHeight(event.target.value);

  }
  const onWeightChange=(event)=>{
    setWeight(event.target.value)

  }
  const output=useMemo(()=>{
    const calculateHeightInMeters=height/100;
    const bmi= (weight/(calculateHeightInMeters*calculateHeightInMeters)).toFixed(1);
    return bmi;;


  },[height,weight]);
  return (
    <main>
      <h1>BMI Calculator</h1>

      <div className="input-section">
        <div className="slider-box">
        <p className="slider-output">Weigth:{weight} kg</p>
        <input
          className="input-slider"
          type="range"
          step="1"
          min="40"
          max="200"
          onChange={onWeightChange}
        />
        </div>

        <div className="slider-box">
        <p className="slider-output">Height:{height} cm</p>
        <input
          className="input-slider"
          type="range"
          step="1"
          min="100"
          max="220"
          onChange={onHeightChange}
        />
        </div>
      </div>

      <div className="output-section">
        <p>Your BMI is:</p>
        <p className="output">{output}</p>
      </div>
    </main>
  );
};

export default App;
