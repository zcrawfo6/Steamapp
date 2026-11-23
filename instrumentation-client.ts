// Vercel BotID: runs the invisible challenge in the browser and attaches its proof to fetches on these paths.
// Every path listed here must also call checkBotId() on the server (see app/api/m and app/api/shots).
import { initBotId } from "botid/client/core";

initBotId({
  protect: [
    { path: "/api/m/*", method: "*" }, // proxy to the Modal recommender (costs compute per call)
    { path: "/api/shots", method: "GET" }, // fans out to the Steam store API
  ],
});
