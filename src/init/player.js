import { Player } from "discord-player";
import { DefaultExtractors } from "@discord-player/extractor";
import { YoutubeExtractor } from "discord-player-youtubei";
//import { YoutubeSabrExtractor as YoutubeExtractor } from "discord-player-googlevideo";
import { TTSExtractor } from "discord-player-tts";
import loadPlayerEvents from "../utils/importers/loadPlayerEvents.js";

const init = async (client) => {
  const player = new Player(client);

  await player.extractors.register(YoutubeExtractor, {
    authentication: process.env.YT_CREDENTIAL,
  });

  await player.extractors.register(TTSExtractor);

  await player.extractors.loadMulti(DefaultExtractors);
  await loadPlayerEvents(player.events);
}

export default init;
