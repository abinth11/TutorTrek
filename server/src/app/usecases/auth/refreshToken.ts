import HttpStatusCodes from '../../../constants/HttpStatusCodes';
import AppError from '../../../utils/appError';
import { RefreshTokenDbInterface } from '../../repositories/refreshTokenDBRepository';
import { AuthServiceInterface } from '../../services/authServicesInterface';

export const refreshTokenU = async (
  refreshToken: string,
  refreshDbRepository: ReturnType<RefreshTokenDbInterface>,
  authService: ReturnType<AuthServiceInterface>
) => {
  if (!refreshToken) {
    throw new AppError('Refresh token not found', HttpStatusCodes.NOT_FOUND);
  }
  const existingToken = await refreshDbRepository.findRefreshToken(
    refreshToken
  );

  if (!existingToken) {
    throw new AppError(
      'Refresh token not exists',
      HttpStatusCodes.UNAUTHORIZED
    );
  }
  const expirationDate = new Date(existingToken.expiresAt);
  if (new Date() > expirationDate) {
    throw new AppError(
      'Refresh token has expired',
      HttpStatusCodes.UNAUTHORIZED
    );
  }
  let decoded: any;
  try {
    decoded = authService.verifyRefreshToken(existingToken.token);
  } catch {
    throw new AppError(
      'Invalid or expired refresh token',
      HttpStatusCodes.UNAUTHORIZED
    );
  }
  const payload = {
    Id: decoded?.payload?.Id || '',
    email: decoded?.payload?.email || '',
    role: decoded?.payload?.role || ''
  };
  if (!payload.Id || !payload.role) {
    throw new AppError(
      'Invalid refresh token payload',
      HttpStatusCodes.UNAUTHORIZED
    );
  }
  const accessToken = authService.generateToken(payload);

  return accessToken;
};
