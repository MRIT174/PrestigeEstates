"use server";

import { collections, dbConnect } from "@/lib/dbConnect";
import { ObjectId } from "mongodb";

export const getProperties = async () => {
  const col = await dbConnect(collections.PROPERTIES);
  const data = await col.find().toArray();

  return data.map(item => ({
    ...item,
    _id: item._id.toString(),
  }));
};

export const getSingleProperty = async (id) => {
  if (!id || id.length !== 24) return null;

  const col = await dbConnect(collections.PROPERTIES);
  const item = await col.findOne({ _id: new ObjectId(id) });

  if (!item) return null;

  return {
    ...item,
    _id: item._id.toString(),
  };
};
