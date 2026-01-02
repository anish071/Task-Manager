import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Calendar, Tag, User, MessageCircle, Trash2 } from 'lucide-react';
import { Task } from '../../types';
import { useAppStore } from '../../store/appStore';
import { useAuthStore } from '../../store/authStore';
import { format } from 'date-fns';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import Input from '../ui/Input';

interface TaskModalProps {
  task: Task | null;
  isOpen: boolean;
  onClose: () => void;
  isCreating?: boolean;
}

const TaskModal: React.FC<TaskModalProps> = ({ task, isOpen, onClose, isCreating }) => {
  const { users, comments, updateTask, deleteTask, addComment, addTask, projects } = useAppStore();
  const { user } = useAuthStore();
  const [newComment, setNewComment] = useState('');
  const [isEditing, setIsEditing] = useState(isCreating || false);
  const [error, setError] = useState<string | null>(null);
  const { register, handleSubmit, reset } = useForm();

  React.useEffect(() => {
    setIsEditing(isCreating || false);
    if (isCreating) {
      reset();
    }
  }, [isCreating, reset]);

  if (!task && !isCreating) return null;

  // FIX: If creating, show the form (not blank)
  if (isCreating && !task) {
    const handleCreate = (data: any) => {
      if (!projects[0]?.id) {
        setError('No project found. Please create a project first.');
        return;
      }
      addTask({
        title: data.title,
        description: data.description,
        status: 'todo',
        priority: 'medium',
        projectId: projects[0].id,
        assigneeId: user?.id,
        creatorId: user?.id || '',
        dueDate: data.dueDate ? new Date(data.dueDate) : undefined,
        tags: data.tags ? data.tags.split(',').map((tag: string) => tag.trim()) : [],
        attachments: []
      });
      reset();
      setError(null);
      onClose();
    };
    const handleCancel = () => {
      reset();
      setError(null);
      onClose();
    };
    return (
      <Modal isOpen={isOpen} onClose={handleCancel} size="lg">
        <div className="space-y-6">
          {error && (
            <div className="text-red-600 bg-red-100 rounded p-2 text-sm">{error}</div>
          )}
          <form onSubmit={handleSubmit(handleCreate)} className="space-y-4">
            <Input
              {...register('title', { required: true })}
              className="text-xl font-semibold"
              placeholder="Task title"
            />
            <textarea
              {...register('description')}
              className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              rows={4}
              placeholder="Task description..."
            />
            <div className="flex space-x-4">
              <Button type="submit" size="sm">Create</Button>
              <Button type="button" variant="outline" size="sm" onClick={handleCancel}>
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </Modal>
    );
  }

  const assignee = task ? users.find(u => u.id === task.assigneeId) : undefined;
  const creator = task ? users.find(u => u.id === task.creatorId) : undefined;
  const taskComments = task ? comments.filter(c => c.taskId === task.id) : [];

  const handleUpdate = (data: any) => {
    if (isCreating) {
      addTask({
        title: data.title,
        description: data.description,
        status: 'todo',
        priority: 'medium',
        projectId: projects[0]?.id || '',
        assigneeId: user?.id,
        creatorId: user?.id || '',
        dueDate: data.dueDate ? new Date(data.dueDate) : undefined,
        tags: data.tags ? data.tags.split(',').map((tag: string) => tag.trim()) : [],
        attachments: []
      });
      onClose();
      return;
    }
    updateTask(task!.id, {
      ...data,
      dueDate: data.dueDate ? new Date(data.dueDate) : undefined,
      tags: data.tags ? data.tags.split(',').map((tag: string) => tag.trim()) : []
    });
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (task && window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(task.id);
      onClose();
    }
  };

  const handleAddComment = () => {
    if (newComment.trim() && user && task) {
      addComment({
        taskId: task.id,
        userId: user.id,
        content: newComment.trim()
      });
      setNewComment('');
    }
  };

  const priorityColors = {
    low: 'bg-green-100 text-green-800 border-green-200',
    medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    high: 'bg-red-100 text-red-800 border-red-200'
  };

  const statusColors = {
    todo: 'bg-gray-100 text-gray-800 border-gray-200',
    'in-progress': 'bg-blue-100 text-blue-800 border-blue-200',
    done: 'bg-green-100 text-green-800 border-green-200'
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <div className="space-y-6">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            {(isEditing || isCreating) ? (
              <form onSubmit={handleSubmit(handleUpdate)} className="space-y-4">
                <Input
                  {...register('title', { required: true })}
                  defaultValue={task?.title || ''}
                  className="text-xl font-semibold"
                  placeholder="Task title"
                />
                <textarea
                  {...register('description')}
                  defaultValue={task?.description || ''}
                  className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  rows={4}
                  placeholder="Task description..."
                />
                <div className="flex space-x-4">
                  <Button type="submit" size="sm">{isCreating ? 'Create' : 'Save'}</Button>
                  <Button type="button" variant="outline" size="sm" onClick={() => { setIsEditing(false); if (isCreating) onClose(); }}>
                    Cancel
                  </Button>
                </div>
              </form>
            ) : (
              <>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {task?.title}
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {task?.description}
                </p>
              </>
            )}
          </div>
          <div className="flex items-center space-x-2 ml-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsEditing(!isEditing)}
              disabled={user?.role === 'viewer'}
            >
              {isEditing ? 'Cancel' : 'Edit'}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDelete}
              disabled={user?.role === 'viewer'}
              className="text-red-600 hover:text-red-700"
            >
              <Trash2 size={16} />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <span className={`px-3 py-1 text-sm font-medium rounded-full border ${statusColors[task?.status || 'todo']}`}> 
                {(task?.status || 'todo').replace('-', ' ')}
              </span>
              <span className={`px-3 py-1 text-sm font-medium rounded-full border ${priorityColors[task?.priority || 'medium']}`}> 
                {(task?.priority || 'medium')} priority
              </span>
            </div>

            {task?.dueDate && (
              <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                <Calendar size={16} />
                <span>Due {format(task.dueDate, 'PPP')}</span>
              </div>
            )}

            {task?.tags && task.tags.length > 0 && (
              <div className="flex items-center space-x-2">
                <Tag size={16} className="text-gray-600 dark:text-gray-400" />
                <div className="flex flex-wrap gap-1">
                  {task.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-4">
            {assignee && (
              <div className="flex items-center space-x-2">
                <User size={16} className="text-gray-600 dark:text-gray-400" />
                <img
                  src={assignee.avatar || 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&dpr=1'}
                  alt={assignee.name}
                  className="w-6 h-6 rounded-full object-cover"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  {assignee.name}
                </span>
              </div>
            )}

            {creator && task && (
              <div className="text-sm text-gray-500 dark:text-gray-400">
                Created by {creator.name} on {format(task.createdAt, 'PPP')}
              </div>
            )}
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
          <div className="flex items-center space-x-2 mb-4">
            <MessageCircle size={16} className="text-gray-600 dark:text-gray-400" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Comments ({taskComments.length})
            </h3>
          </div>

          <div className="space-y-4">
            {taskComments.map((comment) => {
              const commentUser = users.find(u => u.id === comment.userId);
              return (
                <div key={comment.id} className="flex space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <img
                    src={commentUser?.avatar || 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&dpr=1'}
                    alt={commentUser?.name}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {commentUser?.name}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {format(comment.createdAt, 'PPp')}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      {comment.content}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex space-x-2">
            <img
              src={user?.avatar || 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&dpr=1'}
              alt={user?.name}
              className="w-8 h-8 rounded-full object-cover"
            />
            <div className="flex-1 flex space-x-2">
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Add a comment..."
                className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                onKeyPress={(e) => e.key === 'Enter' && handleAddComment()}
              />
              <Button onClick={handleAddComment} size="sm">
                Comment
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default TaskModal;