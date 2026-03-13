import { useState, useEffect } from 'react';
import { generateClient } from 'aws-amplify/data';

const client = generateClient({ authMode: 'apiKey' });

function App() {
  const [todos, setTodos] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    fetchTodos();
  }, []);

  async function fetchTodos() {
    const result = await client.models.Todo.list();
    setTodos(result.data);
  }

  async function addTodo() {
    if (!name) return;
    await client.models.Todo.create({ name, description, completed: false });
    setName('');
    setDescription('');
    fetchTodos();
  }

  async function toggleTodo(id, completed) {
    await client.models.Todo.update({ id, completed: !completed });
    fetchTodos();
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '600px', margin: '0 auto' }}>
      <h1>My Todo App</h1>
      <input placeholder="Task name" value={name} onChange={e => setName(e.target.value)} />
      <input placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
      <button onClick={addTodo}>Add Todo</button>
      <ul>
        {todos.map(todo => (
          <li key={todo.id} onClick={() => toggleTodo(todo.id, todo.completed)}
            style={{ textDecoration: todo.completed ? 'line-through' : 'none', cursor: 'pointer' }}>
            {todo.name} — {todo.description}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
