import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import Navbar from '../components/Navbar';

const TaskDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchTask();
  }, [id]);

  const fetchTask = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/tasks/${id}`);
      setTask(response.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Error fetching task');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusToggle = async () => {
    try {
      const newStatus = task.status === 'pending' ? 'completed' : 'pending';
      await api.patch(`/tasks/${id}/status`, { status: newStatus });
      fetchTask();
    } catch (err) {
      alert(err.response?.data?.message || 'Error updating task status');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }

    try {
      await api.delete(`/tasks/${id}`);
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Error deleting task');
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const priorityClass = {
    high: 'priority-high',
    medium: 'priority-medium',
    low: 'priority-low',
  }[task?.priority];

  const priorityBadge = {
    high: 'badge-high',
    medium: 'badge-medium',
    low: 'badge-low',
  }[task?.priority];

  const statusBadge = task?.status === 'completed' ? 'badge-completed' : 'badge-pending';

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="text-center text-white text-xl">Loading task...</div>
        </div>
      </div>
    );
  }

  if (error || !task) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {error || 'Task not found'}
          </div>
          <Link to="/" className="btn-primary inline-block mt-4">
            Back to Tasks
          </Link>
        </div>
      </div>
    );
  }

  const isOverdue = new Date(task.dueDate) < new Date() && task.status !== 'completed';
  const canEdit = task.createdBy._id === user.id || task.assignedTo._id === user.id;
  const canDelete = task.createdBy._id === user.id; // Only creator can delete

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <Link to="/" className="text-white hover:text-blue-200 transition-colors">
            ← Back to Tasks
          </Link>
        </div>

        <div className={`card ${priorityClass}`}>
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-4">{task.title}</h1>
            
            <div className="flex flex-wrap gap-2 mb-4">
              <span className={priorityBadge}>{task.priority.toUpperCase()}</span>
              <span className={statusBadge}>{task.status.toUpperCase()}</span>
              {isOverdue && (
                <span className="bg-red-200 text-red-900 px-3 py-1 rounded-full text-xs font-semibold">
                  OVERDUE
                </span>
              )}
            </div>
          </div>

          <div className="space-y-4 mb-6">
            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-1">Description</h3>
              <p className="text-gray-800 whitespace-pre-wrap">{task.description}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-1">Due Date</h3>
                <p className="text-gray-800">{formatDate(task.dueDate)}</p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-1">Assigned To</h3>
                <p className="text-gray-800">
                  {task.assignedTo.name} ({task.assignedTo.email})
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-1">Created By</h3>
                <p className="text-gray-800">
                  {task.createdBy.name} ({task.createdBy.email})
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-1">Created On</h3>
                <p className="text-gray-800">{formatDate(task.createdAt)}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-6 border-t">
            <button
              onClick={handleStatusToggle}
              className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                task.status === 'pending'
                  ? 'bg-green-500 text-white hover:bg-green-600'
                  : 'bg-gray-500 text-white hover:bg-gray-600'
              }`}
            >
              {task.status === 'pending' ? 'Mark as Completed' : 'Mark as Pending'}
            </button>

            {canEdit && (
              <Link
                to={`/tasks/edit/${task._id}`}
                className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors duration-200"
              >
                Edit Task
              </Link>
            )}

            {canDelete && (
              <button
                onClick={handleDelete}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors duration-200"
              >
                Delete Task
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskDetails;
