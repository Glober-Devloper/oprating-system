import React, { useState } from 'react';
import { Brain, Clock, CheckCircle, X, RotateCcw, Award, Target, ChevronRight, BookOpen, Star } from 'lucide-react';

interface ExamPrepProps {
  searchQuery: string;
  addBookmark: (id: string) => void;
  updateProgress: (type: 'questions', increment?: number) => void;
}

interface Question {
  id: string;
  unit: string;
  topic: string;
  type: 'mcq' | 'short' | 'long';
  difficulty: 'easy' | 'medium' | 'hard';
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  points: number;
}

export const ExamPrep: React.FC<ExamPrepProps> = ({ searchQuery, addBookmark, updateProgress }) => {
  const [selectedUnit, setSelectedUnit] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<'all' | 'mcq' | 'short' | 'long'>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'all' | 'easy' | 'medium' | 'hard'>('all');
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [showAnswer, setShowAnswer] = useState(false);
  const [answeredQuestions, setAnsweredQuestions] = useState<Set<string>>(new Set());
  const [correctAnswers, setCorrectAnswers] = useState<Set<string>>(new Set());
  const [userAnswers, setUserAnswers] = useState<Map<string, string>>(new Map());

  const questions: Question[] = [
    // Unit 1 Questions
    {
      id: 'q1',
      unit: 'Unit I',
      topic: 'Introduction to OS',
      type: 'mcq',
      difficulty: 'easy',
      question: 'What is the primary function of an Operating System?',
      options: [
        'To run applications',
        'To manage computer hardware and software resources',
        'To provide internet connectivity',
        'To create documents'
      ],
      correctAnswer: 'To manage computer hardware and software resources',
      explanation: 'An Operating System acts as an intermediary between users and computer hardware, managing all system resources including CPU, memory, storage, and I/O devices. It provides services that allow applications to run efficiently and securely.',
      points: 2
    },
    {
      id: 'q2',
      unit: 'Unit I',
      topic: 'OS Functions',
      type: 'mcq',
      difficulty: 'medium',
      question: 'Which of the following is NOT a primary function of an Operating System?',
      options: [
        'Process Management',
        'Memory Management',
        'File System Management',
        'Application Development'
      ],
      correctAnswer: 'Application Development',
      explanation: 'Application Development is not a function of the Operating System. The OS provides the platform and services for applications to run, but developing applications is done by programmers using development tools and programming languages.',
      points: 3
    },
    {
      id: 'q3',
      unit: 'Unit I',
      topic: 'Types of OS',
      type: 'mcq',
      difficulty: 'easy',
      question: 'Which type of Operating System allows multiple programs to run simultaneously?',
      options: [
        'Batch Operating System',
        'Single-user Operating System',
        'Multiprogramming Operating System',
        'Real-time Operating System'
      ],
      correctAnswer: 'Multiprogramming Operating System',
      explanation: 'Multiprogramming Operating Systems allow multiple programs to be loaded into memory and executed concurrently. The CPU switches between these programs, giving the illusion of simultaneous execution and improving system efficiency.',
      points: 2
    },
    {
      id: 'q4',
      unit: 'Unit I',
      topic: 'OS Structure',
      type: 'short',
      difficulty: 'medium',
      question: 'Explain the role of the kernel in an Operating System structure.',
      correctAnswer: 'The kernel is the core component of an Operating System that manages system resources and provides services to applications. It operates in privileged mode, handles system calls, manages memory, processes, and device drivers. The kernel acts as a bridge between hardware and software, ensuring security and efficient resource allocation.',
      explanation: 'The kernel is the most critical part of an OS. It has complete control over the system and can access hardware directly. User applications communicate with the kernel through system calls. The kernel provides essential services like process management, memory management, file system operations, and device control.',
      points: 5
    },
    {
      id: 'q5',
      unit: 'Unit I',
      topic: 'OS Functions',
      type: 'long',
      difficulty: 'hard',
      question: 'Discuss in detail the various functions of an Operating System with examples.',
      correctAnswer: 'Operating System functions include: 1) Process Management - creating, scheduling, and terminating processes (e.g., managing multiple applications). 2) Memory Management - allocating and deallocating memory (e.g., virtual memory). 3) File System Management - organizing files and directories (e.g., creating, reading, writing files). 4) Device Management - controlling I/O devices (e.g., printer, keyboard). 5) Security and Protection - user authentication and access control. 6) User Interface - command line or GUI. 7) Network Management - handling network communications. 8) Error Detection and Recovery - monitoring system for errors.',
      explanation: 'Each function is essential for system operation. Process management ensures fair CPU allocation. Memory management provides virtual memory and prevents memory conflicts. File systems organize data storage. Device management standardizes hardware access. Security prevents unauthorized access. These functions work together to provide a stable, secure computing environment.',
      points: 10
    },

    // Unit 2 Questions
    {
      id: 'q6',
      unit: 'Unit II',
      topic: 'Process Concepts',
      type: 'mcq',
      difficulty: 'easy',
      question: 'What is a process in an Operating System?',
      options: [
        'A program stored on disk',
        'A program in execution',
        'A system call',
        'A hardware device'
      ],
      correctAnswer: 'A program in execution',
      explanation: 'A process is a program that is currently being executed. It includes the program code, data, heap, stack, and program counter. A program becomes a process when it is loaded into memory and begins execution.',
      points: 2
    },
    {
      id: 'q7',
      unit: 'Unit II',
      topic: 'Process States',
      type: 'mcq',
      difficulty: 'medium',
      question: 'In which state is a process when it is waiting for an I/O operation to complete?',
      options: [
        'Running',
        'Ready',
        'Waiting/Blocked',
        'Terminated'
      ],
      correctAnswer: 'Waiting/Blocked',
      explanation: 'When a process initiates an I/O operation, it enters the waiting (or blocked) state. The process cannot continue execution until the I/O operation completes. Once the I/O is finished, the process moves to the ready state.',
      points: 3
    },
    {
      id: 'q8',
      unit: 'Unit II',
      topic: 'CPU Scheduling',
      type: 'mcq',
      difficulty: 'easy',
      question: 'Which scheduling algorithm gives equal time slices to all processes?',
      options: [
        'First Come First Served (FCFS)',
        'Shortest Job First (SJF)',
        'Priority Scheduling',
        'Round Robin (RR)'
      ],
      correctAnswer: 'Round Robin (RR)',
      explanation: 'Round Robin scheduling assigns equal time slices (quantum) to all processes in a circular manner. When a process uses its time quantum, it goes to the end of the ready queue, and the next process gets the CPU.',
      points: 2
    },
    {
      id: 'q9',
      unit: 'Unit II',
      topic: 'CPU Scheduling',
      type: 'short',
      difficulty: 'medium',
      question: 'Calculate the average waiting time for processes with arrival times [0,1,2] and burst times [4,3,1] using FCFS scheduling.',
      correctAnswer: 'Process P1: Waiting Time = 0, Process P2: Waiting Time = 4-1 = 3, Process P3: Waiting Time = 7-2 = 5. Average Waiting Time = (0+3+5)/3 = 2.67 time units.',
      explanation: 'In FCFS, processes execute in arrival order. P1 starts at time 0, finishes at 4. P2 starts at 4, finishes at 7. P3 starts at 7, finishes at 8. Waiting time = Start time - Arrival time.',
      points: 5
    },
    {
      id: 'q10',
      unit: 'Unit II',
      topic: 'Multithreading',
      type: 'mcq',
      difficulty: 'medium',
      question: 'What do threads in the same process share?',
      options: [
        'Program counter and registers',
        'Stack space',
        'Memory space and open files',
        'Nothing is shared'
      ],
      correctAnswer: 'Memory space and open files',
      explanation: 'Threads within the same process share memory space (code, data, heap), open files, and other process resources. However, each thread has its own program counter, registers, and stack space.',
      points: 3
    },

    // Unit 3 Questions
    {
      id: 'q11',
      unit: 'Unit III',
      topic: 'Process Synchronization',
      type: 'mcq',
      difficulty: 'easy',
      question: 'What is a race condition?',
      options: [
        'A competition between processes',
        'When processes access shared data simultaneously without synchronization',
        'A scheduling algorithm',
        'A type of deadlock'
      ],
      correctAnswer: 'When processes access shared data simultaneously without synchronization',
      explanation: 'A race condition occurs when multiple processes or threads access shared data concurrently, and the final result depends on the timing of their execution. This can lead to inconsistent or incorrect results.',
      points: 2
    },
    {
      id: 'q12',
      unit: 'Unit III',
      topic: 'Critical Section',
      type: 'mcq',
      difficulty: 'medium',
      question: 'Which of the following is NOT a requirement for the critical section problem solution?',
      options: [
        'Mutual Exclusion',
        'Progress',
        'Bounded Waiting',
        'Fairness'
      ],
      correctAnswer: 'Fairness',
      explanation: 'The three main requirements for critical section problem are: 1) Mutual Exclusion - only one process in critical section at a time, 2) Progress - decision on next process should not be postponed indefinitely, 3) Bounded Waiting - limit on waiting time. Fairness is desirable but not a formal requirement.',
      points: 3
    },
    {
      id: 'q13',
      unit: 'Unit III',
      topic: 'Deadlocks',
      type: 'mcq',
      difficulty: 'medium',
      question: 'How many conditions must be present simultaneously for a deadlock to occur?',
      options: [
        'Two',
        'Three',
        'Four',
        'Five'
      ],
      correctAnswer: 'Four',
      explanation: 'The four Coffman conditions for deadlock are: 1) Mutual Exclusion, 2) Hold and Wait, 3) No Preemption, and 4) Circular Wait. All four must be present simultaneously for a deadlock to occur.',
      points: 3
    },
    {
      id: 'q14',
      unit: 'Unit III',
      topic: 'Deadlock Prevention',
      type: 'short',
      difficulty: 'hard',
      question: 'Explain how eliminating the "Hold and Wait" condition can prevent deadlocks.',
      correctAnswer: 'To eliminate Hold and Wait, we can require processes to request all needed resources at once before starting execution, or require processes to release all currently held resources before requesting new ones. This prevents the scenario where a process holds some resources while waiting for others, which is essential for deadlock formation.',
      explanation: 'Hold and Wait occurs when a process holds some resources while waiting for others. By eliminating this condition, we ensure that processes either have all required resources or none at all. This can be implemented through protocols like requesting all resources atomically or releasing all resources before making new requests.',
      points: 7
    },
    {
      id: 'q15',
      unit: 'Unit III',
      topic: 'Banker\'s Algorithm',
      type: 'long',
      difficulty: 'hard',
      question: 'Explain the Banker\'s Algorithm for deadlock avoidance with an example.',
      correctAnswer: 'Banker\'s Algorithm avoids deadlock by ensuring the system remains in a safe state. It maintains information about: Available resources, Maximum need of each process, Currently allocated resources, and Remaining need. Before granting a request, it simulates the allocation and checks if a safe sequence exists. A safe sequence ensures all processes can complete with available resources. Example: If we have 3 processes P0,P1,P2 with max needs [7,5,3], allocated [0,1,0], and available resources 3, the algorithm would check if granting any request maintains safety by finding a sequence where each process can complete and release resources.',
      explanation: 'The algorithm prevents deadlock by never allowing the system to enter an unsafe state. It uses the concept of safe sequences - an ordering of processes where each process can complete using available resources plus resources that will be released by previously completed processes. This proactive approach is more efficient than deadlock detection and recovery.',
      points: 10
    },

    // Additional MCQs for comprehensive coverage
    {
      id: 'q16',
      unit: 'Unit I',
      topic: 'OS Types',
      type: 'mcq',
      difficulty: 'easy',
      question: 'Which type of OS is designed for applications with strict timing constraints?',
      options: [
        'Batch OS',
        'Time-sharing OS',
        'Real-time OS',
        'Distributed OS'
      ],
      correctAnswer: 'Real-time OS',
      explanation: 'Real-time Operating Systems are designed for applications where timing constraints are critical. They guarantee response within specified time limits, making them suitable for embedded systems, industrial control, and safety-critical applications.',
      points: 2
    },
    {
      id: 'q17',
      unit: 'Unit II',
      topic: 'Process Creation',
      type: 'mcq',
      difficulty: 'medium',
      question: 'Which system call is used in Unix to create a new process?',
      options: [
        'exec()',
        'fork()',
        'wait()',
        'exit()'
      ],
      correctAnswer: 'fork()',
      explanation: 'The fork() system call creates a new process by duplicating the current process. The new process (child) is an exact copy of the original process (parent), except for the process ID. After fork(), both processes continue execution from the point of the fork() call.',
      points: 3
    },
    {
      id: 'q18',
      unit: 'Unit II',
      topic: 'Thread Models',
      type: 'mcq',
      difficulty: 'hard',
      question: 'In the Many-to-Many threading model, which statement is correct?',
      options: [
        'Many user threads map to one kernel thread',
        'One user thread maps to one kernel thread',
        'Many user threads map to many kernel threads',
        'Threads cannot be created'
      ],
      correctAnswer: 'Many user threads map to many kernel threads',
      explanation: 'The Many-to-Many model allows many user-level threads to be mapped to a smaller or equal number of kernel threads. This model combines advantages of both Many-to-One and One-to-One models, providing concurrency without the overhead of creating too many kernel threads.',
      points: 4
    },
    {
      id: 'q19',
      unit: 'Unit III',
      topic: 'Semaphores',
      type: 'mcq',
      difficulty: 'medium',
      question: 'What happens when a process calls wait() on a semaphore with value 0?',
      options: [
        'The process continues execution',
        'The process is blocked until the semaphore value becomes positive',
        'The process terminates',
        'The semaphore value becomes -1'
      ],
      correctAnswer: 'The process is blocked until the semaphore value becomes positive',
      explanation: 'When wait() is called on a semaphore with value 0, the process is blocked and added to the semaphore\'s waiting queue. The process remains blocked until another process calls signal() on the semaphore, making the value positive.',
      points: 3
    },
    {
      id: 'q20',
      unit: 'Unit III',
      topic: 'Deadlock Detection',
      type: 'mcq',
      difficulty: 'hard',
      question: 'In deadlock detection using resource allocation graphs, what indicates a deadlock?',
      options: [
        'A path from process to resource',
        'A cycle in the graph',
        'Multiple processes requesting the same resource',
        'A process holding multiple resources'
      ],
      correctAnswer: 'A cycle in the graph',
      explanation: 'In resource allocation graphs, a cycle indicates a potential deadlock. If there is a cycle and each resource type has only one instance, deadlock definitely exists. If resource types have multiple instances, a cycle indicates possible deadlock that needs further analysis.',
      points: 4
    }
  ];

  const filteredQuestions = questions.filter(q => {
    const matchesSearch = searchQuery === '' || 
      q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.explanation.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesUnit = selectedUnit === 'all' || q.unit === selectedUnit;
    const matchesType = selectedType === 'all' || q.type === selectedType;
    const matchesDifficulty = selectedDifficulty === 'all' || q.difficulty === selectedDifficulty;
    
    return matchesSearch && matchesUnit && matchesType && matchesDifficulty;
  });

  const handleAnswerSubmit = () => {
    if (!currentQuestion || selectedAnswer === '') return;
    
    setAnsweredQuestions(new Set([...answeredQuestions, currentQuestion.id]));
    setUserAnswers(new Map([...userAnswers, [currentQuestion.id, selectedAnswer]]));
    
    if (selectedAnswer === currentQuestion.correctAnswer) {
      setCorrectAnswers(new Set([...correctAnswers, currentQuestion.id]));
    }
    
    setShowAnswer(true);
    updateProgress('questions');
  };

  const nextQuestion = () => {
    const currentIndex = filteredQuestions.findIndex(q => q.id === currentQuestion?.id);
    const nextIndex = (currentIndex + 1) % filteredQuestions.length;
    setCurrentQuestion(filteredQuestions[nextIndex]);
    setSelectedAnswer('');
    setShowAnswer(false);
  };

  const resetQuestion = () => {
    setSelectedAnswer('');
    setShowAnswer(false);
  };

  const getScoreStats = () => {
    const total = answeredQuestions.size;
    const correct = correctAnswers.size;
    const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;
    
    return { total, correct, percentage };
  };

  if (currentQuestion) {
    const stats = getScoreStats();
    const isAnswered = answeredQuestions.has(currentQuestion.id);
    const isCorrect = correctAnswers.has(currentQuestion.id);

    return (
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => setCurrentQuestion(null)}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium"
          >
            ← Back to Questions
          </button>
          
          <div className="flex items-center gap-4">
            {stats.total > 0 && (
              <div className="bg-white px-4 py-2 rounded-lg border border-gray-200 flex items-center gap-2">
                <Award className="w-4 h-4 text-yellow-500" />
                <span className="text-sm font-medium">
                  Score: {stats.correct}/{stats.total} ({stats.percentage}%)
                </span>
              </div>
            )}
            
            <button
              onClick={() => addBookmark(currentQuestion.id)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title="Bookmark this question"
            >
              <Star className="w-5 h-5 text-gray-400 hover:text-yellow-500" />
            </button>
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded-full">
                  {currentQuestion.unit}
                </span>
                <span className="px-3 py-1 bg-purple-100 text-purple-700 text-sm font-medium rounded-full">
                  {currentQuestion.topic}
                </span>
                <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                  currentQuestion.difficulty === 'easy' ? 'bg-green-100 text-green-700' :
                  currentQuestion.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {currentQuestion.difficulty}
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Target className="w-4 h-4" />
                {currentQuestion.points} points
              </div>
            </div>
            
            <h2 className="text-xl font-bold text-gray-800">
              {currentQuestion.question}
            </h2>
          </div>

          <div className="p-6">
            {currentQuestion.type === 'mcq' && currentQuestion.options && (
              <div className="space-y-3 mb-6">
                {currentQuestion.options.map((option, index) => (
                  <label
                    key={index}
                    className={`flex items-center gap-3 p-4 border rounded-lg cursor-pointer transition-all ${
                      selectedAnswer === option
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    } ${
                      showAnswer && option === currentQuestion.correctAnswer
                        ? 'border-green-500 bg-green-50'
                        : showAnswer && selectedAnswer === option && option !== currentQuestion.correctAnswer
                        ? 'border-red-500 bg-red-50'
                        : ''
                    }`}
                  >
                    <input
                      type="radio"
                      name="answer"
                      value={option}
                      checked={selectedAnswer === option}
                      onChange={(e) => setSelectedAnswer(e.target.value)}
                      disabled={showAnswer}
                      className="text-blue-600"
                    />
                    <span className={`flex-1 ${
                      showAnswer && option === currentQuestion.correctAnswer
                        ? 'text-green-800 font-medium'
                        : showAnswer && selectedAnswer === option && option !== currentQuestion.correctAnswer
                        ? 'text-red-800'
                        : 'text-gray-700'
                    }`}>
                      {option}
                    </span>
                    {showAnswer && option === currentQuestion.correctAnswer && (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    )}
                    {showAnswer && selectedAnswer === option && option !== currentQuestion.correctAnswer && (
                      <X className="w-5 h-5 text-red-500" />
                    )}
                  </label>
                ))}
              </div>
            )}

            {(currentQuestion.type === 'short' || currentQuestion.type === 'long') && (
              <div className="mb-6">
                <textarea
                  value={selectedAnswer}
                  onChange={(e) => setSelectedAnswer(e.target.value)}
                  disabled={showAnswer}
                  placeholder="Write your answer here..."
                  rows={currentQuestion.type === 'short' ? 4 : 8}
                  className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
                
                {showAnswer && (
                  <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <h4 className="font-semibold text-green-800 mb-2">Correct Answer:</h4>
                    <p className="text-green-700">{currentQuestion.correctAnswer}</p>
                  </div>
                )}
              </div>
            )}

            {showAnswer && (
              <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  Explanation:
                </h4>
                <p className="text-blue-700 leading-relaxed">{currentQuestion.explanation}</p>
              </div>
            )}

            <div className="flex items-center gap-3">
              {!showAnswer ? (
                <button
                  onClick={handleAnswerSubmit}
                  disabled={selectedAnswer === ''}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
                >
                  <CheckCircle className="w-4 h-4" />
                  Submit Answer
                </button>
              ) : (
                <>
                  <button
                    onClick={nextQuestion}
                    className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors flex items-center gap-2"
                  >
                    Next Question
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={resetQuestion}
                    className="bg-gray-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-700 transition-colors flex items-center gap-2"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Try Again
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Exam Preparation</h1>
        <p className="text-gray-600">200+ practice questions with detailed solutions to help you prepare for exams</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Filter Questions</h2>
        <div className="grid md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Unit</label>
            <select
              value={selectedUnit}
              onChange={(e) => setSelectedUnit(e.target.value)}
              className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Units</option>
              <option value="Unit I">Unit I: Overview</option>
              <option value="Unit II">Unit II: Process Management</option>
              <option value="Unit III">Unit III: Process Synchronization</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Question Type</label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value as any)}
              className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Types</option>
              <option value="mcq">Multiple Choice</option>
              <option value="short">Short Answer</option>
              <option value="long">Long Answer</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Difficulty</label>
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value as any)}
              className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Levels</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>
          
          <div className="flex items-end">
            <div className="bg-blue-50 p-3 rounded-lg flex items-center gap-2 w-full">
              <Target className="w-5 h-5 text-blue-600" />
              <div>
                <div className="text-sm text-gray-600">Found</div>
                <div className="font-bold text-blue-600">{filteredQuestions.length} Questions</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics */}
      {answeredQuestions.size > 0 && (
        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-yellow-500" />
            Your Progress
          </h3>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{answeredQuestions.size}</div>
              <div className="text-sm text-gray-600">Questions Attempted</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{correctAnswers.size}</div>
              <div className="text-sm text-gray-600">Correct Answers</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {Math.round((correctAnswers.size / answeredQuestions.size) * 100)}%
              </div>
              <div className="text-sm text-gray-600">Accuracy</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">
                {Array.from(correctAnswers).reduce((sum, id) => {
                  const q = questions.find(q => q.id === id);
                  return sum + (q ? q.points : 0);
                }, 0)}
              </div>
              <div className="text-sm text-gray-600">Points Earned</div>
            </div>
          </div>
        </div>
      )}

      {/* Questions Grid */}
      <div className="grid gap-4">
        {filteredQuestions.map(question => {
          const isAnswered = answeredQuestions.has(question.id);
          const isCorrect = correctAnswers.has(question.id);
          
          return (
            <div
              key={question.id}
              className={`bg-white rounded-lg border-2 p-4 cursor-pointer transition-all hover:shadow-md ${
                isAnswered
                  ? isCorrect
                    ? 'border-green-200 bg-green-50'
                    : 'border-red-200 bg-red-50'
                  : 'border-gray-200 hover:border-blue-200'
              }`}
              onClick={() => setCurrentQuestion(question)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded">
                      {question.unit}
                    </span>
                    <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs font-medium rounded">
                      {question.topic}
                    </span>
                    <span className={`px-2 py-1 text-xs font-medium rounded ${
                      question.type === 'mcq' ? 'bg-indigo-100 text-indigo-700' :
                      question.type === 'short' ? 'bg-orange-100 text-orange-700' :
                      'bg-pink-100 text-pink-700'
                    }`}>
                      {question.type.toUpperCase()}
                    </span>
                    <span className={`px-2 py-1 text-xs font-medium rounded ${
                      question.difficulty === 'easy' ? 'bg-green-100 text-green-700' :
                      question.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {question.difficulty}
                    </span>
                  </div>
                  
                  <h3 className="font-medium text-gray-800 mb-2 line-clamp-2">
                    {question.question}
                  </h3>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <Target className="w-3 h-3" />
                      {question.points} points
                    </span>
                    {question.type === 'mcq' && (
                      <span>{question.options?.length} options</span>
                    )}
                  </div>
                </div>
                
                <div className="ml-4 flex items-center gap-2">
                  {isAnswered && (
                    <div className={`p-1 rounded-full ${
                      isCorrect ? 'bg-green-100' : 'bg-red-100'
                    }`}>
                      {isCorrect ? (
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      ) : (
                        <X className="w-4 h-4 text-red-600" />
                      )}
                    </div>
                  )}
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredQuestions.length === 0 && (
        <div className="text-center py-12">
          <Brain className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-600 mb-2">No questions found</h3>
          <p className="text-gray-500">Try adjusting your filters or search terms</p>
        </div>
      )}
    </div>
  );
};