import { Request, Response } from "express";
import { registerDto, loginDto } from "../dto/auth.dto";
import { registerUser, loginUser } from "../Services/auth.service";

export const register = async (req: Request, res: Response) => {
  try {
    const data = registerDto.parse(req.body);
    const user = await registerUser(data.name, data.email, data.password);

    res.status(201).json({ message: "User registered", user });
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const data = loginDto.parse(req.body);
    const { token, user } = await loginUser(data.email, data.password);

    // still set cookie
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax"
    });

    // 🔹 ALSO return token in JSON for testing
    res.status(200).json({ message: "Login successful", user, token });
  } catch (err: any) {
    res.status(401).json({ error: err.message });
  }
};
