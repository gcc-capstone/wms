import { useAuth0 } from "react-native-auth0";

export function useAuth() {
  const {
    user,
    isLoading,
    authorize,
    clearSession,
    getCredentials,
  } = useAuth0();

  async function login() {
    await authorize({
      scope: "openid profile email offline_access",
    });
  }

  async function logout() {
    await clearSession();
  }

  async function getAccessToken() {
    const credentials = await getCredentials();

    if (!credentials?.accessToken) {
      throw new Error("No access token available");
    }

    return credentials.accessToken;
  }

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    logout,
    getAccessToken,
  };
}