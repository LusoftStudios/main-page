import fs from "fs";
import path from "path";
import { siteConfig } from "@/lib/site-config";

const PHOTO_PATH = path.join(process.cwd(), "public/team/luis.jpg");

export function getFounderImageUrl(): string | undefined {
  if (fs.existsSync(PHOTO_PATH)) {
    return `${siteConfig.url}/team/luis.jpg`;
  }
  return undefined;
}

export function hasFounderPhoto(): boolean {
  return fs.existsSync(PHOTO_PATH);
}
