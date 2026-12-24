import mongoose from "mongoose";

const init = async (client) => {
  try {
    if (!process.env.MONGODB_URI)
      throw new Error("Missing MongoDB URI, required to use the bot");

    await mongoose.connect(process.env.MONGODB_URI);

    console.log("Connected to MongoDB");
  } catch (e) {
    console.log(e);
  }
}

export default init;
