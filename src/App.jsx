import { useState, useEffect } from 'react';

const HEADERS = {
  'X-Parse-Application-Id': import.meta.env.VITE_APP_ID,
  'X-Parse-REST-API-Key': import.meta.env.VITE_REST_KEY,
  'Content-Type': 'application/json'
};
const URL = 'https://parseapi.back4app.com/parse/classes/Tarefa';

function App() {
  const [tarefas, setTarefas] = useState([]);
  const [titulo, setTitulo] = useState('');

  useEffect(() => {
    fetch(URL, { headers: HEADERS })
      .then(r => r.json())
      .then(dados => setTarefas(dados.results || []));
  }, []);

  function adicionar() {
    if (!titulo.trim()) return;
    fetch(URL, {
      method: 'POST',
      headers: HEADERS,
      body: JSON.stringify({ titulo })
    })
      .then(r => r.json())
      .then(dados => {
        setTarefas([...tarefas, { titulo, objectId: dados.objectId }]);
        setTitulo('');
      });
  }

  function excluir(id) {
    fetch(`${URL}/${id}`, { method: 'DELETE', headers: HEADERS })
      .then(() => setTarefas(tarefas.filter(t => t.objectId !== id)));
  }

  return (
    <div>
      <h1>Minha lista de tarefas</h1>
      <input value={titulo} onChange={e => setTitulo(e.target.value)} />
      <button onClick={adicionar}>Adicionar</button>
      <ul>
        {tarefas.map(t => (
          <li key={t.objectId}>
            {t.titulo}
            <button onClick={() => excluir(t.objectId)}>Excluir</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;