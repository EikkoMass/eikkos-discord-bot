import valkey from "../utils/authenticators/valkey.js";

const init = async (client) => {
  try {
    if (!process.env.VALKEY_HOST || !process.env.VALKEY_PORT)
      throw new Error("Missing Valkey host/port, required to use the bot");

    let valkeyRes = await valkey.actions.connect();

    if (valkeyRes.success) {
      console.log("Connected to Valkey");
    } else {
      throw new Error(`Failed to connect to Valkey: ${valkeyRes.error}`);
    }
  } catch (e) {
    console.log(e);
  }
}

export default init;
