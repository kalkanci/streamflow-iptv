import React from 'react';
import { Tv, Layers } from 'lucide-react';

interface SidebarProps {
  groups: string[];
  selectedGroup: string;
  onSelectGroup: (group: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ groups, selectedGroup, onSelectGroup }) => {
  return (
    <div className="w-64 bg-slate-900 h-full flex flex-col border-r border-slate-800 pt-[30px]">
      <div className="p-4 flex items-center space-x-2 border-b border-slate-800">
        <Tv className="w-6 h-6 text-blue-500" />
        <h1 className="text-xl font-bold text-white">StreamFlow</h1>
      </div>
      <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
        <button
            onClick={() => onSelectGroup('All')}
            className={`w-full text-left px-4 py-3 rounded-lg flex items-center space-x-3 transition-colors ${
              selectedGroup === 'All'
                ? 'bg-blue-600 text-white'
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span className="truncate">All Channels</span>
        </button>
        {groups.map((group) => (
          <button
            key={group}
            onClick={() => onSelectGroup(group)}
            className={`w-full text-left px-4 py-3 rounded-lg flex items-center space-x-3 transition-colors ${
              selectedGroup === group
                ? 'bg-blue-600 text-white'
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span className="truncate">{group}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
