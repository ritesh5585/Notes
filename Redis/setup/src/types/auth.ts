export type User = {
  id: number;
  email: string;
};

export type RegistrationInput = {
  email: string;
  password: string;
};

export type RefreshTokenInput = {
  refreshToken: string;
};
