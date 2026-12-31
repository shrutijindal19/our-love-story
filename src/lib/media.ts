/**
 * Every photo and the background music of the scrapbook.
 * Replace a file here and it changes everywhere it is used.
 */
import couple1 from "@/assets/couple-1.jpg.asset.json";
import couple2 from "@/assets/couple-2.jpg.asset.json";
import couple3 from "@/assets/couple-3.jpg.asset.json";
import couple4 from "@/assets/couple-4.jpg.asset.json";
import couple5 from "@/assets/couple-5.jpg.asset.json";
import couple6 from "@/assets/couple-6.jpg.asset.json";
import music from "@/assets/romantic-instrumental.mp3.asset.json";

export const PHOTOS = {
  welcomeTop: couple1.url,
  welcomeBottom: couple3.url,
  passcodeCamera: couple2.url,
  finalPolaroid: couple4.url,
  memories: [couple1.url, couple2.url, couple3.url, couple4.url, couple5.url, couple6.url],
};

export const MUSIC_URL = music.url;
