// Server-only: reject requests BotID classifies as bots. Locally (next dev) checkBotId always reports a human.
import { checkBotId } from "botid/server";

export async function blockBots(): Promise<Response | null> {
  const { isBot } = await checkBotId();
  return isBot ? Response.json({ error: "Access denied" }, { status: 403, headers: { "Cache-Control": "no-store" } }) : null;
}
