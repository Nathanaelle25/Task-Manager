import React, { useState, useEffect } from 'react';
import { getTasks, createTask, updateTask, deleteTask } from './services/api';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');

  // Load tasks from MongoDB
  const loadTasks = async () => {
    try {
      const res = await getTasks();
      setTasks(res.data);
    } catch (err) {
      console.error("Failed to fetch tasks", err);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  // Create a task
  const handleAdd = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    await createTask({ title });
    setTitle('');
    loadTasks();
  };

  // Toggle Complete status
  const handleToggle = async (id) => {
    await updateTask(id);
    loadTasks();
  };

  // Delete a task
  const handleDelete = async (id) => {
    await deleteTask(id);
    loadTasks();
  };

  return (
    <div style={{ padding: '40px', maxWidth: '450px', margin: 'auto', fontFamily: 'Segoe UI, sans-serif' }}>
      <h1 style={{ textAlign: 'center', color: '#333' }}>My Tasks</h1>
      
      <form onSubmit={handleAdd} style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
        <input 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          placeholder="What needs to be done?" 
          style={{ flex: 1, padding: '12px', borderRadius: '8px', border: '1px solid #ccc' }}
        />
        <button type="submit" style={{ padding: '10px 20px', borderRadius: '8px', border: 'none', backgroundColor: '#007bff', color: 'white', cursor: 'pointer' }}>
          Add
        </button>
      </form>

      <div style={{ background: '#f8f9fa', borderRadius: '12px', padding: '10px' }}>
        {tasks.length === 0 ? <p style={{ textAlign: 'center', color: '#888' }}>No tasks yet!</p> : (
          tasks.map(t => (
            <div key={t._id} style={{ 
              display: 'flex', 
              alignItems: 'center', 
              padding: '12px', 
              borderBottom: '1px solid #eee',
              gap: '12px'
            }}>
              <input 
                type="checkbox" 
                checked={t.completed} 
                onChange={() => handleToggle(t._id)} 
                style={{ width: '18px', height: '18px', cursor: 'pointer' }}
              />
              <span style={{ 
                flex: 1, 
                textDecoration: t.completed ? 'line-through' : 'none', 
                color: t.completed ? '#aaa' : '#333' 
              }}>
                {t.title}
              </span>
              <button 
                onClick={() => handleDelete(t._id)} 
                style={{ background: 'transparent', border: 'none', color: '#ff4d4d', cursor: 'pointer', fontSize: '14px' }}
              >
                ✖
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;