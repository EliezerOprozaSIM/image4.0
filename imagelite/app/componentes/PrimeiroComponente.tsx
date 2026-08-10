'use client';

export function PrimeiroComponente(){

  function clique() { 
    console.log('Você clicou no botão!');
    alert('Droga do lucao!');
  }

  return(
    <div> 
      <h1>Primeiro Componente</h1>
      <button onClick={clique}>Clique aqui!</button>

    </div>
  );
} 