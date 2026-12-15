import { Button, StyleSheet, Text, View } from "react-native";
import { useAuth } from "../hooks/useAuth";

export default function LoginScreen() {
  const { login, user, isLoading } = useAuth();
  async function handleLogin() {
    try {
      await login();
    } catch (error) {
      console.error("Login failed:", error);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>WMS Mobile</Text>
      <Button title="Sign in" onPress={handleLogin} />
      <Text>{user ? `Welcome, ${user.name}` : "Not signed in"}</Text>    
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