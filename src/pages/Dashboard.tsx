import React, { useState } from 'react';
import { CheckSquare, Clock, TrendingUp, Plus } from 'lucide-react';
import { useAppStore } from '../store/appStore';
import { useAuthStore } from '../store/authStore';
import StatsCard from '../components/dashboard/StatsCard';
import KanbanBoard from '../components/task/KanbanBoard';
import TaskModal from '../components/task/TaskModal';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { Task } from '../types';

const Dashboard: React.FC = () => {
  const { projects, tasks, users } = useAppStore();
  const { user } = useAuthStore();
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [isCreating, setIsCreating] = useState(false);

  // Get user's tasks
  const userTasks = tasks.filter(task => task.assigneeId === user?.id);
  const completedTasks = userTasks.filter(task => task.status === 'done');
  const pendingTasks = userTasks.filter(task => task.status !== 'done');
  const overdueTasks = userTasks.filter(task => 
    task.dueDate && task.dueDate < new Date() && task.status !== 'done'
  );

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task);
    setShowTaskModal(true);
  };

  const handleNewTask = () => {
    setSelectedTask(null);
    setIsCreating(true);
    setShowTaskModal(true);
  };

  const handleCloseModal = () => {
    setSelectedTask(null);
    setShowTaskModal(false);
    setIsCreating(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Welcome back, {user?.name}
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Here's what's happening with your projects today.
          </p>
        </div>
        <Button className="flex items-center space-x-2" onClick={handleNewTask}>
          <Plus size={20} />
          <span>New Task</span>
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Tasks"
          value={userTasks.length}
          icon={CheckSquare}
          color="#3B82F6"
          change={{ value: 12, trend: 'up' }}
        />
        <StatsCard
          title="Completed"
          value={completedTasks.length}
          icon={CheckSquare}
          color="#10B981"
          change={{ value: 8, trend: 'up' }}
        />
        <StatsCard
          title="Pending"
          value={pendingTasks.length}
          icon={Clock}
          color="#F59E0B"
          change={{ value: 3, trend: 'down' }}
        />
        <StatsCard
          title="Overdue"
          value={overdueTasks.length}
          icon={TrendingUp}
          color="#EF4444"
          change={{ value: 5, trend: 'down' }}
        />
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6 lg:col-span-2">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Recent Activity
          </h3>
          <div className="space-y-4">
            {tasks.slice(0, 5).map((task) => {
              const assignee = users.find(u => u.id === task.assigneeId);
              return (
                <div key={task.id} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {task.title}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {assignee?.name} • {task.status}
                    </p>
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    2h ago
                  </span>
                </div>
              );
            })}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Team Members
          </h3>
          <div className="space-y-3">
            {users.map((member) => (
              <div key={member.id} className="flex items-center space-x-3">
                <img
                  src={member.avatar || 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=50&h=50&dpr=1'}
                  alt={member.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {member.name}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                    {member.role}
                  </p>
                </div>
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Kanban Board */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Your Tasks
          </h3>
          <Button variant="outline" size="sm">
            View All Projects
          </Button>
        </div>
        <KanbanBoard
          projectId={projects[0]?.id || ''}
          onTaskClick={handleTaskClick}
        />
      </Card>

      <TaskModal
        task={selectedTask}
        isOpen={showTaskModal}
        onClose={handleCloseModal}
        isCreating={isCreating}
      />
    </div>
  );
};

export default Dashboard;