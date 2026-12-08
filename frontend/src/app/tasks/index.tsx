import { router } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

export default function TaskListScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Assigned Tasks</Text>
      <Text>Your assigned tasks will appear here.</Text>
      <Button
        title="Preview example task"
        onPress={() =>
          router.push({
            pathname: "/tasks/[id]",
            params: { id: "example" },
          })
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    gap: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "600",
  },
});