import React, { useState, useEffect } from 'react';
import { Search, Menu, X, BookOpen, Brain, FileText, CheckCircle, Star, ChevronRight, Home, User, Settings, HelpCircle } from 'lucide-react';
import { Navigation } from './components/Navigation';
import { HomePage } from './components/HomePage';
import { NotesSection } from './components/NotesSection';
import { ExamPrep } from './components/ExamPrep';
import { PracticeTests } from './components/PracticeTests';
import { BookmarksSection } from './components/BookmarksSection';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [userProgress, setUserProgress] = useState({
    notesCompleted: 0,
    questionsAnswered: 0,
    testsCompleted: 0,
  });

  const addBookmark = (id: string) => {
    if (!bookmarks.includes(id)) {
      setBookmarks([...bookmarks, id]);
    }
  };

  const removeBookmark = (id: string) => {
    setBookmarks(bookmarks.filter(b => b !== id));
  };

  const updateProgress = (type: 'notes' | 'questions' | 'tests', increment: number = 1) => {
    setUserProgress(prev => ({
      ...prev,
      [`${type}Completed`]: prev[`${type === 'questions' ? 'questionsAnswered' : type}Completed`] + increment
    }));
  };

  const menuItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'notes', label: 'Study Notes', icon: BookOpen },
    { id: 'examprep', label: 'Exam Preparation', icon: Brain },
    { id: 'tests', label: 'Practice Tests', icon: FileText },
    { id: 'bookmarks', label: 'Bookmarks', icon: Star },
  ];

  const renderContent = () => {
    switch (activeSection) {
      case 'home':
        return <HomePage userProgress={userProgress} setActiveSection={setActiveSection} />;
      case 'notes':
        return <NotesSection searchQuery={searchQuery} addBookmark={addBookmark} updateProgress={updateProgress} />;
      case 'examprep':
        return <ExamPrep searchQuery={searchQuery} addBookmark={addBookmark} updateProgress={updateProgress} />;
      case 'tests':
        return <PracticeTests updateProgress={updateProgress} />;
      case 'bookmarks':
        return <BookmarksSection bookmarks={bookmarks} removeBookmark={removeBookmark} />;
      default:
        return <HomePage userProgress={userProgress} setActiveSection={setActiveSection} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">BCA Study Hub</h1>
                <p className="text-xs text-gray-500">Operating Systems - Complete Guide</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search topics, questions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent w-64 max-w-sm"
              />
            </div>
            <div className="hidden sm:flex items-center gap-2 bg-blue-50 px-3 py-2 rounded-lg">
              <CheckCircle className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-700">
                {userProgress.notesCompleted + userProgress.questionsAnswered} Completed
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <Navigation
          isOpen={sidebarOpen}
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          menuItems={menuItems}
          userProgress={userProgress}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Main Content */}
        <main className="flex-1 lg:ml-64">
          <div className="p-6">
            {renderContent()}
          </div>
        </main>
      </div>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}

export default App;