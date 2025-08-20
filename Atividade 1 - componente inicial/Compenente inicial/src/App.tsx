import React from 'react';

// Componente Produto
interface ProdutoProps {
  nome: string;
  preco: number;
}

function Produto({ nome, preco }: ProdutoProps) {
  return <p>{nome} - R$ {preco.toFixed(2)}</p>;
}

// Componente CartaoPessoa
interface CartaoPessoaProps {
  nome: string;
  idade: number;
  profissao: string;
}

function CartaoPessoa({ nome, idade, profissao }: CartaoPessoaProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 max-w-sm">
      <h2 className="text-xl font-bold text-gray-800 mb-2">{nome}</h2>
      <p className="text-gray-600 mb-1">Idade: {idade}</p>
      <p className="text-gray-600">Profissão: {profissao}</p>
    </div>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Seção de Produtos */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-gray-700">Produtos:</h2>
          <div className="space-y-2 text-lg">
            <Produto nome="Arroz" preco={10.00} />
            <Produto nome="Feijão" preco={8.50} />
            <Produto nome="Açúcar" preco={4.99} />
            <Produto nome="Óleo" preco={6.75} />
          </div>
        </div>

        {/* Seção de Pessoas */}
        <div>
          <h2 className="text-2xl font-semibold mb-4 text-gray-700">Pessoas:</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <CartaoPessoa nome="Maria" idade={25} profissao="Designer" />
            <CartaoPessoa nome="João" idade={32} profissao="Desenvolvedor" />
            <CartaoPessoa nome="Ana" idade={28} profissao="Professora" />
            <CartaoPessoa nome="Carlos" idade={35} profissao="Engenheiro" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;