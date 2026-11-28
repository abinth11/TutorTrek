import HttpStatusCodes from '../../../constants/HttpStatusCodes';
import { StudentInterface } from '../../../types/studentInterface';
import AppError from '../../../utils/appError';
import { StudentsDbInterface } from '../../repositories/studentDbRepository';
import { AuthServiceInterface } from '../../services/authServicesInterface';
import { StudentRegisterInterface } from '../../../types/studentRegisterInterface';
import { GoogleAuthServiceInterface } from '../../../app/services/googleAuthServicesInterface';
import { RefreshTokenDbInterface } from '../../../app/repositories/refreshTokenDBRepository';
export const studentRegister = async (
  student: StudentRegisterInterface,
  studentRepository: ReturnType<StudentsDbInterface>,
  refreshTokenRepository: ReturnType<RefreshTokenDbInterface>,
  authService: ReturnType<AuthServiceInterface>
) => {
  student.email = student?.email?.toLowerCase();
  const isEmailAlreadyRegistered = await studentRepository.getStudentByEmail(
    student.email
  );
  if (isEmailAlreadyRegistered) {
    throw new AppError(
      'User with same email already exists...!',
      HttpStatusCodes.CONFLICT
    );
  }
  if (student.password) {
    student.password = await authService.hashPassword(student.password);
  }
  if (student.interests) {
    const interests: Array<string> = [];
    student.interests.map((interest: any) => interests.push(interest.label));
    student.interests = interests;
  }

  const { _id: studentId, email } = await studentRepository.addStudent(student);
  const payload = {
    Id: studentId,
    email,
    role: 'student'
  };
  const accessToken = authService.generateToken(payload);
  const refreshToken = authService.generateRefreshToken(payload);
  const expirationDate =
    authService.decodedTokenAndReturnExpireDate(refreshToken);
  await refreshTokenRepository.saveRefreshToken(
    studentId,
    refreshToken,
    expirationDate
  );
  return { accessToken, refreshToken };
};

export const studentLogin = async (
  email: string,
  password: string,
  studentRepository: ReturnType<StudentsDbInterface>,
  refreshTokenRepository: ReturnType<RefreshTokenDbInterface>,
  authService: ReturnType<AuthServiceInterface>
) => {
  const student: StudentInterface | null =
    await studentRepository.getStudentByEmail(email?.toLowerCase());
  if (!student) {
    throw new AppError("this user doesn't exist", HttpStatusCodes.NOT_FOUND);
  }
  if (student.isBlocked) {
    throw new AppError(
      'Your account has been blocked. Please contact support.',
      HttpStatusCodes.FORBIDDEN
    );
  }
  if (!student.password) {
    throw new AppError(
      'Please sign in with Google for this account',
      HttpStatusCodes.BAD_REQUEST
    );
  }
  const isPasswordCorrect = await authService.comparePassword(
    password,
    student.password
  );
  if (!isPasswordCorrect) {
    throw new AppError(
      'Sorry, your password is incorrect. Please try again',
      HttpStatusCodes.UNAUTHORIZED
    );
  }
  const payload = {
    Id: student._id,
    email: student.email,
    role: 'student'
  };
  await refreshTokenRepository.deleteRefreshToken(student._id);
  const accessToken = authService.generateToken(payload);
  const refreshToken = authService.generateRefreshToken(payload);
  const expirationDate =
    authService.decodedTokenAndReturnExpireDate(refreshToken);
  await refreshTokenRepository.saveRefreshToken(
    student._id,
    refreshToken,
    expirationDate
  );

  return { accessToken, refreshToken };
};

export const signInWithGoogle = async (
  credential: string,
  googleAuthService: ReturnType<GoogleAuthServiceInterface>,
  studentRepository: ReturnType<StudentsDbInterface>,
  refreshTokenRepository: ReturnType<RefreshTokenDbInterface>,
  authService: ReturnType<AuthServiceInterface>
) => {
  const user = await googleAuthService.verify(credential);
  const isUserExist = await studentRepository.getStudentByEmail(user.email);
  if (isUserExist) {
    if (isUserExist.isBlocked) {
      throw new AppError(
        'Your account has been blocked. Please contact support.',
        HttpStatusCodes.FORBIDDEN
      );
    }
    const payload = {
      Id: isUserExist._id,
      email: isUserExist.email,
      role: 'student'
    };
    await refreshTokenRepository.deleteRefreshToken(isUserExist._id);
    const accessToken = authService.generateToken(payload);
    const refreshToken = authService.generateRefreshToken(payload);
    const expirationDate =
      authService.decodedTokenAndReturnExpireDate(refreshToken);
    await refreshTokenRepository.saveRefreshToken(
      isUserExist._id,
      refreshToken,
      expirationDate
    );
    return { accessToken, refreshToken };
  } else {
    const { _id: userId, email } = await studentRepository.addStudent(user);
    const payload = { Id: userId, email, role: 'student' };
    const accessToken = authService.generateToken(payload);
    const refreshToken = authService.generateRefreshToken(payload);
    const expirationDate =
      authService.decodedTokenAndReturnExpireDate(refreshToken);
    await refreshTokenRepository.saveRefreshToken(
      userId,
      refreshToken,
      expirationDate
    );
    return { accessToken, refreshToken };
  }
};
