import React, { useState } from 'react';

function App() {
  const [selectedSquare, setSelectedSquare] = useState<number | null>(null);

  const handleSquareClick = (squareId: number) => {
    setSelectedSquare(selectedSquare === squareId ? null : squareId);
  };

  const getSquareStyle = (squareId: number, baseColor: string) => {
    const isSelected = selectedSquare === squareId;
    return `${baseColor} ${isSelected ? 'ring-4 ring-yellow-400 scale-105' : ''} 
            transition-all duration-200 cursor-pointer hover:scale-102 active:scale-95`;
  };

  return (
    <div className="min-h-screen bg-white p-4">
      {/* Barra superior vermelha */}
      <div className="w-full h-16 bg-gradient-to-r from-red-600 to-red-500 mb-4 rounded-sm"></div>
      
      {/* Container principal */}
      <div className="flex gap-4 mb-4">
        {/* Quadrado vermelho grande (esquerda) */}
        <div
          onClick={() => handleSquareClick(0)}
          className={getSquareStyle(0, 'w-80 h-80 bg-red-600 rounded-sm flex items-center justify-center text-white font-bold text-2xl')}
        >
        </div>
        
        {/* Grid de 4 quadrados numerados (direita) */}
        <div className="grid grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((number) => (
            <div
              key={number}
              onClick={() => handleSquareClick(number)}
              className={getSquareStyle(
                number, 
                'w-36 h-36 bg-red-400 rounded-sm flex items-center justify-center text-white font-bold text-4xl'
              )}
            >
              {number}
            </div>
          ))}
        </div>
      </div>
      
      {/* Barra inferior vermelha escura */}
      <div className="w-full h-12 bg-red-900 rounded-sm"></div>
      
    </div>
  );
}

export default App;