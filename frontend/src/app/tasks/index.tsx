import { useState } from "react";
import { Button, Text, View } from "react-native";

export default function TaskListScreen() {
  const [activeTab, setActiveTab] = useState<"myTasks" | "completed">(
    "myTasks"
  );

  return (
    <View>
      <Text>Tasks</Text>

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
    </View>
  );
}