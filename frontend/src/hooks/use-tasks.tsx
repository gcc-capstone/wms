import { createContext, useContext, useReducer, type ReactNode } from "react";
import mockResponse from "../../mock/message.json";
import { taskReducer, type TaskState } from "../services/task-state";
import { useAuth } from "./useAuth";
import { mockUsers } from "../../mock/mockUsers";

type TasksContextValue = TaskState & {
  updateAnswer: (taskId: string, fieldId: string, value: string) => void;
  submitTask: (taskId: string) => void;
};

const TasksContext = createContext<TasksContextValue | null>(null);

// Session-only state: navigation preserves it; a reload restores the mock data.
// Replace the initial data and submission action here when the API is connected.
export function TaskProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const employeeId = mockUsers[user?.email ?? ""]; //getting the user ID for the current email

  const assignedTasks = mockResponse.tasks.filter(
    (task) =>
      employeeId !== undefined &&
      (task.AssignedToID as string[]).includes(employeeId)
  );

  const [state, dispatch] = useReducer(taskReducer, {
    tasks: assignedTasks,
    answers: {},
  });

  function updateAnswer(taskId: string, fieldId: string, value: string) {
    dispatch({ type: "answer", taskId, fieldId, value });
  }

  function submitTask(taskId: string) {
    dispatch({ type: "submit", taskId, completedDate: new Date().toISOString() });
  }

  return (
    <TasksContext.Provider value={{ ...state, updateAnswer, submitTask }}>
      {children}
    </TasksContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TasksContext);
  if (!context) throw new Error("useTasks must be used within TaskProvider");
  return context;
}
