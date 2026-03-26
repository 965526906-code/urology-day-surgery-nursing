import { useState, useEffect } from "react";
import { CheckCircle2, Circle, AlertCircle, Filter } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export interface TaskItem {
  id: string;
  content: string;
  category?: string;
  isCritical?: boolean;
  completed?: boolean;
}

interface TaskListProps {
  title: string;
  description?: string;
  tasks: TaskItem[];
  stage: string;
  patientId?: string; // Add patientId to support multiple patients state
}

type FilterStatus = "all" | "completed" | "incomplete";

export default function TaskList({ title, description, tasks: initialTasks, stage, patientId }: TaskListProps) {
  // Store tasks state per patient
  const [tasksState, setTasksState] = useState<Record<string, TaskItem[]>>({});
  const [filter, setFilter] = useState<FilterStatus>("all");

  // Initialize or update tasks when patientId or initialTasks change
  useEffect(() => {
    if (patientId && !tasksState[patientId]) {
      setTasksState(prev => ({
        ...prev,
        [patientId]: initialTasks.map(t => ({ ...t })) // Deep copy to avoid reference issues
      }));
    }
  }, [patientId, initialTasks, tasksState]);

  // Get current tasks based on patientId, fallback to initialTasks if no patientId provided
  const currentTasks = (patientId ? tasksState[patientId] : null) || initialTasks;

  const toggleTask = (id: string) => {
    if (!patientId) return;

    setTasksState(prev => ({
      ...prev,
      [patientId]: prev[patientId].map(task => 
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    }));
  };

  const completedCount = currentTasks.filter(t => t.completed).length;
  const progress = Math.round((completedCount / currentTasks.length) * 100);

  // Filter tasks
  const filteredTasks = currentTasks.filter(task => {
    if (filter === "completed") return task.completed;
    if (filter === "incomplete") return !task.completed;
    return true;
  });

  // Group tasks by category
  const groupedTasks = filteredTasks.reduce((acc, task) => {
    const category = task.category || "General Tasks";
    if (!acc[category]) acc[category] = [];
    acc[category].push(task);
    return acc;
  }, {} as Record<string, TaskItem[]>);

  return (
    <Card className="w-full mb-6 border-t-4 border-t-primary shadow-sm hover:shadow-md transition-shadow">
      <CardHeader className="pb-4">
        <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20">
                {stage}
              </Badge>
              {progress === 100 && (
                <Badge variant="default" className="bg-green-600 hover:bg-green-700">
                  Completed
                </Badge>
              )}
            </div>
            <CardTitle className="text-xl text-primary">{title}</CardTitle>
            {description && <CardDescription className="mt-1">{description}</CardDescription>}
          </div>
          
          <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="h-8 gap-1">
                  <Filter className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Filter: </span>
                  {filter === "all" && "All"}
                  {filter === "completed" && "Completed"}
                  {filter === "incomplete" && "Incomplete"}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuCheckboxItem 
                  checked={filter === "all"}
                  onCheckedChange={() => setFilter("all")}
                >
                  All Tasks
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem 
                  checked={filter === "incomplete"}
                  onCheckedChange={() => setFilter("incomplete")}
                >
                  Incomplete
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem 
                  checked={filter === "completed"}
                  onCheckedChange={() => setFilter("completed")}
                >
                  Completed
                </DropdownMenuCheckboxItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <div className="text-right">
              <div className="text-2xl font-bold font-mono text-primary">
                {progress}%
              </div>
              <div className="text-xs text-muted-foreground">Progress</div>
            </div>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="h-1.5 w-full bg-secondary/30 rounded-full mt-4 overflow-hidden">
          <div 
            className="h-full bg-primary transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-6">
          {Object.keys(groupedTasks).length === 0 ? (
            <div className="text-center py-8 text-muted-foreground text-sm">
              No tasks found matching the filter
            </div>
          ) : (
            Object.entries(groupedTasks).map(([category, categoryTasks]) => (
              <div key={category}>
                <h3 className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary-foreground/50" />
                  {category}
                </h3>
                <div className="space-y-2">
                  {categoryTasks.map((task) => (
                    <div 
                      key={task.id}
                      className={cn(
                        "flex items-start gap-3 p-3 rounded-lg border transition-colors cursor-pointer group",
                        task.completed 
                          ? "bg-muted/30 border-transparent" 
                          : "bg-card border-border hover:border-primary/30 hover:bg-accent/5"
                      )}
                      onClick={() => toggleTask(task.id)}
                    >
                      <div className="mt-0.5">
                        {task.completed ? (
                          <CheckCircle2 className="h-5 w-5 text-primary" />
                        ) : (
                          <Circle className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className={cn(
                          "text-sm leading-relaxed transition-colors",
                          task.completed ? "text-muted-foreground line-through" : "text-foreground"
                        )}>
                          {task.content}
                        </p>
                        {task.isCritical && !task.completed && (
                          <div className="flex items-center gap-1 mt-1.5 text-xs text-destructive font-medium">
                            <AlertCircle className="h-3 w-3" />
                            Critical Control Point
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
