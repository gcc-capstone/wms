import type mockResponse from "../../mock/message.json";

type ChecklistField = {
  FormFieldID: string;
  SortOrder: string;
  label: string;
  type: string;
  required?: number;
  Required?: string;
  options?: { val: string; text: string }[];
};
export type Task = Omit<
  (typeof mockResponse.tasks)[number],
  "CompletedDate" | "taskChecklist"
> & {
  CompletedDate: string | null;
  taskChecklist: {
    formFields: Record<string, ChecklistField | undefined> | ChecklistField[];
  };
};

export type TaskState = {
  tasks: Task[];
  answers: Record<string, Record<string, string>>;
};

type TaskAction =
  | { type: "answer"; taskId: string; fieldId: string; value: string }
  | { type: "submit"; taskId: string; completedDate: string };

export function taskFields(task: Task) {
  return Object.values(task.taskChecklist.formFields)
    .filter((field) => field !== undefined)
    .sort((a, b) => Number(a.SortOrder) - Number(b.SortOrder));
}

export function isRequiredField(field: ChecklistField) {
  return field.required === 1 || field.Required === "1";
}

export function hasMissingRequiredAnswers(task: Task, answers: Record<string, string>) {
  return taskFields(task).some(
    (field) =>
      isRequiredField(field) &&
      !answers[field.FormFieldID]?.trim(),
  );
}

// Guard transitions here as well as in the UI, including repeated submissions.
export function taskReducer(state: TaskState, action: TaskAction): TaskState {
  const task = state.tasks.find((item) => item.TaskID === action.taskId);
  if (!task || task.CompletedDate) return state;
  const answers = state.answers[task.TaskID] ?? {};

  if (action.type === "answer") {
    if (!taskFields(task).some((field) => field.FormFieldID === action.fieldId)) {
      return state;
    }
    return {
      ...state,
      answers: {
        ...state.answers,
        [task.TaskID]: { ...answers, [action.fieldId]: action.value },
      },
    };
  }

  if (hasMissingRequiredAnswers(task, answers)) return state;
  return {
    ...state,
    tasks: state.tasks.map((item) =>
      item.TaskID === task.TaskID
        ? { ...item, CompletedDate: action.completedDate }
        : item,
    ),
  };
}
