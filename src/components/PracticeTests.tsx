import React, { useState } from 'react';
import { FileText, Clock, Play, CheckCircle, Award, Target, RotateCcw, X } from 'lucide-react';

interface PracticeTestsProps {
  updateProgress: (type: 'tests', increment?: number) => void;
}

interface Test {
  id: string;
  title: string;
  description: string;
  duration: number;
  questions: number;
  difficulty: 'easy' | 'medium' | 'hard';
  topics: string[];
}

interface TestQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  points: number;
}

export const PracticeTests: React.FC<PracticeTestsProps> = ({ updateProgress }) => {
  const [selectedTest, setSelectedTest] = useState<Test | null>(null);
  const [currentTestQuestions, setCurrentTestQuestions] = useState<TestQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Map<string, string>>(new Map());
  const [testStartTime, setTestStartTime] = useState<Date | null>(null);
  const [timeRemaining, setTimeRemaining] = useState<number>(0);
  const [isTestActive, setIsTestActive] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [completedTests, setCompletedTests] = useState<Set<string>>(new Set());

  const tests: Test[] = [
    {
      id: 'test1',
      title: 'Unit I: Operating System Overview',
      description: 'Comprehensive test covering introduction, functions, types, and structure of operating systems.',
      duration: 30,
      questions: 15,
      difficulty: 'easy',
      topics: ['Introduction to OS', 'OS Functions', 'Types of OS', 'OS Structure']
    },
    {
      id: 'test2',
      title: 'Unit II: Process Management',
      description: 'Test on processes, CPU scheduling algorithms, and multithreading concepts.',
      duration: 45,
      questions: 20,
      difficulty: 'medium',
      topics: ['Process Concepts', 'CPU Scheduling', 'Multithreading']
    },
    {
      id: 'test3',
      title: 'Unit III: Process Synchronization',
      description: 'Advanced test on synchronization, critical sections, and deadlock handling.',
      duration: 40,
      questions: 18,
      difficulty: 'hard',
      topics: ['Synchronization', 'Critical Section', 'Deadlocks']
    },
    {
      id: 'test4',
      title: 'Mid-Term Comprehensive Test',
      description: 'Mixed difficulty test covering Units I and II with real exam-style questions.',
      duration: 60,
      questions: 30,
      difficulty: 'medium',
      topics: ['All Unit I Topics', 'Process Management', 'CPU Scheduling']
    },
    {
      id: 'test5',
      title: 'Final Exam Simulation',
      description: 'Complete syllabus coverage with questions similar to actual BCA examinations.',
      duration: 90,
      questions: 50,
      difficulty: 'hard',
      topics: ['Complete Syllabus', 'Mixed Difficulty', 'Real Exam Format']
    }
  ];

  // Sample questions for tests (in real app, these would be dynamically generated based on test parameters)
  const generateTestQuestions = (test: Test): TestQuestion[] => {
    const questionBank: TestQuestion[] = [
      {
        id: 'tq1',
        question: 'What is the primary role of an Operating System?',
        options: [
          'To compile programs',
          'To manage system resources and provide user interface',
          'To create applications',
          'To store data permanently'
        ],
        correctAnswer: 'To manage system resources and provide user interface',
        explanation: 'The OS acts as an intermediary between users and hardware, managing resources and providing services.',
        points: 2
      },
      {
        id: 'tq2',
        question: 'Which scheduling algorithm provides equal CPU time to all processes?',
        options: [
          'FCFS',
          'SJF',
          'Round Robin',
          'Priority Scheduling'
        ],
        correctAnswer: 'Round Robin',
        explanation: 'Round Robin assigns equal time slices to all processes in a circular manner.',
        points: 2
      },
      {
        id: 'tq3',
        question: 'What causes a race condition?',
        options: [
          'Multiple processes accessing shared data without synchronization',
          'CPU running too fast',
          'Memory shortage',
          'Network congestion'
        ],
        correctAnswer: 'Multiple processes accessing shared data without synchronization',
        explanation: 'Race conditions occur when processes access shared resources simultaneously without proper coordination.',
        points: 3
      },
      {
        id: 'tq4',
        question: 'How many conditions must exist simultaneously for deadlock to occur?',
        options: ['2', '3', '4', '5'],
        correctAnswer: '4',
        explanation: 'The four Coffman conditions: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.',
        points: 2
      },
      {
        id: 'tq5',
        question: 'Which OS component directly interacts with hardware?',
        options: ['Shell', 'Kernel', 'File Manager', 'Text Editor'],
        correctAnswer: 'Kernel',
        explanation: 'The kernel operates in privileged mode and has direct access to hardware resources.',
        points: 2
      }
    ];

    // Generate questions based on test requirements
    const selectedQuestions = [];
    for (let i = 0; i < Math.min(test.questions, questionBank.length); i++) {
      selectedQuestions.push({
        ...questionBank[i % questionBank.length],
        id: `${test.id}_q${i + 1}`
      });
    }
    
    return selectedQuestions;
  };

  const startTest = (test: Test) => {
    const questions = generateTestQuestions(test);
    setSelectedTest(test);
    setCurrentTestQuestions(questions);
    setCurrentQuestionIndex(0);
    setUserAnswers(new Map());
    setTestStartTime(new Date());
    setTimeRemaining(test.duration * 60); // Convert minutes to seconds
    setIsTestActive(true);
    setShowResults(false);
  };

  const submitAnswer = (answer: string) => {
    const currentQuestion = currentTestQuestions[currentQuestionIndex];
    setUserAnswers(new Map([...userAnswers, [currentQuestion.id, answer]]));
    
    if (currentQuestionIndex < currentTestQuestions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      finishTest();
    }
  };

  const finishTest = () => {
    setIsTestActive(false);
    setShowResults(true);
    if (selectedTest) {
      setCompletedTests(new Set([...completedTests, selectedTest.id]));
      updateProgress('tests');
    }
  };

  const calculateResults = () => {
    let correct = 0;
    let totalPoints = 0;
    let earnedPoints = 0;

    currentTestQuestions.forEach(q => {
      totalPoints += q.points;
      const userAnswer = userAnswers.get(q.id);
      if (userAnswer === q.correctAnswer) {
        correct++;
        earnedPoints += q.points;
      }
    });

    const percentage = Math.round((correct / currentTestQuestions.length) * 100);
    const grade = percentage >= 90 ? 'A+' : percentage >= 80 ? 'A' : percentage >= 70 ? 'B' : percentage >= 60 ? 'C' : 'F';

    return { correct, total: currentTestQuestions.length, percentage, grade, earnedPoints, totalPoints };
  };

  const resetTest = () => {
    setSelectedTest(null);
    setCurrentTestQuestions([]);
    setCurrentQuestionIndex(0);
    setUserAnswers(new Map());
    setTestStartTime(null);
    setTimeRemaining(0);
    setIsTestActive(false);
    setShowResults(false);
  };

  // Timer effect
  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isTestActive && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining(time => {
          if (time <= 1) {
            finishTest();
            return 0;
          }
          return time - 1;
        });
      }, 1000);
    }
    
    return () => clearInterval(interval);
  }, [isTestActive, timeRemaining]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Test Results View
  if (showResults && selectedTest) {
    const results = calculateResults();
    
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-8 text-center border-b border-gray-200 bg-gradient-to-r from-green-50 to-blue-50">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-10 h-10 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Test Completed!</h1>
            <p className="text-gray-600">{selectedTest.title}</p>
          </div>
          
          <div className="p-8">
            {/* Results Summary */}
            <div className="grid md:grid-cols-4 gap-6 mb-8">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-3xl font-bold text-blue-600">{results.correct}</div>
                <div className="text-sm text-gray-600">Correct Answers</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-3xl font-bold text-purple-600">{results.percentage}%</div>
                <div className="text-sm text-gray-600">Score</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-3xl font-bold text-green-600">{results.grade}</div>
                <div className="text-sm text-gray-600">Grade</div>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-lg">
                <div className="text-3xl font-bold text-orange-600">{results.earnedPoints}</div>
                <div className="text-sm text-gray-600">Points Earned</div>
              </div>
            </div>

            {/* Question Review */}
            <div className="space-y-4 mb-8">
              <h3 className="text-xl font-bold text-gray-800">Question Review</h3>
              {currentTestQuestions.map((question, index) => {
                const userAnswer = userAnswers.get(question.id);
                const isCorrect = userAnswer === question.correctAnswer;
                
                return (
                  <div key={question.id} className={`p-4 rounded-lg border-2 ${
                    isCorrect ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'
                  }`}>
                    <div className="flex items-start gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${
                        isCorrect ? 'bg-green-500' : 'bg-red-500'
                      }`}>
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-800 mb-2">{question.question}</p>
                        <div className="space-y-1 text-sm">
                          <p><span className="font-medium">Your Answer:</span> 
                            <span className={isCorrect ? 'text-green-700' : 'text-red-700'}>
                              {userAnswer || 'Not answered'}
                            </span>
                          </p>
                          {!isCorrect && (
                            <p><span className="font-medium">Correct Answer:</span> 
                              <span className="text-green-700">{question.correctAnswer}</span>
                            </p>
                          )}
                          <p className="text-gray-600 mt-2">{question.explanation}</p>
                        </div>
                      </div>
                      <div className={`p-2 rounded-full ${isCorrect ? 'bg-green-100' : 'bg-red-100'}`}>
                        {isCorrect ? (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        ) : (
                          <X className="w-5 h-5 text-red-600" />
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4 justify-center">
              <button
                onClick={resetTest}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Back to Tests
              </button>
              <button
                onClick={() => startTest(selectedTest)}
                className="bg-gray-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-700 transition-colors flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                Retake Test
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Active Test View
  if (isTestActive && selectedTest) {
    const currentQuestion = currentTestQuestions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / currentTestQuestions.length) * 100;
    
    return (
      <div className="max-w-4xl mx-auto">
        {/* Test Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 mb-6">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-xl font-bold text-gray-800">{selectedTest.title}</h1>
                <p className="text-gray-600">
                  Question {currentQuestionIndex + 1} of {currentTestQuestions.length}
                </p>
              </div>
              <div className="text-right">
                <div className={`text-2xl font-bold ${timeRemaining < 300 ? 'text-red-600' : 'text-blue-600'}`}>
                  {formatTime(timeRemaining)}
                </div>
                <p className="text-sm text-gray-500">Time Remaining</p>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="mt-4">
              <div className="bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Current Question */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-8">
            <h2 className="text-xl font-bold text-gray-800 mb-6">
              {currentQuestion.question}
            </h2>
            
            <div className="space-y-3">
              {currentQuestion.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => submitAnswer(option)}
                  className="w-full text-left p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 border border-gray-300 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-gray-400 rounded-full opacity-0 hover:opacity-100 transition-opacity" />
                    </div>
                    <span>{option}</span>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-8 flex justify-between items-center">
              <button
                onClick={finishTest}
                className="text-red-600 hover:text-red-800 font-medium"
              >
                End Test Early
              </button>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Target className="w-4 h-4" />
                {currentQuestion.points} points
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Tests List View
  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Practice Tests</h1>
        <p className="text-gray-600">Simulate real exam conditions with timed tests and instant feedback</p>
      </div>

      {completedTests.size > 0 && (
        <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
            <Award className="w-5 h-5 text-yellow-500" />
            Your Achievement
          </h3>
          <p className="text-gray-600">
            You have completed {completedTests.size} practice test{completedTests.size > 1 ? 's' : ''}. Keep practicing to improve your scores!
          </p>
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-6">
        {tests.map(test => {
          const isCompleted = completedTests.has(test.id);
          
          return (
            <div key={test.id} className={`bg-white rounded-xl shadow-sm border-2 transition-all hover:shadow-md ${
              isCompleted ? 'border-green-200' : 'border-gray-200 hover:border-blue-200'
            }`}>
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{test.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{test.description}</p>
                  </div>
                  {isCompleted && (
                    <div className="ml-4 p-2 bg-green-100 rounded-full">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {test.topics.map((topic, index) => (
                    <span key={index} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded">
                      {topic}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-4 mb-6 text-center">
                  <div>
                    <div className="flex items-center justify-center gap-1 text-gray-600 mb-1">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div className="font-semibold">{test.duration} min</div>
                    <div className="text-xs text-gray-500">Duration</div>
                  </div>
                  <div>
                    <div className="flex items-center justify-center gap-1 text-gray-600 mb-1">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div className="font-semibold">{test.questions}</div>
                    <div className="text-xs text-gray-500">Questions</div>
                  </div>
                  <div>
                    <div className="flex items-center justify-center gap-1 text-gray-600 mb-1">
                      <Target className="w-4 h-4" />
                    </div>
                    <div className={`font-semibold ${
                      test.difficulty === 'easy' ? 'text-green-600' :
                      test.difficulty === 'medium' ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      {test.difficulty}
                    </div>
                    <div className="text-xs text-gray-500">Difficulty</div>
                  </div>
                </div>

                <button
                  onClick={() => startTest(test)}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                >
                  <Play className="w-4 h-4" />
                  {isCompleted ? 'Retake Test' : 'Start Test'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};