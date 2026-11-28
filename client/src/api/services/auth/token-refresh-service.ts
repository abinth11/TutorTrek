import axios from "axios";
import CONFIG_KEYS from "../../../config";

export const refreshTokenService = async (
  endpoint: string,
  refreshToken: string
) => {
  const response = await axios.post(
    `${CONFIG_KEYS.API_BASE_URL}/${endpoint}`,
    {
      refreshToken: `Bearer ${refreshToken}`,
    }
  );
  return response.data.accessToken;
};

