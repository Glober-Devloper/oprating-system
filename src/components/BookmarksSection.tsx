import React, { useState } from 'react';
import { Star, BookOpen, Brain, FileText, ChevronRight, X, Search } from 'lucide-react';

interface BookmarksSectionProps {
  bookmarks: string[];
  removeBookmark: (id: string) => void;
}

export const BookmarksSection: React.FC<BookmarksSectionProps> = ({ bookmarks, removeBookmark }) => {
  const [filter, setFilter] = useState<'all' | 'notes' | 'questions'>('all');

  // Sample bookmarked items (in real app, these would be fetched based on bookmark IDs)
  const bookmarkedItems = [
    {
      id: 'intro-os',
      type: 'note',
      title: 'Introduction to Operating Systems',
      description: 'Complete overview of OS definition, functions, and basic concepts',
      unit: 'Unit I',
      topic: 'OS Overview',
      lastAccessed: '2 days ago'
    },
    {
      id: 'q5',
      type: 'question',
      title: 'Discuss the various functions of an Operating System',
      description: 'Long answer question covering all OS functions with examples',
      unit: 'Unit I',
      difficulty: 'hard',
      points: 10,
      lastAccessed: '1 day ago'
    },
    {
      id: 'cpu-scheduling',
      type: 'note',
      title: 'CPU Scheduling Algorithms',
      description: 'Detailed explanation of FCFS, SJF, Round Robin, and Priority scheduling',
      unit: 'Unit II',
      topic: 'Process Management',
      lastAccessed: '3 days ago'
    },
    {
      id: 'q12',
      type: 'question',
      title: 'Critical Section Problem Requirements',
      description: 'MCQ about mutual exclusion, progress, and bounded waiting',
      unit: 'Unit III',
      difficulty: 'medium',
      points: 3,
      lastAccessed: '5 hours ago'
    }
  ].filter(item => bookmarks.includes(item.id));

  const filteredItems = bookmarkedItems.filter(item => {
    if (filter === 'all') return true;
    if (filter === 'notes') return item.type === 'note';
    if (filter === 'questions') return item.type === 'question';
    return true;
  });

  if (bookmarks.length === 0) {
    return (
      <div className="max-w-4xl mx-auto text-center py-12">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Star className="w-10 h-10 text-gray-400" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">No Bookmarks Yet</h2>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          Start bookmarking important notes and questions to access them quickly later. 
          Look for the star icon throughout the study materials.
        </p>
        <div className="grid md:grid-cols-2 gap-4 max-w-md mx-auto">
          <div className="p-4 bg-blue-50 rounded-lg text-left">
            <BookOpen className="w-6 h-6 text-blue-600 mb-2" />
            <h3 className="font-semibold text-blue-800 mb-1">Bookmark Notes</h3>
            <p className="text-sm text-blue-600">Save important study materials for quick reference</p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg text-left">
            <Brain className="w-6 h-6 text-green-600 mb-2" />
            <h3 className="font-semibold text-green-800 mb-1">Save Questions</h3>
            <p className="text-sm text-green-600">Keep track of challenging practice questions</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Your Bookmarks</h1>
        <p className="text-gray-600">Quick access to your saved study materials and practice questions</p>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            {[
              { id: 'all', label: 'All Items', icon: Star },
              { id: 'notes', label: 'Study Notes', icon: BookOpen },
              { id: 'questions', label: 'Questions', icon: Brain }
            ].map(tab => {
              const Icon = tab.icon;
              const count = tab.id === 'all' ? bookmarkedItems.length : 
                          tab.id === 'notes' ? bookmarkedItems.filter(i => i.type === 'note').length :
                          bookmarkedItems.filter(i => i.type === 'question').length;
              
              return (
                <button
                  key={tab.id}
                  onClick={() => setFilter(tab.id as any)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                    filter === tab.id
                      ? 'bg-blue-100 text-blue-700 border border-blue-200'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                  <span className={`px-2 py-0.5 text-xs font-bold rounded-full ${
                    filter === tab.id
                      ? 'bg-blue-200 text-blue-800'
                      : 'bg-gray-200 text-gray-600'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
          
          <div className="text-sm text-gray-500">
            {filteredItems.length} item{filteredItems.length !== 1 ? 's' : ''} found
          </div>
        </div>
      </div>

      {/* Bookmarked Items */}
      <div className="space-y-4">
        {filteredItems.map(item => (
          <div key={item.id} className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className={`p-3 rounded-lg ${
                  item.type === 'note' ? 'bg-blue-100' : 'bg-green-100'
                }`}>
                  {item.type === 'note' ? (
                    <BookOpen className={`w-6 h-6 ${item.type === 'note' ? 'text-blue-600' : 'text-green-600'}`} />
                  ) : (
                    <Brain className="w-6 h-6 text-green-600" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800 mb-1">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    
                    <button
                      onClick={() => removeBookmark(item.id)}
                      className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      title="Remove bookmark"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Meta Information */}
                  <div className="flex items-center gap-4 mb-4">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full">
                      {item.unit}
                    </span>
                    
                    {item.type === 'note' && (
                      <span className="px-3 py-1 bg-purple-100 text-purple-700 text-sm font-medium rounded-full">
                        {item.topic}
                      </span>
                    )}
                    
                    {item.type === 'question' && (
                      <>
                        <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                          item.difficulty === 'easy' ? 'bg-green-100 text-green-700' :
                          item.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {item.difficulty}
                        </span>
                        <span className="px-3 py-1 bg-orange-100 text-orange-700 text-sm font-medium rounded-full">
                          {item.points} points
                        </span>
                      </>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                      Last accessed {item.lastAccessed}
                    </span>
                    
                    <button className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium text-sm">
                      Open {item.type === 'note' ? 'Note' : 'Question'}
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredItems.length === 0 && bookmarks.length > 0 && (
        <div className="text-center py-12">
          <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-600 mb-2">No items found</h3>
          <p className="text-gray-500">
            No bookmarked {filter === 'notes' ? 'notes' : filter === 'questions' ? 'questions' : 'items'} found. 
            Try switching to a different filter.
          </p>
        </div>
      )}
    </div>
  );
};