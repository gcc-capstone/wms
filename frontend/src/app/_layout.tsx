import { Stack } from "expo-router";
import { Auth0Provider } from "react-native-auth0";
import { authConfig } from "../config/auth";

export default function RootLayout() {
  return (
    <Auth0Provider
      domain={authConfig.domain}
      clientId={authConfig.clientId}
    >
      <Stack>
        <Stack.Screen name="index" options={{ title: "Login" }} />
        <Stack.Screen name="tasks/index" options={{ title: "Assigned Tasks" }} />
        <Stack.Screen name="tasks/[id]" options={{ title: "Task Details" }} />
      </Stack>
    </Auth0Provider>
  );
}