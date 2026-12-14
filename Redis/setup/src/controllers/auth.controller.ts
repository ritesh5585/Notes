import type { RequestHandler } from "express";
import {
  EmailAlreadyRegisteredError,
  findUser,
  login,
  logout,
  refresh,
  register,
} from "../services/auth.service";
import {
  isLoginInput,
  isRefreshTokenInput,
  isRegistrationInput,
} from "../validators/auth.validator";

export const registerUser: RequestHandler = async (request, response, next) => {
  if (!isRegistrationInput(request.body)) {
    response.status(400).json({
      error: "A valid email and a password of at least 8 characters are required",
    });
    return;
  }

  try {
    response.status(201).json(
      await register(request.body.email, request.body.password),
    );
  } catch (error) {
    if (error instanceof EmailAlreadyRegisteredError) {
      response.status(409).json({ error: "Email is already registered" });
      return;
    }
    next(error);
  }
};

export const loginUser: RequestHandler = async (request, response, next) => {
  if (!isLoginInput(request.body)) {
    response.status(400).json({ error: "A valid email and password are required" });
    return;
  }

  try {
    const session = await login(request.body.email, request.body.password);
    if (!session) {
      response.status(401).json({ error: "Invalid email or password" });
      return;
    }
    response.json(session);
  } catch (error) {
    next(error);
  }
};

export const refreshTokens: RequestHandler = async (request, response, next) => {
  if (!isRefreshTokenInput(request.body)) {
    response.status(400).json({ error: "Refresh token is required" });
    return;
  }

  try {
    const session = await refresh(request.body.refreshToken);
    if (!session) {
      response.status(401).json({ error: "Invalid or expired refresh token" });
      return;
    }
    response.json(session);
  } catch (error) {
    next(error);
  }
};

export const logoutUser: RequestHandler = async (request, response, next) => {
  if (!isRefreshTokenInput(request.body)) {
    response.status(400).json({ error: "Refresh token is required" });
    return;
  }

  try {
    await logout(request.body.refreshToken);
    response.status(204).end();
  } catch (error) {
    next(error);
  }
};

export const currentUser: RequestHandler = async (request, response, next) => {
  if (typeof request.userId !== "number") {
    response.status(401).json({ error: "Authentication required" });
    return;
  }

  try {
    const user = await findUser(request.userId);
    if (!user) {
      response.status(404).json({ error: "User not found" });
      return;
    }
    response.json({ user });
  } catch (error) {
    next(error);
  }
};
