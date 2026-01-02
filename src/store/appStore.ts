import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Project, Task, User, Comment, Notification, AppState } from '../types';

interface AppStore extends AppState {
  // Theme
  toggleTheme: () => void;
  
  // Sidebar
  toggleSidebar: () => void;
  
  // Projects
  addProject: (project: Omit<Project, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  
  // Tasks
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  reorderTasks: (projectId: string, sourceIndex: number, destIndex: number, sourceStatus: string, destStatus: string) => void;
  
  // Comments
  addComment: (comment: Omit<Comment, 'id' | 'createdAt' | 'updatedAt'>) => void;
  
  // Notifications
  addNotification: (notification: Omit<Notification, 'id' | 'createdAt'>) => void;
  markNotificationRead: (id: string) => void;
  
  // Initialize data
  initializeData: () => void;
}

// Mock data
const mockProjects: Project[] = [
  {
    id: '1',
    name: 'TaskFlow MVP',
    description: 'Building the next generation task management platform',
    color: '#3B82F6',
    ownerId: '1',
    memberIds: ['1', '2', '3'],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-15')
  },
  {
    id: '2',
    name: 'Marketing Campaign',
    description: 'Q1 2024 product launch campaign',
    color: '#8B5CF6',
    ownerId: '1',
    memberIds: ['1', '2'],
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-20')
  }
];

const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Design user authentication flow',
    description: 'Create wireframes and mockups for login, signup, and password reset flows',
    status: 'done',
    priority: 'high',
    projectId: '1',
    assigneeId: '2',
    creatorId: '1',
    dueDate: new Date('2024-02-01'),
    tags: ['design', 'auth', 'ui'],
    attachments: [],
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-25')
  },
  {
    id: '2',
    title: 'Implement Kanban board',
    description: 'Build drag-and-drop Kanban board with React Beautiful DnD',
    status: 'in-progress',
    priority: 'high',
    projectId: '1',
    assigneeId: '1',
    creatorId: '1',
    dueDate: new Date('2024-02-05'),
    tags: ['development', 'react', 'kanban'],
    attachments: [],
    createdAt: new Date('2024-01-12'),
    updatedAt: new Date('2024-01-26')
  },
  {
    id: '3',
    title: 'Set up WebSocket real-time updates',
    description: 'Implement Socket.io for real-time collaboration features',
    status: 'todo',
    priority: 'medium',
    projectId: '1',
    assigneeId: '2',
    creatorId: '1',
    dueDate: new Date('2024-02-10'),
    tags: ['development', 'websocket', 'real-time'],
    attachments: [],
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15')
  },
  {
    id: '4',
    title: 'Create marketing landing page',
    description: 'Design and develop the main marketing landing page',
    status: 'todo',
    priority: 'medium',
    projectId: '2',
    assigneeId: '3',
    creatorId: '1',
    dueDate: new Date('2024-02-15'),
    tags: ['marketing', 'design', 'landing'],
    attachments: [],
    createdAt: new Date('2024-01-16'),
    updatedAt: new Date('2024-01-16')
  }
];

const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@taskflow.com',
    name: 'Admin User',
    avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1',
    role: 'admin',
    createdAt: new Date(),
    lastActive: new Date()
  },
  {
    id: '2',
    email: 'member@taskflow.com',
    name: 'Team Member',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1',
    role: 'member',
    createdAt: new Date(),
    lastActive: new Date()
  },
  {
    id: '3',
    email: 'viewer@taskflow.com',
    name: 'Project Viewer',
    avatar: 'https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=1',
    role: 'viewer',
    createdAt: new Date(),
    lastActive: new Date()
  }
];

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      projects: [],
      tasks: [],
      users: [],
      comments: [],
      notifications: [],
      theme: 'light',
      sidebarOpen: true,

      toggleTheme: () => {
        set(state => ({ theme: state.theme === 'light' ? 'dark' : 'light' }));
      },

      toggleSidebar: () => {
        set(state => ({ sidebarOpen: !state.sidebarOpen }));
      },

      addProject: (projectData) => {
        const newProject: Project = {
          ...projectData,
          id: String(Date.now()),
          createdAt: new Date(),
          updatedAt: new Date()
        };
        set(state => ({ projects: [...state.projects, newProject] }));
      },

      updateProject: (id, updates) => {
        set(state => ({
          projects: state.projects.map(p => 
            p.id === id ? { ...p, ...updates, updatedAt: new Date() } : p
          )
        }));
      },

      deleteProject: (id) => {
        set(state => ({
          projects: state.projects.filter(p => p.id !== id),
          tasks: state.tasks.filter(t => t.projectId !== id)
        }));
      },

      addTask: (taskData) => {
        const newTask: Task = {
          ...taskData,
          id: String(Date.now()),
          createdAt: new Date(),
          updatedAt: new Date()
        };
        set(state => ({ tasks: [...state.tasks, newTask] }));
      },

      updateTask: (id, updates) => {
        set(state => ({
          tasks: state.tasks.map(t => 
            t.id === id ? { ...t, ...updates, updatedAt: new Date() } : t
          )
        }));
      },

      deleteTask: (id) => {
        set(state => ({
          tasks: state.tasks.filter(t => t.id !== id),
          comments: state.comments.filter(c => c.taskId !== id)
        }));
      },

      reorderTasks: (projectId, sourceIndex, destIndex, sourceStatus, destStatus) => {
        set(state => {
          const tasks = [...state.tasks];
          const sourceTasks = tasks.filter(t => t.projectId === projectId && t.status === sourceStatus);
          const destTasks = tasks.filter(t => t.projectId === projectId && t.status === destStatus);
          
          if (sourceStatus === destStatus) {
            // Reordering within the same column
            const [removed] = sourceTasks.splice(sourceIndex, 1);
            sourceTasks.splice(destIndex, 0, removed);
          } else {
            // Moving between columns
            const [removed] = sourceTasks.splice(sourceIndex, 1);
            removed.status = destStatus as 'todo' | 'in-progress' | 'done';
            destTasks.splice(destIndex, 0, removed);
          }
          
          return { tasks };
        });
      },

      addComment: (commentData) => {
        const newComment: Comment = {
          ...commentData,
          id: String(Date.now()),
          createdAt: new Date(),
          updatedAt: new Date()
        };
        set(state => ({ comments: [...state.comments, newComment] }));
      },

      addNotification: (notificationData) => {
        const newNotification: Notification = {
          ...notificationData,
          id: String(Date.now()),
          createdAt: new Date()
        };
        set(state => ({ notifications: [...state.notifications, newNotification] }));
      },

      markNotificationRead: (id) => {
        set(state => ({
          notifications: state.notifications.map(n => 
            n.id === id ? { ...n, read: true } : n
          )
        }));
      },

      initializeData: () => {
        set({
          projects: mockProjects,
          tasks: mockTasks,
          users: mockUsers
        });
      }
    }),
    {
      name: 'app-storage',
      partialize: (state) => ({
        theme: state.theme,
        sidebarOpen: state.sidebarOpen
      })
    }
  )
);