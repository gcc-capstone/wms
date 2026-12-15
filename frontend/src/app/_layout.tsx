import { Stack } from "expo-router";
import { Auth0Provider } from "react-native-auth0";
import { useAuth } from "../hooks/useAuth";
import { authConfig } from "../config/auth";
import { TaskProvider } from "../hooks/use-tasks";

function RootNavigator() {
  const { user, isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return null;
  }
  return (
    <TaskProvider key={user?.sub ?? "signed-out"}>
    <Stack>
      <Stack.Protected guard={!isAuthenticated}>
        <Stack.Screen name="index" options={{ title: "Login" }} />
      </Stack.Protected>

      <Stack.Protected guard={isAuthenticated}>
        <Stack.Screen name="tasks/index" options={{ title: "Assigned Tasks" }} />
        <Stack.Screen name="tasks/[id]" options={{ title: "Task Details" }} />
      </Stack.Protected>
    </Stack>
    </TaskProvider>
  );
}

export default function RootLayout() {
  {/*provider manages shared authentication state, don't need to pass user information or credentials between screens*/}
  return (
    <Auth0Provider
      domain={authConfig.domain}
      clientId={authConfig.clientId}
    >
      <RootNavigator />
    </Auth0Provider>
  );
}