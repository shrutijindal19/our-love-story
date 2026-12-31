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
  // Page 1: three Polaroids above the title and three below.
  welcomeTop: [couple1.url, couple2.url, couple5.url],
  welcomeBottom: [couple3.url, couple4.url, couple6.url],
  // Page 3: the photo inside the heart frame.
  passcodeHeart: couple2.url,
  finalPolaroid: couple4.url,
  memories: [couple1.url, couple2.url, couple3.url, couple4.url, couple5.url, couple6.url],
};

export const MUSIC_URL = music.url;
