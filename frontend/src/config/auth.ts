import { Platform } from "react-native";

{/*need two different IDs based on which we're testing on*/}
export const authConfig = {
  domain: "dev-ki7vriminb3xqys1.us.auth0.com",
  clientId:
    Platform.OS === "web"
      ? "J4cSAh22NrQGlelRQwC9DebxpGjuD5SU"
      : "IfRtcug1L3J9pgERPwOIZzWSYaCUh7Nb",
};