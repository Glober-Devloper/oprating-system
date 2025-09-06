import React from 'react';
import { ChevronRight, TrendingUp } from 'lucide-react';

interface NavigationProps {
  isOpen: boolean;
  activeSection: string;
  setActiveSection: (section: string) => void;
  menuItems: Array<{ id: string; label: string; icon: React.ComponentType<any> }>;
  userProgress: {
    notesCompleted: number;
    questionsAnswered: number;
    testsCompleted: number;
  };
  onClose: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  isOpen,
  activeSection,
  setActiveSection,
  menuItems,
  userProgress,
  onClose
}) => {
  const totalProgress = userProgress.notesCompleted + userProgress.questionsAnswered + userProgress.testsCompleted;

  return (
    <aside className={`
      fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 
      transform transition-transform duration-300 ease-in-out
      ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
    `}>
      <div className="flex flex-col h-full">
        {/* Progress Overview */}
        <div className="p-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5" />
            <span className="font-semibold">Your Progress</span>
          </div>
          <div className="text-2xl font-bold mb-1">{totalProgress}</div>
          <div className="text-blue-100 text-sm">Items Completed</div>
          <div className="mt-3 bg-blue-500 bg-opacity-30 rounded-full h-2">
            <div 
              className="bg-white h-2 rounded-full transition-all duration-500"
              style={{ width: `${Math.min((totalProgress / 50) * 100, 100)}%` }}
            />
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map(item => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveSection(item.id);
                  onClose();
                }}
                className={`
                  w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200
                  ${isActive 
                    ? 'bg-blue-50 text-blue-700 border border-blue-200 shadow-sm' 
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800'
                  }
                `}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-blue-600' : 'text-gray-400'}`} />
                <span className="font-medium flex-1 text-left">{item.label}</span>
                {isActive && <ChevronRight className="w-4 h-4 text-blue-600" />}
              </button>
            );
          })}
        </nav>

        {/* Quick Stats */}
        <div className="p-4 border-t border-gray-200 bg-gray-50">
          <div className="text-xs text-gray-500 mb-2">Quick Stats</div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Notes Read</span>
              <span className="font-semibold text-blue-600">{userProgress.notesCompleted}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Questions Solved</span>
              <span className="font-semibold text-green-600">{userProgress.questionsAnswered}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Tests Completed</span>
              <span className="font-semibold text-purple-600">{userProgress.testsCompleted}</span>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};