import { useState } from "react";
import { Button, FlatList, Text, View } from "react-native";
import mockResponse from "../../../mock/message.json";

export default function TaskListScreen() {
  const [activeTab, setActiveTab] = useState<"myTasks" | "completed">(
    "myTasks"
  );

  // TODO: eventually this should pull from the backend API
  const tasks = mockResponse.tasks;

  return (
    // tells the container to fill the available screen space
    <View style={{ flex: 1 }}> 
      <Text>Tasks</Text>
      <Text>Loaded {tasks.length} tasks</Text>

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

      <Text>
        {activeTab === "myTasks" ? "Showing my tasks" : "Showing completed tasks"}
      </Text>
      <FlatList
        data={tasks}
        keyExtractor={(task) => task.TaskID}
        renderItem={({ item }) => (
          <Text>{item.TaskName}</Text>
        )}
      />
    </View>
  );
}