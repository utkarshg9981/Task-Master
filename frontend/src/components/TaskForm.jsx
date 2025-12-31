import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import UserSelect from './UserSelect';

const TaskForm = ({ taskId, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [users, setUsers] = useState([]);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    dueDate: '',
    priority: 'medium',
    assignedTo: '',
  });

  useEffect(() => {
    fetchUsers();
    
    if (taskId) {
      fetchTask();
    }
  }, [taskId]);

  const fetchUsers = async () => {
    try {
      const response = await api.get('/auth/users');
      setUsers(response.data.data);
    } catch (err) {
      console.error('Error fetching users:', err);
    }
  };

  const fetchTask = async () => {
    try {
      const response = await api.get(`/tasks/${taskId}`);
      const task = response.data.data;
      
      setFormData({
        title: task.title,
        description: task.description,
        dueDate: task.dueDate.split('T')[0],
        priority: task.priority,
        assignedTo: task.assignedTo._id,
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Error fetching task');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const selectedDate = new Date(formData.dueDate);
    selectedDate.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      setError('Due date cannot be in the past');
      setLoading(false);
      return;
    }

    try {
      if (taskId) {
        await api.put(`/tasks/${taskId}`, formData);
      } else {
        await api.post('/tasks', formData);
      }
      
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving task');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          {error}
        </div>
      )}

      <div>
        <label className="label">Title *</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
          maxLength={100}
          className="input-field"
          placeholder="Enter task title"
        />
      </div>

      <div>
        <label className="label">Description *</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
          maxLength={500}
          rows={2}
          className="input-field"
          placeholder="Enter task description (max 500 characters)"
        />
        <p className="text-xs text-gray-500 mt-1">
          {formData.description.length}/500 characters
        </p>
      </div>

      <div>
        <label className="label">Due Date *</label>
        <input
          type="date"
          name="dueDate"
          value={formData.dueDate}
          onChange={handleChange}
          required
          className="input-field"
        />
      </div>

      <div>
        <label className="label">Priority *</label>
        <select
          name="priority"
          value={formData.priority}
          onChange={handleChange}
          required
          className="input-field"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <UserSelect
        users={users}
        value={formData.assignedTo}
        onChange={(userId) => setFormData({ ...formData, assignedTo: userId })}
        required={true}
      />

      <div className="flex gap-4 pt-4">
        <button
          type="submit"
          disabled={loading}
          className="btn-primary flex-1"
        >
          {loading ? 'Saving...' : taskId ? 'Update Task' : 'Create Task'}
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
