import React, { useState, useEffect } from 'react';
import { getTasks, createTask, updateTask, deleteTask } from './services/api';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  // 1. New state for the due date
  const [dueDate, setDueDate] = useState('');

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

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      // 2. Pass the dueDate to the API
      await createTask({ title, dueDate });
      setTitle('');
      setDueDate(''); // Reset date input
      loadTasks();
    } catch (err) {
      // 3. VALIDATION TEST: Catch the backend error if date is in the past
      const errorMessage = err.response?.data?.message || "Something went wrong";
      alert(`⚠️ Validation Failed: ${errorMessage}`);
    }
  };

  const handleToggle = async (id) => {
    await updateTask(id);
    loadTasks();
  };

  const handleDelete = async (id) => {
    await deleteTask(id);
    loadTasks();
  };

  return (
    <div style={{ padding: '40px', maxWidth: '500px', margin: 'auto', fontFamily: 'Segoe UI, sans-serif' }}>
      <h1 style={{ textAlign: 'center', color: '#333' }}>My Tasks</h1>
      
      <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '30px' }}>
        <input 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          placeholder="What needs to be done?" 
          style={{ padding: '12px', borderRadius: '8px', border: '1px solid #ccc' }}
        />
        
        {/* 4. Date Input Field */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <input 
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }}
          />
          <button type="submit" style={{ padding: '10px 20px', borderRadius: '8px', border: 'none', backgroundColor: '#007bff', color: 'white', cursor: 'pointer', fontWeight: 'bold' }}>
            Add Task
          </button>
        </div>
      </form>

      <div style={{ background: '#f8f9fa', borderRadius: '12px', padding: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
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
              <div style={{ flex: 1 }}>
                <div style={{ 
                  textDecoration: t.completed ? 'line-through' : 'none', 
                  color: t.completed ? '#aaa' : '#333' 
                }}>
                  {t.title}
                </div>
                {/* 5. Display the date if it exists */}
                {t.dueDate && (
                  <small style={{ color: '#888', fontSize: '11px' }}>
                    📅 Due: {new Date(t.dueDate).toLocaleDateString()}
                  </small>
                )}
              </div>
              <button 
                onClick={() => handleDelete(t._id)} 
                style={{ background: 'transparent', border: 'none', color: '#ff4d4d', cursor: 'pointer', fontSize: '16px' }}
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