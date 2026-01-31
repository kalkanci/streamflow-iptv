import { fetchPlaylist } from '../src/services/iptv';

const run = async () => {
  console.log("Fetching playlist...");
  try {
    // Testing with a smaller list or the TR one
    const channels = await fetchPlaylist('https://iptv-org.github.io/iptv/countries/tr.m3u');
    console.log(`Found ${channels.length} channels.`);
    if (channels.length > 0) {
      console.log("First channel:", channels[0]);
    }
  } catch (e) {
    console.error("Error:", e);
  }
};

run();
