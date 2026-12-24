import dotenv from "dotenv";
import { Client, GatewayIntentBits, Partials } from "discord.js";
import eventHandler from "./handlers/main.js";

import initMongoose from "./init/mongoose.js";
import initValkey from "./init/valkey.js"
import initPlayer from "./init/player.js";
import initIgdb from "./init/igdb.js"

dotenv.config({ quiet: true });

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildMessageReactions,
    GatewayIntentBits.GuildVoiceStates,
    GatewayIntentBits.GuildMessagePolls,
    GatewayIntentBits.GuildPresences,
    GatewayIntentBits.GuildIntegrations,
    GatewayIntentBits.MessageContent,
  ],
  partials: [Partials.User, Partials.Reaction, Partials.Message],
});

(async () => {

  await initMongoose(client);
  await initValkey(client);
  await initPlayer(client);
  await initIgdb(client);

  eventHandler(client);
  client.login(process.env.DISCORD_TOKEN);
})();
