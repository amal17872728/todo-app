import { useState, useEffect } from 'react';
import { generateClient } from 'aws-amplify/data';

const client = generateClient({ authMode: 'apiKey' });

const CATEGORIES = ['Work', 'Personal', 'Shopping', 'Health', 'Other'];

function App() {
  const [todos, setTodos] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [category, setCategory] = useState('Personal');
  const [filter, setFilter] = useState('All');

  useEffect(() => { fetchTodos(); }, []);

  async function fetchTodos() {
    const result = await client.models.Todo.list();
    setTodos(result.data.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate)));
  }

  async function addTodo() {
    if (!name) return;
    await client.models.Todo.create({ name, description, completed: false, dueDate, category });
    setName(''); setDescription(''); setDueDate(''); setCategory('Personal');
    fetchTodos();
  }

  async function toggleTodo(id, completed) {
    await client.models.Todo.update({ id, completed: !completed });
    fetchTodos();
  }

  async function deleteTodo(id) {
    await client.models.Todo.delete({ id });
    fetchTodos();
  }

  const filtered = filter === 'All' ? todos : filter === 'Completed' ? todos.filter(t => t.completed) : filter === 'Active' ? todos.filter(t => !t.completed) : todos.filter(t => t.category === filter);

  return (
    <div style={{ fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif', maxWidth: '680px', margin: '0 auto', padding: '2rem', background: '#fff', minHeight: '100vh' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: '700', color: '#111', marginBottom: '0.25rem' }}>My Todos</h1>
      <p style={{ color: '#888', marginBottom: '2rem' }}>{todos.filter(t => !t.completed).length} tasks remaining</p>

      <div style={{ background: '#f9f9f9', borderRadius: '12px', padding: '1.5rem', marginBottom: '2rem' }}>
        <input placeholder="Task name *" value={name} onChange={e => setName(e.target.value)}
          style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #e0e0e0', marginBottom: '0.75rem', fontSize: '0.95rem', boxSizing: 'border-box' }} />
        <input placeholder="Description" value={description} onChange={e => setDescription(e.target.value)}
          style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #e0e0e0', marginBottom: '0.75rem', fontSize: '0.95rem', boxSizing: 'border-box' }} />
        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '0.75rem' }}>
          <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)}
            style={{ flex: 1, padding: '0.75rem', borderRadius: '8px', border: '1px solid #e0e0e0', fontSize: '0.95rem' }} />
          <select value={category} onChange={e => setCategory(e.target.value)}
            style={{ flex: 1, padding: '0.75rem', borderRadius: '8px', border: '1px solid #e0e0e0', fontSize: '0.95rem' }}>
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
        </div>
        <button onClick={addTodo}
          style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', background: '#111', color: '#fff', border: 'none', fontSize: '0.95rem', fontWeight: '600', cursor: 'pointer' }}>
          Add Todo
        </button>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        {['All', 'Active', 'Completed', ...CATEGORIES].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            style={{ padding: '0.4rem 0.9rem', borderRadius: '20px', border: '1px solid #e0e0e0', background: filter === f ? '#111' : '#fff', color: filter === f ? '#fff' : '#555', fontSize: '0.85rem', cursor: 'pointer' }}>
            {f}
          </button>
        ))}
      </div>

      <div>
        {filtered.map(todo => (
          <div key={todo.id} style={{ display: 'flex', alignItems: 'flex-start', padding: '1rem', borderRadius: '10px', border: '1px solid #f0f0f0', marginBottom: '0.75rem', background: todo.completed ? '#fafafa' : '#fff' }}>
            <input type="checkbox" checked={todo.completed} onChange={() => toggleTodo(todo.id, todo.completed)}
              style={{ marginTop: '0.2rem', marginRight: '0.75rem', width: '18px', height: '18px', cursor: 'pointer' }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: '600', color: todo.completed ? '#aaa' : '#111', textDecoration: todo.completed ? 'line-through' : 'none', fontSize: '0.95rem' }}>{todo.name}</div>
              {todo.description && <div style={{ color: '#888', fontSize: '0.85rem', marginTop: '0.2rem' }}>{todo.description}</div>}
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.4rem' }}>
                {todo.category && <span style={{ fontSize: '0.75rem', background: '#f0f0f0', padding: '0.2rem 0.6rem', borderRadius: '10px', color: '#555' }}>{todo.category}</span>}
                {todo.dueDate && <span style={{ fontSize: '0.75rem', color: '#888' }}>📅 {todo.dueDate}</span>}
              </div>
            </div>
            <button onClick={() => deleteTodo(todo.id)}
              style={{ background: 'none', border: 'none', color: '#ccc', fontSize: '1.2rem', cursor: 'pointer', padding: '0 0.25rem' }}>✕</button>
          </div>
        ))}
        {filtered.length === 0 && <p style={{ color: '#bbb', textAlign: 'center', padding: '2rem' }}>No todos here!</p>}
      </div>
    </div>
  );
}

export default App;
