import { cache } from "react";
import { temple } from "@/content/temple";
import type { TempleConfig } from "@/content/types";

/**
 * The one place pages read content from. Swap the body for a CMS fetch later;
 * nothing else needs to change as long as it returns a TempleConfig.
 */
export const getTemple = cache(async (): Promise<TempleConfig> => temple);
