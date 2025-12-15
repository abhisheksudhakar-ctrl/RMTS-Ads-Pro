import React from 'react';
import { Menu, Bell, HelpCircle, Settings, Grid, Search, ChevronDown } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-4 fixed w-full top-0 z-50">
      <div className="flex items-center space-x-4">
        <Menu className="w-6 h-6 text-gray-600 cursor-pointer hover:bg-gray-100 rounded p-0.5" />
        <div className="flex items-center space-x-2">
            <div className="w-8 h-8">
               {/* Simple Google-ish Logo Placeholder */}
               <svg viewBox="0 0 48 48" className="w-full h-full">
                 <path fill="#4285F4" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                 <path fill="#34A853" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                 <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                 <path fill="#EA4335" d="M24 48c6.48 0 11.95-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
               </svg>
            </div>
            <span className="text-gray-600 text-lg font-medium">Ads</span>
        </div>
      </div>
      
      <div className="flex-1 max-w-2xl mx-8 relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input 
            type="text" 
            className="block w-full pl-10 pr-3 py-2 border border-transparent rounded-lg leading-5 bg-gray-100 text-gray-900 placeholder-gray-500 focus:outline-none focus:bg-white focus:border-gray-300 focus:ring-0 sm:text-sm transition duration-150 ease-in-out" 
            placeholder="Search within account"
        />
      </div>

      <div className="flex items-center space-x-6 text-gray-600">
        <div className="flex items-center space-x-1 text-sm cursor-pointer hover:bg-gray-50 p-1 rounded">
            <span>Appearance: Light</span>
        </div>
        <HelpCircle className="w-5 h-5 cursor-pointer" />
        <Bell className="w-5 h-5 cursor-pointer" />
        <Grid className="w-5 h-5 cursor-pointer" />
        <div className="h-8 w-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-medium cursor-pointer">
            A
        </div>
        <span className="text-xs text-gray-500">123-456-7890</span>
      </div>
    </header>
  );
};

interface SidebarProps {
    currentView?: string;
    onNavigate?: (view: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView = 'Campaigns', onNavigate }) => {
    const items = [
        { label: 'Overview' },
        { label: 'Recommendations' },
        { label: 'Insights and reports' },
        { label: 'Campaigns' },
        { label: 'Ad groups' },
        { label: 'Ads & assets' },
        { label: 'Landing pages' },
        { label: 'Keywords' },
        { label: 'Audiences' },
        { label: 'Content' },
        { label: 'Settings' },
    ];

    return (
        <aside className="w-60 bg-gray-50 border-r border-gray-200 fixed left-0 top-16 bottom-0 overflow-y-auto hidden lg:block z-40">
            <div className="p-4 border-b border-gray-200">
               <div className="flex items-center justify-between text-sm font-medium text-gray-700 cursor-pointer">
                   <span>Demo Account</span>
                   <ChevronDown className="w-4 h-4" />
               </div>
            </div>
            <nav className="py-2">
                {items.map((item, idx) => (
                    <div 
                        key={idx}
                        onClick={() => onNavigate && onNavigate(item.label)}
                        className={`px-4 py-3 text-sm flex items-center cursor-pointer border-l-4 ${currentView === item.label ? 'bg-blue-50 text-blue-700 border-blue-600 font-medium' : 'text-gray-700 border-transparent hover:bg-gray-200'}`}
                    >
                        {item.label}
                    </div>
                ))}
            </nav>
        </aside>
    );
}