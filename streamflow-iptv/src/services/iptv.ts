import axios from 'axios';

export interface Channel {
  id: string;
  name: string;
  logo: string;
  group: string;
  url: string;
}

export const DEFAULT_PLAYLIST_URL = 'https://iptv-org.github.io/iptv/index.m3u';

export const fetchPlaylist = async (url: string): Promise<Channel[]> => {
  try {
    const response = await axios.get(url);
    const data = response.data;
    return parseM3U(data);
  } catch (error) {
    console.error("Error fetching playlist:", error);
    throw error;
  }
};

export const parseM3U = (content: string): Channel[] => {
  const lines = content.split('\n');
  const channels: Channel[] = [];
  let currentChannel: Partial<Channel> = {};

  lines.forEach((line) => {
    line = line.trim();
    if (line.startsWith('#EXTINF:')) {
      const info = line.substring(8);
      // Basic parsing, can be improved with regex for attributes
      const nameParts = info.split(',');
      const name = nameParts[nameParts.length - 1].trim();

      const logoMatch = info.match(/tvg-logo="([^"]*)"/);
      const groupMatch = info.match(/group-title="([^"]*)"/);
      // generated ID if not present
      const idMatch = info.match(/tvg-id="([^"]*)"/);

      currentChannel = {
        name: name,
        logo: logoMatch ? logoMatch[1] : '',
        group: groupMatch ? groupMatch[1] : 'Other',
        id: idMatch ? idMatch[1] : Math.random().toString(36).substr(2, 9)
      };
    } else if (line.startsWith('http') || line.startsWith('rtmp') || line.startsWith('rtsp')) {
      if (currentChannel.name) {
        currentChannel.url = line;
        // Ensure we have a unique ID
        if (!currentChannel.id) {
            currentChannel.id = Math.random().toString(36).substr(2, 9);
        }
        channels.push(currentChannel as Channel);
        currentChannel = {};
      }
    }
  });

  return channels;
};
