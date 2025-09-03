import React from "react";

export default function Weather({ city, temperatureC, condition }) {
  
  const temperatureF = (temperatureC * 9/5) + 32;

  return (
    <div>
      <h3>10. Weather Report Component</h3>
      <p>City: {city}</p>
      <p>Temperature in celcious: {temperatureC}°C </p>
      <p>Condition: {condition}</p>
      <p> Temperature in ferenhite:{temperatureF.toFixed(1)}°F</p>
      <hr />
    </div>
  );
}
