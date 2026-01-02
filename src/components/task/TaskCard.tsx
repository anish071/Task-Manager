import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MessageCircle, Paperclip, User } from 'lucide-react';
import { Task, User as UserType } from '../../types';
import { useAppStore } from '../../store/appStore';
import { format } from 'date-fns';
import Card from '../ui/Card';

interface TaskCardProps {
  task: Task;
  onClick?: () => void;
  isDragging?: boolean;
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onClick, isDragging }) => {
  const { users, comments } = useAppStore();
  
  const assignee = users.find(u => u.id === task.assigneeId);
  const taskComments = comments.filter(c => c.taskId === task.id);
  
  const priorityColors = {
    low: 'bg-green-100 text-green-800 border-green-200',
    medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    high: 'bg-red-100 text-red-800 border-red-200'
  };

  return (
    <Card
      hover={!isDragging}
      depth
      className={`p-4 cursor-pointer transition-all duration-200 ${
        isDragging ? 'rotate-3 scale-105 shadow-2xl' : ''
      }`}
    >
      <div onClick={onClick}>
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-sm font-medium text-gray-900 dark:text-white line-clamp-2">
            {task.title}
          </h3>
          <span className={`px-2 py-1 text-xs font-medium rounded-full border ${priorityColors[task.priority]}`}>
            {task.priority}
          </span>
        </div>
        
        {task.description && (
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
            {task.description}
          </p>
        )}
        
        {task.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {task.tags.map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {task.dueDate && (
              <div className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400">
                <Calendar size={14} />
                <span>{format(task.dueDate, 'MMM d')}</span>
              </div>
            )}
            
            {taskComments.length > 0 && (
              <div className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400">
                <MessageCircle size={14} />
                <span>{taskComments.length}</span>
              </div>
            )}
            
            {task.attachments.length > 0 && (
              <div className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400">
                <Paperclip size={14} />
                <span>{task.attachments.length}</span>
              </div>
            )}
          </div>
          
          {assignee && (
            <div className="flex items-center space-x-2">
              <img
                src={assignee.avatar || 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&dpr=1'}
                alt={assignee.name}
                className="w-6 h-6 rounded-full object-cover"
              />
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};

export default TaskCard;