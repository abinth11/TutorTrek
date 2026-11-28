import jwtDecode, { JwtPayload } from "jwt-decode";

interface Payload {
  email: string;
  Id: string;
  role: string;
}
interface DecodedToken extends JwtPayload {
  exp: number;
  iat: number;
  payload: Payload;
}

const decodeJwtToken = (jwtToken: string): DecodedToken | null => {
  if (!jwtToken || typeof jwtToken !== "string" || jwtToken.split(".").length !== 3) {
    return null;
  }
  try {
    return jwtDecode<DecodedToken>(jwtToken);
  } catch {
    return null;
  }
};

export default decodeJwtToken;
