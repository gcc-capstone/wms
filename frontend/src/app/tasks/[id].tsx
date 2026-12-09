import { useLocalSearchParams } from "expo-router";
import { useEffect, useState, type ComponentProps } from "react";
import { Button, Platform, ScrollView, StyleSheet, Text, View } from "react-native";

import { TaskChecklist } from "../../components/task-checklist";

type Task = {
  TaskID: string;
  TaskName: string;
  ProjectNo: string;
  taskChecklist: {
    formFields: ComponentProps<typeof TaskChecklist>["formFields"];
  };
};

export default function TaskDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <TaskPreview key={id} id={id} />;
}

function TaskPreview({ id }: { id: string }) {
  const [task, setTask] = useState<Task | null>(null);
  const [message, setMessage] = useState(
    Platform.OS === "web" ? "Loading task..." : "The mock task preview is only available on the web."
  );

  useEffect(() => {
    const controller = new AbortController();

    async function loadTask() {
      try {
        const response = await fetch("/message.txt", { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Could not load mock tasks (${response.status}).`);
        }

        const data: { tasks: Task[] } = await response.json();
        const taskId = id === "example" ? "275504" : id;
        const found = data.tasks.find((item) => item.TaskID === taskId);
        setTask(found ?? null);
        setMessage(found ? "" : "Task not found.");
      } catch (error) {
        if (!controller.signal.aborted) {
          setMessage(error instanceof Error ? error.message : "Could not load mock tasks.");
        }
      }
    }

    if (Platform.OS === "web") loadTask();
    return () => controller.abort();
  }, [id]);

  if (!task) {
    return (
      <View style={styles.container}>
        <Text>{message}</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text>Task ID: {task.TaskID}</Text>
      <Text style={styles.title}>{task.TaskName}</Text>
      <Text>Project: {task.ProjectNo}</Text>
      <TaskChecklist formFields={task.taskChecklist.formFields} />
      <Button title="Submit" disabled />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    gap: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
  },
});