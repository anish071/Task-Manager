import React from 'react';
import { motion } from 'framer-motion';
import { 
  Home, 
  FolderOpen, 
  CheckSquare, 
  LogOut,
  Plus,
  Settings,
  Bell
} from 'lucide-react';
import { useAppStore } from '../../store/appStore';
import { useAuthStore } from '../../store/authStore';
import Button from '../ui/Button';
import SidebarCalendar from '../ui/SidebarCalendar';
import { useNavigate } from 'react-router-dom';

const Sidebar: React.FC = () => {
  const { sidebarOpen, projects } = useAppStore();
  const { logout } = useAuthStore();
  const navigate = useNavigate();

  const menuItems = [
    { icon: Home, label: 'Dashboard', path: '/' },
    { icon: CheckSquare, label: 'Tasks', path: '/tasks' },
    { icon: FolderOpen, label: 'Projects', path: '/projects' },
    { icon: Settings, label: 'Settings', path: '/settings' },
    { icon: Bell, label: 'Notifications', path: '/notifications' },
  ];

  return (
    <motion.div
      initial={{ width: sidebarOpen ? 256 : 64 }}
      animate={{ width: sidebarOpen ? 256 : 64 }}
      className="bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 h-screen flex flex-col"
    >
      <div className="p-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <CheckSquare className="text-white" size={18} />
          </div>
          {sidebarOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                TaskFlow
              </h1>
            </motion.div>
          )}
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {menuItems.map((item) => (
          <Button
            key={item.path}
            variant="ghost"
            className="w-full justify-start p-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            onClick={() => navigate(item.path)}
          >
            <item.icon size={20} />
            {sidebarOpen && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="ml-3"
              >
                {item.label}
              </motion.span>
            )}
          </Button>
        ))}
      </nav>

      {sidebarOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="p-4 border-t border-gray-200 dark:border-gray-700"
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-medium text-gray-900 dark:text-white">
              Projects
            </h3>
            <Button variant="ghost" size="sm" className="p-1">
              <Plus size={16} />
            </Button>
          </div>
          <div className="space-y-2 max-h-32 overflow-y-auto">
            {projects.map((project) => (
              <div key={project.id} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: project.color }}
                />
                <span className="text-sm text-gray-600 dark:text-gray-400 truncate">
                  {project.name}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {sidebarOpen && (
        <SidebarCalendar />
      )}

      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <Button
          variant="ghost"
          onClick={logout}
          className="w-full justify-start p-3 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
        >
          <LogOut size={20} />
          {sidebarOpen && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="ml-3"
            >
              Logout
            </motion.span>
          )}
        </Button>
      </div>
    </motion.div>
  );
};

export default Sidebar;