import { createContext, useContext, useState, type ReactNode } from "react";
import mockResponse from "../../mock/message.json";

type ChecklistField = {
  FormFieldID: string;
  SortOrder: string;
  label: string;
  type: string;
  required?: number;
  Required?: string;
  options?: { val: string; text: string }[];
};
type Task = Omit<
  (typeof mockResponse.tasks)[number],
  "CompletedDate" | "taskChecklist"
> & {
  CompletedDate: string | null;
  taskChecklist: {
    formFields: Record<string, ChecklistField | undefined> | ChecklistField[];
  };
};
type TaskAnswers = Record<string, Record<string, string>>;

type TasksContextValue = {
  tasks: Task[];
  answers: TaskAnswers;
  updateAnswer: (taskId: string, fieldId: string, value: string) => void;
};

const TasksContext = createContext<TasksContextValue | null>(null);

// Session-only state: navigation preserves it; a reload restores the mock data.
// Replace the initial data and submission action here when the API is connected.
export function TaskProvider({ children }: { children: ReactNode }) {
  const [tasks] = useState<Task[]>(mockResponse.tasks);
  const [answers, setAnswers] = useState<TaskAnswers>({});

  function updateAnswer(taskId: string, fieldId: string, value: string) {
    const task = tasks.find((item) => item.TaskID === taskId);
    if (!task || task.CompletedDate) return;

    setAnswers((previous) => ({
      ...previous,
      [taskId]: { ...previous[taskId], [fieldId]: value },
    }));
  }

  return (
    <TasksContext.Provider value={{ tasks, answers, updateAnswer }}>
      {children}
    </TasksContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TasksContext);
  if (!context) throw new Error("useTasks must be used within TaskProvider");
  return context;
}
