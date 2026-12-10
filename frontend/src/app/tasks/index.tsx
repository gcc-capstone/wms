/* 
TODO: Replace the mock json data with the actual API call
  - replace json import with tasks stored in useState
  - fetch tasks from useEffect when the screen opens
  - Handle loading, failed requests, or empty results
*/
import { useState } from "react";
import { router } from "expo-router";
import { Button, FlatList, Text, View, Pressable } from "react-native";
import mockResponse from "../../../mock/message.json";

export default function TaskListScreen() {
  const [activeTab, setActiveTab] = useState<"myTasks" | "completed">(
    "myTasks"
  );

  // TODO: eventually this should pull from the backend API
  const tasks = mockResponse.tasks;

  const visibleTasks = tasks.filter((task) => {
    const isCompleted = Boolean(task.CompletedDate); // if a task has a completed date, it is completed

    // If we are on myTasks, filter for uncomplete, and vice versa
    return activeTab === "myTasks" ? !isCompleted : isCompleted;
  })

  return (
    // tells the container to fill the available screen space
    <View style={{ flex: 1, backgroundColor: "#f5f5f5" }}>
      <View style={{ flexDirection: "row" }}>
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
    </View>
  );
}