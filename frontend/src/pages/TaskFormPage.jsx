import { useParams, useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import TaskForm from '../components/TaskForm';

const TaskFormPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = !!id;

  const handleSuccess = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <Link to="/" className="text-white hover:text-blue-200 transition-colors">
            ← Back to Tasks
          </Link>
        </div>

        <div className="card">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">
            {isEditMode ? 'Edit Task' : 'Create New Task'}
          </h1>

          <TaskForm taskId={id} onSuccess={handleSuccess} />
        </div>
      </div>
    </div>
  );
};

export default TaskFormPage;
