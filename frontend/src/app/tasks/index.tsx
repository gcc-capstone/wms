import { useState } from "react";
import { router } from "expo-router";
import { Button, FlatList, Text, View, Pressable } from "react-native";
import { useTasks } from "../../hooks/use-tasks";
import { useAuth } from "../../hooks/useAuth";

export default function TaskListScreen() {
  const { logout, user, getAccessToken } = useAuth();
  async function handleLogout() {
    try {
      await logout();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  }
  async function testCredentials() {
    try {
      const token = await getAccessToken();
      console.log("Has access token:", !!token);
    } catch (error) {
      console.error("Failed to retrieve token:", error);
    }
  }
  const [activeTab, setActiveTab] = useState<"myTasks" | "completed">(
    "myTasks"
  );

  const { tasks } = useTasks();

  const visibleTasks = tasks.filter((task) => {
    const isCompleted = Boolean(task.CompletedDate); // if a task has a completed date, it is completed

    // If we are on myTasks, filter for uncomplete, and vice versa
    return activeTab === "myTasks" ? !isCompleted : isCompleted;
  })

  return (
    // tells the container to fill the available screen space
    <View style={{ flex: 1, backgroundColor: "#f5f5f5" }}>
      <View style={{ flexDirection: "row" }}>
        <Text>Signed in as: {user?.email}</Text>
        <Button
          title="My Tasks"
          onPress={() => setActiveTab("myTasks")}
          disabled={activeTab === "myTasks"}
        />
        <Button
          title="Completed"
          onPress={() => setActiveTab("completed")}
          disabled={activeTab === "completed"}
        />
      </View>
      <FlatList
        data={visibleTasks}
        keyExtractor={(task) => task.TaskID}
        renderItem={({ item }) => (
          <Pressable
            accessibilityRole="button"
            onPress={() => {
                router.push({
                  pathname: "/tasks/[id]",
                  params: { id: item.TaskID },
                });
              }
            }
            style={{
              padding: 16,
              marginHorizontal: 16,
              marginBottom: 12,
              backgroundColor: "white",
              borderWidth: 1,
              borderColor: "#dddddd",
              borderRadius: 12,
            }}
          >
            <Text>{item.TaskName}</Text>
          </Pressable>
        )}
        ListEmptyComponent={<Text>No tasks to show.</Text>}
      />
      <Button title="Test credentials" onPress={testCredentials} />
      <Button title="Sign out" onPress={handleLogout} />
    </View>
    
  );
}