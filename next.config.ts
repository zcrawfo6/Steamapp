import type { NextConfig } from "next";
import { withBotId } from "botid/next/config";

const nextConfig: NextConfig = {
  /* config options here */
};

// withBotId adds the rewrites that proxy BotID's challenge script through this domain.
export default withBotId(nextConfig);
