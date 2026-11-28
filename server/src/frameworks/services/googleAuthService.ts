import { OAuth2Client } from 'google-auth-library';
import configKeys from '../../config';
import AppError from '../../utils/appError';
import HttpStatusCodes from '../../constants/HttpStatusCodes';
const client = new OAuth2Client(configKeys.GOOGLE_CLIENT_ID);

export const googleAuthService = () => {
  const verify = async (token: string) => {
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: configKeys.GOOGLE_CLIENT_ID
    });
    const payload = ticket.getPayload();
    if (!payload?.email || !payload?.email_verified) {
      throw new AppError(
        'Google account email is missing or not verified',
        HttpStatusCodes.UNAUTHORIZED
      );
    }

    return {
      firstName: payload.given_name || payload.name || 'User',
      lastName: payload.family_name || payload.name || '',
      email: payload.email.toLowerCase(),
      profilePic: {
        url: payload.picture || '',
        name: payload.given_name || 'avatar'
      },
      isGoogleUser: true
    };
  };

  return {
    verify
  };
};

export type GoogleAuthService = typeof googleAuthService;
