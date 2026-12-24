import igdb from "../utils/authenticators/igdb.js";

const init = async () => {
  if (!process.env.IGDB_CLIENT_ID || !process.env.IGDB_CLIENT_SECRET) {
    console.log(`Missing IGDB credentials, skipping authentication!`);
  } else {
    await igdb.getToken();
  }
};

export default init;
