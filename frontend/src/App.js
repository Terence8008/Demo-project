import React, { useState, useEffect } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({ title: '', description: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await axios.get('/api/tasks/');
    setTasks(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await axios.put(`/api/tasks/${editingId}/`, newTask);
      setEditingId(null);
    } else {
      await axios.post('/api/tasks/', newTask);
    }
    setNewTask({ title: '', description: '' });
    fetchTasks();
  };

  const handleEdit = (task) => {
    setNewTask({ title: task.title, description: task.description });
    setEditingId(task.id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this task?')) {
      await axios.delete(`/api/tasks/${id}/`);
      fetchTasks();
    }
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Task Management System</h1>

      {/* Form */}
      <form onSubmit={handleSubmit} className="mb-5">
        <div className="row">
          <div className="col-md-5">
            <input
              type="text"
              className="form-control"
              placeholder="Task Title"
              value={newTask.title}
              onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
              required
            />
          </div>
          <div className="col-md-5">
            <input
              type="text"
              className="form-control"
              placeholder="Description"
              value={newTask.description}
              onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
            />
          </div>
          <div className="col-md-2">
            <button type="submit" className="btn btn-primary w-100">
              {editingId ? 'Update Task' : 'Add Task'}
            </button>
          </div>
        </div>
      </form>

      {/* Task List */}
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Title</th>
            <th>Description</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map(task => (
            <tr key={task.id}>
              <td>{task.title}</td>
              <td>{task.description}</td>
              <td>
                <span className={`badge ${task.completed ? 'bg-success' : 'bg-warning'}`}>
                  {task.completed ? 'Completed' : 'Pending'}
                </span>
              </td>
              <td>
                <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(task)}>
                  Edit
                </button>
                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(task.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;