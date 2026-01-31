import React from 'react';
import type { Channel } from '../services/iptv';
import { Play } from 'lucide-react';

interface ChannelListProps {
  channels: Channel[];
  selectedChannel: Channel | null;
  onSelectChannel: (channel: Channel) => void;
}

export const ChannelList: React.FC<ChannelListProps> = ({ channels, selectedChannel, onSelectChannel }) => {
  return (
    <div className="flex flex-col h-full bg-slate-900 border-r border-slate-800 pt-[30px]">
        <div className="p-4 border-b border-slate-800 bg-slate-900 sticky top-0 z-10">
            <h2 className="text-white font-semibold text-sm uppercase tracking-wider text-slate-400">{channels.length} Channels</h2>
        </div>
      <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
        {channels.map((channel) => (
          <button
            key={channel.id}
            onClick={() => onSelectChannel(channel)}
            className={`w-full text-left p-2 rounded-md flex items-center space-x-3 transition-all duration-200 group ${
              selectedChannel?.id === channel.id
                ? 'bg-blue-600 shadow-md transform scale-[1.02]'
                : 'hover:bg-slate-800'
            }`}
          >
            <div className="w-10 h-10 bg-slate-950 rounded flex items-center justify-center overflow-hidden flex-shrink-0 border border-slate-800">
               {channel.logo ? (
                   <img src={channel.logo} alt={channel.name} className="w-full h-full object-contain" onError={(e) => (e.currentTarget.style.display = 'none')} />
               ) : (
                   <Play className="w-4 h-4 text-slate-600" />
               )}
            </div>
            <span className={`truncate text-sm font-medium ${selectedChannel?.id === channel.id ? 'text-white' : 'text-slate-300 group-hover:text-white'}`}>
                {channel.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};
