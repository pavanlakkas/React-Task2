import React from 'react';

export default function Movie({ movie }) {
  return (
    <div>
      <h3>7. Movie Components with Nested Props...</h3>
      {movie.map((m, index) => (
        <div key={index}>
          <p>Title: {m.title}</p>
          <p>Director: {m.director.name}</p>
          <p>Age: {m.director.age}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}
