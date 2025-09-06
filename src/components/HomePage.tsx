import React from 'react';
import { BookOpen, Brain, FileText, Star, ChevronRight, TrendingUp, Award, Clock, Target } from 'lucide-react';

interface HomePageProps {
  userProgress: {
    notesCompleted: number;
    questionsAnswered: number;
    testsCompleted: number;
  };
  setActiveSection: (section: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ userProgress, setActiveSection }) => {
  const quickActions = [
    {
      id: 'notes',
      title: 'Study Notes',
      description: 'Complete detailed notes on Operating Systems',
      icon: BookOpen,
      color: 'blue',
      count: '25+ Topics'
    },
    {
      id: 'examprep',
      title: 'Exam Preparation',
      description: '200+ practice questions with solutions',
      icon: Brain,
      color: 'green',
      count: '200+ Questions'
    },
    {
      id: 'tests',
      title: 'Practice Tests',
      description: 'Mock tests and assessments',
      icon: FileText,
      color: 'purple',
      count: '15+ Tests'
    }
  ];

  const subjects = [
    {
      title: 'Unit I: Overview',
      topics: ['Introduction to OS', 'OS Functions', 'Types of OS', 'OS Structures'],
      duration: '15 Hours',
      progress: 40
    },
    {
      title: 'Unit II: Process Management',
      topics: ['Processes', 'CPU Scheduling', 'Multithreading'],
      duration: '20 Hours',
      progress: 60
    },
    {
      title: 'Unit III: Process Synchronization',
      topics: ['Synchronization', 'Deadlocks', 'Recovery Methods'],
      duration: '10 Hours',
      progress: 25
    }
  ];

  return (
    <div className="max-w-7xl mx-auto">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-2xl p-8 text-white mb-8">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl font-bold mb-4">
              Master Operating Systems
            </h1>
            <p className="text-xl text-blue-100 mb-6">
              Complete BCA course materials with detailed notes, examples, and 200+ practice questions
            </p>
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setActiveSection('notes')}
                className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors flex items-center gap-2"
              >
                Start Learning <ChevronRight className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-2 text-blue-100">
                <Award className="w-5 h-5" />
                <span>BCA Semester IV</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white bg-opacity-10 rounded-xl p-6 backdrop-blur-sm">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Your Progress
            </h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Overall Completion</span>
                  <span>
                    {Math.round(((userProgress.notesCompleted + userProgress.questionsAnswered + userProgress.testsCompleted) / 50) * 100)}%
                  </span>
                </div>
                <div className="bg-white bg-opacity-20 rounded-full h-2">
                  <div 
                    className="bg-white h-2 rounded-full transition-all duration-500"
                    style={{ width: `${Math.min(((userProgress.notesCompleted + userProgress.questionsAnswered + userProgress.testsCompleted) / 50) * 100, 100)}%` }}
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold">{userProgress.notesCompleted}</div>
                  <div className="text-xs text-blue-100">Notes Read</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">{userProgress.questionsAnswered}</div>
                  <div className="text-xs text-blue-100">Questions Solved</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">{userProgress.testsCompleted}</div>
                  <div className="text-xs text-blue-100">Tests Completed</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        {quickActions.map(action => {
          const Icon = action.icon;
          const colorClasses = {
            blue: 'border-blue-200 bg-blue-50 hover:bg-blue-100',
            green: 'border-green-200 bg-green-50 hover:bg-green-100',
            purple: 'border-purple-200 bg-purple-50 hover:bg-purple-100'
          };

          return (
            <button
              key={action.id}
              onClick={() => setActiveSection(action.id)}
              className={`p-6 rounded-xl border-2 transition-all duration-200 text-left hover:shadow-lg ${colorClasses[action.color as keyof typeof colorClasses]}`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg ${
                  action.color === 'blue' ? 'bg-blue-600' :
                  action.color === 'green' ? 'bg-green-600' : 'bg-purple-600'
                } text-white`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className={`text-sm px-3 py-1 rounded-full ${
                  action.color === 'blue' ? 'bg-blue-200 text-blue-800' :
                  action.color === 'green' ? 'bg-green-200 text-green-800' : 'bg-purple-200 text-purple-800'
                }`}>
                  {action.count}
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{action.title}</h3>
              <p className="text-gray-600">{action.description}</p>
              <div className="mt-4 flex items-center gap-2 text-gray-500">
                <ChevronRight className="w-4 h-4" />
                <span className="text-sm">Click to start</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Course Overview */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <div className="flex items-center gap-3 mb-6">
          <Target className="w-6 h-6 text-blue-600" />
          <h2 className="text-2xl font-bold text-gray-800">Course Overview</h2>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-6">
          {subjects.map((subject, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-2 mb-3">
                <Clock className="w-5 h-5 text-gray-400" />
                <span className="text-sm text-gray-500">{subject.duration}</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">{subject.title}</h3>
              <ul className="space-y-2 mb-4">
                {subject.topics.map((topic, topicIndex) => (
                  <li key={topicIndex} className="text-sm text-gray-600 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                    {topic}
                  </li>
                ))}
              </ul>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Progress</span>
                  <span className="font-medium">{subject.progress}%</span>
                </div>
                <div className="bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${subject.progress}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};