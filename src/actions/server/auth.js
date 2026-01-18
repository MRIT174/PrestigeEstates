"use server";

import { dbConnect, collections } from "@/lib/dbConnect";
import bcrypt from "bcryptjs";

export const postUser = async ({ name, email, password }) => {
  try {
    const usersCol = await dbConnect(collections.USERS);

    const exist = await usersCol.findOne({ email });
    if (exist) return { acknowledged: false, error: "User already exists" };

    const hashed = await bcrypt.hash(password, 14);

    const newUser = { name, email, password: hashed, role: "user", provider: "credentials" };
    const result = await usersCol.insertOne(newUser);

    return { acknowledged: true, insertedId: result.insertedId.toString() };
  } catch (err) {
    console.error(err);
    return { acknowledged: false, error: err.message };
  }
};

export const loginUser = async ({ email, password }) => {
  try {
    const usersCol = await dbConnect(collections.USERS);

    const user = await usersCol.findOne({ email });
    if (!user) return null;

    const isMatched = await bcrypt.compare(password, user.password);
    if (!isMatched) return null;

    return user;
  } catch (err) {
    console.error(err);
    return null;
  }
};
