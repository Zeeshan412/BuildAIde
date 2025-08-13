// types/user.interface.ts
export interface IUser {
  id: number;
  fullName: string;
  phoneNumber: string;
  email: string;
  passwordHash: string;
  refreshToken?: string;
  createdAt: Date;
}

export interface IUserSignup {
  fullName: string;
  phoneNumber: string;
  email: string;
  password: string;
}

export interface IUserSignin {
  email: string;
  password: string;
}

export interface IAuthTokens {
  accessToken: string;
  refreshToken: string;
}
