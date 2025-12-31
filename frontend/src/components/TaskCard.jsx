import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const TaskCard = ({ task, onStatusToggle, onDelete }) => {
  const { user } = useAuth();
  
  const priorityClass = {
    high: 'priority-high',
    medium: 'priority-medium',
    low: 'priority-low',
  }[task.priority];

  const priorityBadge = {
    high: 'badge-high',
    medium: 'badge-medium',
    low: 'badge-low',
  }[task.priority];

  const statusBadge = task.status === 'completed' ? 'badge-completed' : 'badge-pending';

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const isOverdue = new Date(task.dueDate) < new Date() && task.status !== 'completed';

  return (
    <div className={`card ${priorityClass} mb-3 hover:scale-[1.01] transition-transform duration-200 p-4`}>
      <div className="flex justify-between items-start mb-2">
        <div className="flex-1 min-w-0">
          <Link to={`/tasks/${task._id}`} className="hover:text-blue-600">
            <h3 className="text-lg font-bold text-gray-800 mb-1 line-clamp-2 break-words">
              {task.title}
            </h3>
          </Link>
          <p className="text-gray-600 text-sm line-clamp-2 break-words">
            {task.description}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-2">
        <span className={priorityBadge}>{task.priority.toUpperCase()}</span>
        <span className={statusBadge}>{task.status.toUpperCase()}</span>
        {isOverdue && (
          <span className="bg-red-200 text-red-900 px-3 py-1 rounded-full text-xs font-semibold">
            OVERDUE
          </span>
        )}
      </div>

      <div className="text-sm text-gray-600 space-y-1 mb-3">
        <p>
          <span className="font-semibold">Due:</span> {formatDate(task.dueDate)}
        </p>
        <p className="truncate">
          <span className="font-semibold">Assigned to:</span> {task.assignedTo?.name}
        </p>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => onStatusToggle(task._id, task.status === 'pending' ? 'completed' : 'pending')}
          className={`flex-1 px-3 py-1.5 text-sm rounded-lg font-medium transition-colors duration-200 ${
            task.status === 'pending'
              ? 'bg-green-500 text-white hover:bg-green-600'
              : 'bg-gray-500 text-white hover:bg-gray-600'
          }`}
        >
          {task.status === 'pending' ? 'Mark Complete' : 'Mark Pending'}
        </button>

        <Link
          to={`/tasks/edit/${task._id}`}
          className="bg-blue-500 text-white px-4 py-1.5 text-sm rounded-lg hover:bg-blue-600 transition-colors duration-200"
        >
          Edit
        </Link>

        {task.createdBy._id === user.id && (
          <button
            onClick={() => onDelete(task)}
            className="bg-red-500 text-white px-4 py-1.5 text-sm rounded-lg hover:bg-red-600 transition-colors duration-200"
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
};

export default TaskCard;
