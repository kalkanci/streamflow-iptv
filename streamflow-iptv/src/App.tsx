import { useState, useEffect, useMemo } from 'react';
import { fetchPlaylist, DEFAULT_PLAYLIST_URL } from './services/iptv';
import type { Channel } from './services/iptv';
import { Sidebar } from './components/Sidebar';
import { ChannelList } from './components/ChannelList';
import { Player } from './components/Player';
import { Search, Settings, Loader2 } from 'lucide-react';

function App() {
  const [url, setUrl] = useState(DEFAULT_PLAYLIST_URL);
  const [channels, setChannels] = useState<Channel[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState('All');
  const [selectedChannel, setSelectedChannel] = useState<Channel | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  // removed unused state

  useEffect(() => {
    loadPlaylist();
  }, []);

  const loadPlaylist = async () => {
    setLoading(true);
    try {
      const data = await fetchPlaylist(url);
      setChannels(data);
      if (data.length > 0) {
          // Optional: Auto select first channel? No, let user choose.
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const groups = useMemo(() => {
    const g = new Set(channels.map(c => c.group));
    // Filter out empty or undefined groups if needed
    return Array.from(g).filter(Boolean).sort();
  }, [channels]);

  const filteredChannels = useMemo(() => {
    let result = channels;
    if (selectedGroup !== 'All') {
      result = result.filter(c => c.group === selectedGroup);
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(c => c.name.toLowerCase().includes(q));
    }
    return result;
  }, [channels, selectedGroup, searchQuery]);

  return (
    <div className="flex h-screen bg-slate-950 text-slate-200 font-sans overflow-hidden select-none">
       {/* Sidebar */}
       <Sidebar
          groups={groups}
          selectedGroup={selectedGroup}
          onSelectGroup={setSelectedGroup}
       />

       {/* Main Content Area */}
       <div className="flex flex-1 flex-col h-full overflow-hidden">
          {/* Top Bar (Draggable) */}
          <div className="h-[30px] w-full bg-slate-950 drag-region flex items-center justify-center pointer-events-none fixed top-0 left-0 right-0 z-50">
               {/* Title could go here if we weren't hiding it */}
          </div>

          <div className="flex flex-1 overflow-hidden mt-[0px]"> {/* Adjusted margin if needed */}
             {/* Channel List Pane */}
             <div className="w-80 h-full flex flex-col border-r border-slate-800 bg-slate-900">
                <div className="p-4 space-y-2 mt-[30px]"> {/* Add margin for top bar */}
                   <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-500" />
                      <input
                        type="text"
                        placeholder="Search channels..."
                        className="w-full bg-slate-800 border border-slate-700 rounded-md py-2 pl-9 pr-4 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all placeholder:text-slate-500"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                   </div>
                </div>
                {loading ? (
                    <div className="flex-1 flex items-center justify-center">
                        <Loader2 className="w-6 h-6 animate-spin text-blue-500" />
                    </div>
                ) : (
                    <ChannelList
                        channels={filteredChannels}
                        selectedChannel={selectedChannel}
                        onSelectChannel={setSelectedChannel}
                    />
                )}
             </div>

             {/* Player Pane */}
             <div className="flex-1 flex flex-col bg-black relative">
                {selectedChannel ? (
                    <div className="flex-1 flex flex-col h-full">
                        <div className="flex-1 bg-black flex items-center justify-center overflow-hidden">
                            <Player url={selectedChannel.url} />
                        </div>
                        <div className="p-4 bg-slate-900 border-t border-slate-800">
                            <h1 className="text-xl font-bold text-white flex items-center space-x-2">
                                {selectedChannel.logo && <img src={selectedChannel.logo} className="h-6 w-auto mr-2 rounded" />}
                                <span>{selectedChannel.name}</span>
                            </h1>
                            <p className="text-sm text-slate-400 mt-1">{selectedChannel.group}</p>
                        </div>
                    </div>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-slate-500 space-y-6">
                        <div className="p-6 rounded-full bg-slate-900/50 border border-slate-800">
                            <Settings className="w-12 h-12 text-slate-600" />
                        </div>
                        <div className="text-center space-y-2">
                             <h2 className="text-xl font-semibold text-slate-300">Welcome to StreamFlow</h2>
                             <p>Select a channel from the list to start watching.</p>
                        </div>

                        <div className="flex flex-col items-center space-y-2 p-4 bg-slate-900/50 rounded-lg border border-slate-800">
                            <label className="text-xs text-slate-400 uppercase tracking-wide font-semibold">Playlist URL</label>
                            <div className="flex items-center space-x-2">
                                <input
                                    type="text"
                                    value={url}
                                    onChange={(e) => setUrl(e.target.value)}
                                    className="bg-slate-950 border border-slate-700 px-3 py-2 rounded-md text-sm w-80 focus:outline-none focus:border-blue-500 transition-colors"
                                />
                                <button
                                    onClick={loadPlaylist}
                                    disabled={loading}
                                    className="bg-blue-600 px-4 py-2 rounded-md text-sm hover:bg-blue-500 transition-colors disabled:opacity-50 font-medium"
                                >
                                    {loading ? 'Loading...' : 'Load'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
             </div>
          </div>
       </div>
    </div>
  );
}

export default App;
