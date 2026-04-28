import bcrypt from "bcryptjs";
import { createToken } from "../utils/createToken.js";
import { createUser, findUserByEmail, normalizeUser } from "../config/db.js";

function buildAuthResponse(user) {
  return {
    token: createToken(user),
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  };
}

export async function register(req, res) {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "Name, email, and password are required." });
  }

  const existingUser = await findUserByEmail(email);
  if (existingUser) {
    return res.status(409).json({ message: "An account with this email already exists." });
  }

  const user = await createUser({
    name,
    email,
    password,
    role: "student"
  });

  res.status(201).json(buildAuthResponse(user));
}

export async function login(req, res) {
  const { email, password } = req.body;
  const user = await findUserByEmail(email);

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: "Invalid email or password." });
  }

  res.json(buildAuthResponse(user));
}

export async function getMe(req, res) {
  res.json({ user: normalizeUser(req.user) });
}
