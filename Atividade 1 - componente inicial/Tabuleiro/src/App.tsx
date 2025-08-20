import React, { useState } from 'react';

function App() {
  const [squares, setSquares] = useState(Array(16).fill(false));

  const toggleSquare = (index: number) => {
    const newSquares = [...squares];
    newSquares[index] = !newSquares[index];
    setSquares(newSquares);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="text-center">
        <div className="grid grid-cols-4 gap-2 mb-4">
          {squares.map((isActive, index) => (
            <button
              key={index}
              onClick={() => toggleSquare(index)}
              className={`w-16 h-16 rounded ${
                isActive ? 'bg-blue-600' : 'bg-gray-300'
              } hover:scale-105 transition-all`}
            />
          ))}
        </div>
        
        <button
          onClick={() => setSquares(Array(16).fill(false))}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Limpar
        </button>
      </div>
    </div>
  );
}

export default App;