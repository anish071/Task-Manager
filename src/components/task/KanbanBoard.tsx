import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { Plus } from 'lucide-react';
import { Task } from '../../types';
import { useAppStore } from '../../store/appStore';
import TaskCard from './TaskCard';
import Button from '../ui/Button';
import Card from '../ui/Card';

interface KanbanBoardProps {
  projectId: string;
  onTaskClick?: (task: Task) => void;
  onAddTask?: (status: string) => void;
}

const KanbanBoard: React.FC<KanbanBoardProps> = ({ 
  projectId, 
  onTaskClick, 
  onAddTask 
}) => {
  const { tasks, reorderTasks } = useAppStore();
  const [draggedTask, setDraggedTask] = useState<string | null>(null);

  const columns = [
    { id: 'todo', title: 'To Do', color: 'bg-gray-100 dark:bg-gray-700' },
    { id: 'in-progress', title: 'In Progress', color: 'bg-blue-100 dark:bg-blue-900/20' },
    { id: 'done', title: 'Done', color: 'bg-green-100 dark:bg-green-900/20' }
  ];

  const getTasksByStatus = (status: string) => {
    return tasks.filter(task => task.projectId === projectId && task.status === status);
  };

  const handleDragEnd = (result: any) => {
    setDraggedTask(null);
    
    if (!result.destination) return;

    const sourceStatus = result.source.droppableId;
    const destStatus = result.destination.droppableId;
    
    reorderTasks(
      projectId,
      result.source.index,
      result.destination.index,
      sourceStatus,
      destStatus
    );
  };

  const handleDragStart = (result: any) => {
    setDraggedTask(result.draggableId);
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd} onDragStart={handleDragStart}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {columns.map((column) => {
          const columnTasks = getTasksByStatus(column.id);
          
          return (
            <div key={column.id} className="flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <h3 className="font-medium text-gray-900 dark:text-white">
                    {column.title}
                  </h3>
                  <span className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded-full text-xs">
                    {columnTasks.length}
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onAddTask?.(column.id)}
                  className="p-1"
                >
                  <Plus size={16} />
                </Button>
              </div>
              
              <Droppable droppableId={column.id}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`min-h-[400px] p-4 rounded-lg transition-all duration-200 ${
                      snapshot.isDraggingOver ? 'bg-blue-50 dark:bg-blue-900/10' : column.color
                    }`}
                  >
                    <div className="space-y-3">
                      {columnTasks.map((task, index) => (
                        <Draggable
                          key={task.id}
                          draggableId={task.id}
                          index={index}
                        >
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                            >
                              <TaskCard
                                task={task}
                                onClick={() => onTaskClick?.(task)}
                                isDragging={snapshot.isDragging}
                              />
                            </div>
                          )}
                        </Draggable>
                      ))}
                    </div>
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          );
        })}
      </div>
    </DragDropContext>
  );
};

export default KanbanBoard;