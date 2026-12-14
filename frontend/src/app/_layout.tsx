import { Stack } from "expo-router";
import { TaskProvider } from "../hooks/use-tasks";

export default function RootLayout() {
  return (
    <TaskProvider>
    <Stack>
      <Stack.Screen name="index" options={{ title: "Login" }} />
      <Stack.Screen name="tasks/index" options={{ title: "Assigned Tasks" }} />
      <Stack.Screen name="tasks/[id]" options={{ title: "Task Details" }} />
    </Stack>
    </TaskProvider>
  );
}