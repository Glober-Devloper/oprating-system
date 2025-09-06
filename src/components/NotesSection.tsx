import React, { useState } from 'react';
import { BookOpen, ChevronRight, Star, Clock, CheckCircle, FileText, Cpu, Settings, Lock } from 'lucide-react';

interface NotesSectionProps {
  searchQuery: string;
  addBookmark: (id: string) => void;
  updateProgress: (type: 'notes', increment?: number) => void;
}

export const NotesSection: React.FC<NotesSectionProps> = ({ searchQuery, addBookmark, updateProgress }) => {
  const [selectedUnit, setSelectedUnit] = useState<string | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [readTopics, setReadTopics] = useState<Set<string>>(new Set());

  const markAsRead = (topicId: string) => {
    if (!readTopics.has(topicId)) {
      setReadTopics(new Set([...readTopics, topicId]));
      updateProgress('notes');
    }
  };

  const courseUnits = [
    {
      id: 'unit1',
      title: 'Unit I: Overview',
      duration: '15 Hours',
      icon: Settings,
      topics: [
        {
          id: 'intro-os',
          title: 'Introduction to Operating Systems',
          duration: '3 hours',
          content: {
            definition: `An Operating System (OS) is a system software that manages computer hardware and software resources and provides a simple interface for users to interact with the computer system.`,
            
            functions: [
              'Process Management - Creating, scheduling, and terminating processes',
              'Memory Management - Allocating and deallocating memory space',
              'File System Management - Organizing and accessing files on storage devices',
              'Device Management - Managing input/output devices and drivers',
              'Security and Protection - Protecting system resources from unauthorized access',
              'User Interface - Providing command-line or graphical interface'
            ],
            
            examples: {
              simple: `Simple Example: When you open a text editor, the OS creates a process, allocates memory for it, and manages its interaction with the keyboard and display.`,
              complex: `Complex Example: In a multi-user system, when multiple users are logged in simultaneously, the OS manages separate memory spaces for each user, schedules their processes fairly using algorithms like Round Robin, and ensures that one user's processes cannot access another user's private files through access control lists (ACL) and permission systems.`
            },
            
            keyPoints: [
              'Acts as an intermediary between user and hardware',
              'Provides abstraction layer for hardware complexity',
              'Ensures efficient resource utilization',
              'Provides platform for other software to run'
            ]
          }
        },
        {
          id: 'os-functions',
          title: 'Functions of Operating Systems',
          duration: '4 hours',
          content: {
            definition: `Operating System functions are the core services that an OS provides to manage system resources and facilitate user-computer interaction.`,
            
            functions: [
              'Processor Management - CPU scheduling and process control',
              'Memory Management - Primary and secondary memory allocation',
              'Device Management - I/O device control and communication',
              'Information Management - File creation, deletion, and organization',
              'Error Detection - Monitoring and handling system errors',
              'Resource Allocation - Distributing system resources efficiently'
            ],
            
            examples: {
              simple: `Simple Example: When you save a file, the OS handles memory allocation, disk writing, and file system updates automatically.`,
              complex: `Complex Example: In a database server environment, the OS simultaneously manages multiple CPU cores for query processing, allocates gigabytes of RAM for caching frequently accessed data, coordinates disk I/O operations across RAID arrays, manages network connections from hundreds of clients, and ensures data integrity through transaction management while maintaining system security and user access controls.`
            },
            
            keyPoints: [
              'Resource management is the primary function',
              'Provides services through system calls',
              'Ensures system stability and reliability',
              'Optimizes system performance'
            ]
          }
        },
        {
          id: 'os-types',
          title: 'Types of Operating Systems',
          duration: '4 hours',
          content: {
            definition: `Operating systems are classified based on their design, user capacity, processing method, and application domain.`,
            
            functions: [
              'Batch Operating Systems - Process jobs in batches without user interaction',
              'Interactive Operating Systems - Allow direct user interaction',
              'Multiprogramming OS - Multiple programs loaded in memory simultaneously',
              'Multiprocessing OS - Use multiple CPUs for processing',
              'Distributed OS - Manage multiple independent computers as single system',
              'Real-time OS - Respond to inputs within guaranteed time constraints'
            ],
            
            examples: {
              simple: `Simple Example: Windows 10 is a multiprogramming OS that can run multiple applications like browser, music player, and word processor simultaneously.`,
              complex: `Complex Example: Google's data centers use a distributed operating system that coordinates thousands of servers across multiple geographic locations. When you search on Google, the query is processed by multiple machines simultaneously - some handle the search algorithm, others manage the index, and others handle result ranking. The distributed OS ensures load balancing, fault tolerance (if one server fails, others take over), data replication across different locations, and coordinates the entire operation to return results in milliseconds while managing petabytes of data and millions of concurrent users.`
            },
            
            keyPoints: [
              'Classification based on user interaction, processing, and architecture',
              'Each type optimized for specific use cases',
              'Modern OS often combine multiple types',
              'Choice depends on application requirements'
            ]
          }
        },
        {
          id: 'os-structure',
          title: 'Operating System Structure',
          duration: '4 hours',
          content: {
            definition: `Operating System structure refers to how the various components of an OS are organized and how they interact with each other and with the hardware.`,
            
            functions: [
              'Kernel - Core component managing system resources',
              'System Calls - Interface between user programs and kernel',
              'Device Drivers - Software that controls hardware devices',
              'File System - Organizes and manages data storage',
              'User Interface - Shell or GUI for user interaction',
              'System Programs - Utilities and service programs'
            ],
            
            examples: {
              simple: `Simple Example: When you click on a file icon, the GUI sends a system call to the kernel, which uses the file system to locate the file and device drivers to display it.`,
              complex: `Complex Example: In a modern Linux system, the structure involves multiple layers: Applications (like Firefox browser) communicate through system calls (like read(), write(), open()) to the kernel space. The kernel has various subsystems - the VFS (Virtual File System) handles file operations across different file systems (ext4, NTFS, FAT32), the network stack manages TCP/IP connections, the memory manager handles virtual memory with techniques like paging and swapping, and the scheduler manages process execution. Device drivers operate in kernel space but are often loadable modules. When a web page loads, it involves the network driver receiving packets, the TCP stack reassembling data, the file system caching content, the memory manager allocating buffers, and the graphics driver rendering the display - all coordinated by the kernel's structure.`
            },
            
            keyPoints: [
              'Layered architecture provides modularity',
              'Kernel operates in privileged mode',
              'System calls provide controlled access to kernel services',
              'Modular design enables maintainability and extensibility'
            ]
          }
        }
      ]
    },
    {
      id: 'unit2',
      title: 'Unit II: Process Management',
      duration: '20 Hours',
      icon: Cpu,
      topics: [
        {
          id: 'processes',
          title: 'Process Concepts',
          duration: '5 hours',
          content: {
            definition: `A process is a program in execution. It includes the program code, current activity (program counter), stack, data section, and heap.`,
            
            functions: [
              'Process Creation - fork(), exec() system calls',
              'Process States - New, Ready, Running, Waiting, Terminated',
              'Process Control Block (PCB) - Data structure storing process information',
              'Process Scheduling - Determining which process runs when',
              'Context Switching - Saving and restoring process state',
              'Inter-process Communication (IPC) - Processes sharing data'
            ],
            
            examples: {
              simple: `Simple Example: When you open a calculator app, the OS creates a process with its own memory space, program counter, and registers.`,
              complex: `Complex Example: In a web server handling thousands of concurrent requests, each request might spawn a new process or thread. Consider Apache HTTP server: when a request arrives, the master process creates a worker process that loads the requested PHP script. This worker process has its own memory space containing the PHP interpreter, the script code, session variables, and database connections. The OS maintains a PCB for each worker process containing its process ID, parent process ID, CPU registers, memory pointers, open file descriptors, and scheduling information. When the CPU switches between serving different requests, it performs context switching - saving the current process's register values and memory pointers to its PCB, and loading another process's state from its PCB. This enables the server to handle multiple requests simultaneously while maintaining isolation between different user sessions.`
            },
            
            keyPoints: [
              'Process is an active entity, program is passive',
              'Each process has unique process identifier (PID)',
              'Process state changes based on system events',
              'PCB contains all process-related information'
            ]
          }
        },
        {
          id: 'cpu-scheduling',
          title: 'CPU Scheduling',
          duration: '8 hours',
          content: {
            definition: `CPU scheduling is the process of determining which process in the ready queue gets to execute next when the CPU becomes available.`,
            
            functions: [
              'First-Come, First-Served (FCFS) - Processes executed in arrival order',
              'Shortest Job First (SJF) - Process with shortest burst time first',
              'Priority Scheduling - Processes executed based on priority',
              'Round Robin (RR) - Each process gets equal time slice',
              'Multilevel Queue - Separate queues for different process types',
              'Multilevel Feedback Queue - Processes can move between queues'
            ],
            
            examples: {
              simple: `Simple Example: In Round Robin with time quantum 4ms, if processes P1, P2, P3 need 10ms, 6ms, 8ms respectively, they execute as: P1(4ms), P2(4ms), P3(4ms), P1(4ms), P2(2ms), P3(4ms), P1(2ms).`,
              complex: `Complex Example: Consider a modern operating system running on a multi-core server with different types of processes: system processes (high priority), interactive applications (medium priority), and background tasks (low priority). The scheduler uses a multilevel feedback queue system with three queues. Queue 1 (highest priority) uses Round Robin with 2ms time quantum for interactive processes like text editors and web browsers to ensure responsive user experience. Queue 2 (medium priority) uses Round Robin with 8ms time quantum for system processes like file indexing. Queue 3 (lowest priority) uses FCFS for background processes like backup operations. If a process in Queue 1 uses its full time quantum, it's demoted to Queue 2. If it uses the full quantum in Queue 2, it goes to Queue 3. However, if a process voluntarily gives up CPU (like waiting for user input), it stays in its current queue. This aging mechanism prevents starvation - processes in lower queues are periodically promoted. The scheduler also considers CPU affinity (keeping processes on the same core they previously ran on to utilize cache locality) and load balancing across multiple cores.`
            },
            
            keyPoints: [
              'Scheduling algorithms optimize different metrics (response time, throughput, fairness)',
              'Preemptive vs non-preemptive scheduling',
              'Time quantum selection affects system performance',
              'Modern systems use hybrid approaches combining multiple algorithms'
            ]
          }
        },
        {
          id: 'multithreading',
          title: 'Multithreading',
          duration: '7 hours',
          content: {
            definition: `Multithreading is the ability of a CPU or a single core in a multi-core processor to execute multiple threads concurrently, where threads are lightweight processes that share the same memory space.`,
            
            functions: [
              'Thread Creation - pthread_create(), CreateThread()',
              'Thread Types - User-level threads, Kernel-level threads',
              'Thread Models - Many-to-One, One-to-One, Many-to-Many',
              'Thread Synchronization - Mutex, Semaphores, Condition Variables',
              'Thread Pool - Pre-created threads for task execution',
              'Thread Local Storage - Per-thread private data'
            ],
            
            examples: {
              simple: `Simple Example: A web browser uses multiple threads - one for the user interface, one for downloading files, and one for rendering web pages, all running concurrently.`,
              complex: `Complex Example: Consider a modern video game engine running on a multi-core processor. The main thread handles game logic and coordinates other threads. A dedicated render thread manages graphics operations, continuously updating the display at 60 FPS while accessing shared scene data through thread-safe mechanisms. A physics thread calculates collisions, gravity, and object movements using its own thread pool for parallel processing of multiple objects. An audio thread manages sound mixing and playback with real-time constraints. Network threads handle multiplayer communication - one for receiving packets and one for sending updates. Each thread has its own stack but shares the game's memory space containing textures, models, and game state. Synchronization is critical: the physics thread must complete calculations before the render thread draws the frame. This is achieved using condition variables and mutexes. For example, when the physics thread finishes updating object positions, it signals the render thread via a condition variable. The render thread waits for this signal before accessing the updated positions, preventing race conditions where it might render objects at incorrect positions.`
            },
            
            keyPoints: [
              'Threads share memory space but have separate stacks',
              'Context switching between threads is faster than processes',
              'Synchronization is crucial to prevent race conditions',
              'Proper thread design improves application performance and responsiveness'
            ]
          }
        }
      ]
    },
    {
      id: 'unit3',
      title: 'Unit III: Process Synchronization',
      duration: '10 Hours',
      icon: Lock,
      topics: [
        {
          id: 'synchronization',
          title: 'Process Synchronization Overview',
          duration: '3 hours',
          content: {
            definition: `Process synchronization is the coordination of simultaneous processes to ensure data consistency and prevent race conditions when processes access shared resources.`,
            
            functions: [
              'Critical Section Problem - Protecting shared data access',
              'Race Conditions - Uncontrolled access to shared resources',
              'Mutual Exclusion - Only one process accesses critical section',
              'Progress Requirement - Selection of next process to enter critical section',
              'Bounded Waiting - Limit on process waiting time',
              'Synchronization Primitives - Locks, semaphores, monitors'
            ],
            
            examples: {
              simple: `Simple Example: Two processes trying to update the same bank account balance simultaneously could result in incorrect final balance without synchronization.`,
              complex: `Complex Example: Consider an online ticket booking system handling thousands of concurrent users trying to book seats for a popular movie. Multiple server processes access a shared database containing seat availability. Without proper synchronization, two customers might simultaneously check seat A1, both find it available, and both complete the booking, leading to double-booking. To prevent this, the system uses database transactions with locking mechanisms. When a customer selects seat A1, the process acquires an exclusive lock on that seat record. Other processes trying to access the same seat must wait. The booking process involves multiple steps: checking availability, updating seat status to 'reserved', processing payment, and confirming booking. All these operations are wrapped in an atomic transaction. If payment fails, the transaction rolls back and releases the lock. Additionally, the system implements a timeout mechanism - if a customer doesn't complete booking within 10 minutes, the reservation expires and the seat becomes available again. This requires coordinating between multiple processes: one monitoring timeouts, others handling new bookings, and database processes managing locks and transactions.`
            },
            
            keyPoints: [
              'Synchronization prevents data inconsistency',
              'Critical section must be executed atomically',
              'Proper synchronization ensures system correctness',
              'Deadlock prevention is essential in synchronization design'
            ]
          }
        },
        {
          id: 'deadlocks',
          title: 'Deadlocks',
          duration: '7 hours',
          content: {
            definition: `A deadlock is a situation where a set of processes are blocked indefinitely, with each process waiting for a resource that is held by another process in the set.`,
            
            functions: [
              'Deadlock Conditions - Mutual exclusion, Hold and wait, No preemption, Circular wait',
              'Deadlock Prevention - Eliminating one of the four conditions',
              'Deadlock Avoidance - Safe state algorithms like Banker\'s algorithm',
              'Deadlock Detection - Resource allocation graphs and detection algorithms',
              'Deadlock Recovery - Process termination or resource preemption',
              'Resource Allocation Graph - Visual representation of resource dependencies'
            ],
            
            examples: {
              simple: `Simple Example: Process P1 holds Resource A and waits for Resource B, while Process P2 holds Resource B and waits for Resource A, creating a deadlock.`,
              complex: `Complex Example: Consider a database management system with multiple concurrent transactions accessing different tables. Transaction T1 needs to update customer records (Table A) and then order records (Table B). Transaction T2 needs to update order records (Table B) first, then customer records (Table A). At time t1, T1 locks Table A and T2 locks Table B. At time t2, T1 requests a lock on Table B (held by T2) and T2 requests a lock on Table A (held by T1). This creates a deadlock. The database system uses a wait-for graph to detect this situation - if T1 waits for T2 and T2 waits for T1, a cycle exists indicating deadlock. The system can resolve this using several strategies: 1) Deadlock prevention by ordering resources (always acquire locks on tables in alphabetical order), 2) Deadlock avoidance using techniques like two-phase locking where transactions acquire all needed locks before starting, or 3) Deadlock detection and recovery by choosing a victim transaction to rollback (often the one with least work done or lowest priority). Modern systems also use timeout mechanisms - if a transaction waits too long for a resource, it assumes deadlock and voluntarily releases its resources and retries later.`
            },
            
            keyPoints: [
              'All four Coffman conditions must be present for deadlock',
              'Prevention is more efficient than detection and recovery',
              'Banker\'s algorithm ensures system remains in safe state',
              'Resource ordering is a common deadlock prevention technique'
            ]
          }
        }
      ]
    }
  ];

  const filteredUnits = courseUnits.filter(unit =>
    unit.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    unit.topics.some(topic => 
      topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.content.definition.toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  if (selectedTopic) {
    const topic = courseUnits.flatMap(unit => unit.topics).find(t => t.id === selectedTopic);
    if (!topic) return null;

    return (
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => setSelectedTopic(null)}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6 font-medium"
        >
          ← Back to Topics
        </button>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-8 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-800 mb-2">{topic.title}</h1>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {topic.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <FileText className="w-4 h-4" />
                    Detailed Notes
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => addBookmark(topic.id)}
                  className="p-2 hover:bg-white rounded-lg transition-colors"
                  title="Bookmark this topic"
                >
                  <Star className="w-5 h-5 text-gray-400 hover:text-yellow-500" />
                </button>
                <button
                  onClick={() => markAsRead(topic.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                    readTopics.has(topic.id)
                      ? 'bg-green-100 text-green-700'
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  <CheckCircle className="w-4 h-4" />
                  {readTopics.has(topic.id) ? 'Completed' : 'Mark as Read'}
                </button>
              </div>
            </div>
          </div>

          <div className="p-8 space-y-8">
            {/* Definition */}
            <section>
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-600" />
                Definition & Overview
              </h2>
              <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg">
                <p className="text-gray-700 leading-relaxed">{topic.content.definition}</p>
              </div>
            </section>

            {/* Key Functions/Concepts */}
            <section>
              <h2 className="text-xl font-bold text-gray-800 mb-4">Key Concepts & Functions</h2>
              <div className="grid gap-4">
                {topic.content.functions.map((func, index) => (
                  <div key={index} className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                        {index + 1}
                      </div>
                      <p className="text-gray-700 flex-1">{func}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Examples */}
            <section>
              <h2 className="text-xl font-bold text-gray-800 mb-4">Examples</h2>
              <div className="space-y-6">
                <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                  <h3 className="font-semibold text-green-800 mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    Simple Example
                  </h3>
                  <p className="text-gray-700 leading-relaxed">{topic.content.examples.simple}</p>
                </div>
                
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
                  <h3 className="font-semibold text-purple-800 mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                    Complex Example
                  </h3>
                  <p className="text-gray-700 leading-relaxed">{topic.content.examples.complex}</p>
                </div>
              </div>
            </section>

            {/* Key Points */}
            <section>
              <h2 className="text-xl font-bold text-gray-800 mb-4">Key Points to Remember</h2>
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
                <ul className="space-y-3">
                  {topic.content.keyPoints.map((point, index) => (
                    <li key={index} className="flex items-start gap-3 text-gray-700">
                      <CheckCircle className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Study Notes</h1>
        <p className="text-gray-600">Comprehensive notes for Operating Systems course with detailed explanations and examples</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {filteredUnits.map(unit => {
          const Icon = unit.icon;
          return (
            <div key={unit.id} className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-800">{unit.title}</h2>
                    <p className="text-sm text-gray-500 flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {unit.duration}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-3">
                {unit.topics.map(topic => (
                  <button
                    key={topic.id}
                    onClick={() => setSelectedTopic(topic.id)}
                    className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-blue-50 rounded-lg transition-colors text-left group"
                  >
                    <div className="flex items-center gap-3">
                      {readTopics.has(topic.id) ? (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      ) : (
                        <BookOpen className="w-5 h-5 text-gray-400 group-hover:text-blue-500" />
                      )}
                      <div>
                        <div className="font-medium text-gray-800">{topic.title}</div>
                        <div className="text-xs text-gray-500">{topic.duration}</div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-blue-500" />
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};