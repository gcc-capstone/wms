import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Login" }} />
      <Stack.Screen name="tasks/index" options={{ title: "Assigned Tasks" }} />
      <Stack.Screen name="tasks/[id]" options={{ title: "Task Details" }} />
    </Stack>
  );
}