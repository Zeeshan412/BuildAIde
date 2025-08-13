// controllers/auth.controller.ts
import { db } from "../../database/index.js";
import { authusers } from "@server/schema/schema.js"; 
import { IUserSignup, IUserSignin, IAuthTokens } from "@server/interfaces/auth/auth.interface.js"; 
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { eq } from "drizzle-orm";
import { Request, Response } from "express";

const JWT_SECRET = process.env.JWT_SECRET || "supersecret";
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || "refreshsecret";

// Generate tokens
const generateTokens = (userId: number): IAuthTokens => {
  const accessToken = jwt.sign({ userId }, JWT_SECRET, { expiresIn: "15m" });
  const refreshToken = jwt.sign({ userId }, JWT_REFRESH_SECRET, { expiresIn: "7d" });
  return { accessToken, refreshToken };
};

// Signup
// Signup
export const signup = async (req: Request, res: Response): Promise<void> => {
  try {
    const { fullName, phoneNumber, email, password }: IUserSignup = req.body;
    const existingUser = await db.select().from(authusers).where(eq(authusers.email, email));
    if (existingUser.length > 0) {
      res.status(400).json({ message: "Email already exists" });
      return;
    }
    const existingnmbr = await db.select().from(authusers).where(eq(authusers.phoneNumber, phoneNumber));
    if (existingnmbr.length > 0) {
      res.status(400).json({ message: "Number already exists" });
      return;
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const [newUser] = await db.insert(authusers).values({
      fullName,
      phoneNumber,
      email,
      passwordHash: hashedPassword,
    }).returning();
    const tokens = generateTokens(newUser.id);
    await db.update(authusers).set({ refreshToken: tokens.refreshToken }).where(eq(authusers.id, newUser.id));
    res.status(201).json({
      message: "Signup successful",
      user: { id: newUser.id, fullName, email },
      tokens,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: error instanceof Error ? error.message : "Unknown error",
      stack: process.env.NODE_ENV === "development" && error instanceof Error ? error.stack : undefined
    });
  }
};

// Signin
export const signin = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password }: IUserSignin = req.body;
    const [user] = await db.select().from(authusers).where(eq(authusers.email, email));
    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }
    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      res.status(400).json({ message: "Invalid credentials" });
      return;
    }
    const tokens = generateTokens(user.id);
    await db.update(authusers).set({ refreshToken: tokens.refreshToken }).where(eq(authusers.id, user.id));
    res.json({ message: "Signin successful", tokens });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: error instanceof Error ? error.message : "Unknown error",
      stack: process.env.NODE_ENV === "development" && error instanceof Error ? error.stack : undefined
    });
  }
};

// Refresh Token
export const refresh = async (req: Request, res: Response): Promise<void> => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      res.status(400).json({ message: "Refresh token required" });
      return;
    }
    const decoded = jwt.verify(refreshToken, JWT_REFRESH_SECRET) as { userId: number };
    const [user] = await db.select().from(authusers).where(eq(authusers.id, decoded.userId));
    if (!user || user.refreshToken !== refreshToken) {
      res.status(403).json({ message: "Invalid refresh token" });
      return;
    }
    const tokens = generateTokens(user.id);
    await db.update(authusers).set({ refreshToken: tokens.refreshToken }).where(eq(authusers.id, user.id));
    res.json(tokens);
  } catch (error) {
    console.error(error);
    res.status(401).json({
      message: error instanceof Error ? error.message : "Unauthorized",
      stack: process.env.NODE_ENV === "development" && error instanceof Error ? error.stack : undefined
    });
  }
};
