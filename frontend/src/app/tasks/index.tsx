import { router } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";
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
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Assigned Tasks</Text>
      <Text>Signed in as: {user?.email}</Text>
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
      <Button title="Test credentials" onPress={testCredentials} />
      <Button title="Sign out" onPress={handleLogout} />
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