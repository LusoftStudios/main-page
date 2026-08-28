import { siteConfig } from "@/lib/site-config";

export const FOUNDER_PHOTO_PATH = "/team/luis.jpg";

export function getFounderImageUrl(): string {
  return `${siteConfig.url}${FOUNDER_PHOTO_PATH}`;
}
