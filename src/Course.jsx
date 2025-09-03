import React from "react";

export default function Course({ courseName, modules }) {
  return (
    <div>
      <h3>9. Course Component with Array Props...</h3>
      <p>Course Name: {courseName}</p>
      <h4>Modules:</h4>
      <ul>
        {modules.map((module) => (
          <li >{module}</li>
        ))}
      </ul>
      <hr />
//=============================================================================      
    </div>
  );
}
