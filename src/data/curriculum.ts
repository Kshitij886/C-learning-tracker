export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
}

export interface Topic {
  id: string;
  title: string;
}

export interface Phase {
  id: string;
  title: string;
  description: string;
  topics: Topic[];
  questions: Question[];
}

export const curriculum: Phase[] = [
  {
    id: "phase-1",
    title: "Phase 1: Core Low-Level Foundations",
    description: "Memory & Data Representation, C as a Portable Assembly Language",
    topics: [
      { id: "p1-stack-heap", title: "Stack vs heap (real behavior)" },
      { id: "p1-lifetimes", title: "Object lifetimes" },
      { id: "p1-malloc", title: "malloc/free internals" },
      { id: "p1-fragmentation", title: "Fragmentation" },
      { id: "p1-alignment", title: "Alignment & padding" },
      { id: "p1-cache", title: "Cache lines & false sharing" },
      { id: "p1-struct", title: "Struct layout & bit fields" },
      { id: "p1-endianness", title: "Endianness" },
      { id: "p1-leaks", title: "Memory leaks & use-after-free" },
      { id: "p1-valgrind", title: "Valgrind & sanitizers" },
      { id: "p1-allocator", title: "Writing your own allocator (arena, pool, slab)" },
      { id: "p1-ub", title: "Undefined behavior" },
      { id: "p1-strict-aliasing", title: "Strict aliasing" },
      { id: "p1-keywords", title: "volatile, restrict, inline" },
      { id: "p1-abi", title: "ABI & calling conventions" },
      { id: "p1-header", title: "Header vs source design" },
      { id: "p1-linker", title: "Linkers, object files, symbols" },
      { id: "p1-libs", title: "Static vs dynamic libraries" },
    ],
    questions: [
      {
        id: "q1-1",
        text: "Which of the following creates a variable on the stack?",
        options: [
          "int *x = malloc(sizeof(int));",
          "int x = 10;",
          "static int x = 10;",
          "extern int x;"
        ],
        correctAnswer: 1
      },
      {
        id: "q1-2",
        text: "What is false sharing?",
        options: [
          "Two threads reading the same variable.",
          "Two threads modifying different variables on the same cache line.",
          "A variable being shared without a mutex.",
          "The CPU incorrectly predicting a branch."
        ],
        correctAnswer: 1
      },
      {
        id: "q1-3",
        text: "What does the 'restrict' keyword tell the compiler?",
        options: [
          "The variable cannot be modified.",
          "The pointer is the only way to access the underlying object in its scope.",
          "The function cannot be inlined.",
          "The variable is volatile."
        ],
        correctAnswer: 1
      },
      {
        id: "q1-4",
        text: "Which scenario leads to memory fragmentation?",
        options: [
          "Allocating large contiguous blocks.",
          "Frequent allocation and deallocation of different sized blocks.",
          "Using stack memory only.",
          "Using static variables."
        ],
        correctAnswer: 1
      },
      {
        id: "q1-5",
        text: "Why is data alignment important?",
        options: [
          "It makes the code look cleaner.",
          "CPUs access memory more efficiently when data is aligned to word boundaries.",
          "It reduces the size of the executable.",
          "It is required by the C standard for all types."
        ],
        correctAnswer: 1
      }
    ]
  },
  {
    id: "phase-2",
    title: "Phase 2: Build Your Own Core Library",
    description: "Containers & Utilities",
    topics: [
      { id: "p2-vector", title: "Dynamic array (vector)" },
      { id: "p2-string", title: "String library" },
      { id: "p2-hashmap", title: "Hash map" },
      { id: "p2-ll", title: "Linked list" },
      { id: "p2-ring", title: "Ring buffer" },
      { id: "p2-file", title: "File abstraction" },
      { id: "p2-log", title: "Logging system" },
      { id: "p2-error", title: "Error handling system" },
      { id: "p2-tests", title: "Unit tests and benchmarks" },
    ],
    questions: [
      {
        id: "q2-1",
        text: "When implementing a dynamic array (vector), what is the typical growth factor?",
        options: [
          "Add 1 element at a time.",
          "Double the capacity.",
          "Triple the capacity.",
          "Increase by a fixed size (e.g., 10)."
        ],
        correctAnswer: 1
      },
      {
        id: "q2-2",
        text: "In a hash map, what is open addressing?",
        options: [
          "Storing values in a linked list at each bucket.",
          "Finding another slot within the array when a collision occurs.",
          "Allowing any thread to access the map.",
          "Using a public API."
        ],
        correctAnswer: 1
      },
      {
        id: "q2-3",
        text: "What is the primary advantage of a ring buffer?",
        options: [
          "Infinite storage.",
          "Fixed size and efficient FIFO operations without moving elements.",
          "Sorted elements.",
          "Key-value storage."
        ],
        correctAnswer: 1
      }
    ]
  },
  {
    id: "phase-3",
    title: "Phase 3: Systems Programming",
    description: "OS & POSIX, Networking & Async I/O",
    topics: [
      { id: "p3-fork", title: "fork, exec, wait" },
      { id: "p3-fd", title: "File descriptors" },
      { id: "p3-pipes", title: "Pipes & redirection" },
      { id: "p3-signals", title: "Signals" },
      { id: "p3-mmap", title: "mmap & shared memory" },
      { id: "p3-threads", title: "Threads (pthreads)" },
      { id: "p3-mutex", title: "Mutexes, atomics, condition variables" },
      { id: "p3-pools", title: "Thread pools & job systems" },
      { id: "p3-sockets", title: "TCP/UDP sockets" },
      { id: "p3-epoll", title: "epoll/select/poll" },
      { id: "p3-nonblock", title: "Non-blocking I/O" },
      { id: "p3-eventloop", title: "Event loops" },
      { id: "p3-async", title: "Async job dispatch" },
    ],
    questions: [
      {
        id: "q3-1",
        text: "What does 'fork()' return to the child process?",
        options: [
          "The PID of the parent.",
          "The PID of the child.",
          "0",
          "-1"
        ],
        correctAnswer: 2
      },
      {
        id: "q3-2",
        text: "What is a file descriptor?",
        options: [
          "A string path to a file.",
          "A non-negative integer used to identify an open file/resource.",
          "A pointer to a FILE struct.",
          "A metadata block on disk."
        ],
        correctAnswer: 1
      },
      {
        id: "q3-3",
        text: "Which is generally more efficient for handling thousands of connections?",
        options: [
          "One thread per connection.",
          "select()",
          "epoll (Linux) / kqueue (BSD)",
          "Blocking I/O"
        ],
        correctAnswer: 2
      }
    ]
  },
  {
    id: "phase-4",
    title: "Phase 4: Performance & Architecture",
    description: "High-Performance Programming, Tooling & Debugging",
    topics: [
      { id: "p4-data-oriented", title: "Data-oriented design" },
      { id: "p4-cache-layout", title: "Cache-friendly layouts" },
      { id: "p4-simd", title: "SIMD basics" },
      { id: "p4-lock-free", title: "Lock-free structures" },
      { id: "p4-barriers", title: "Memory barriers" },
      { id: "p4-profiling", title: "Profiling & benchmarking" },
      { id: "p4-gdb", title: "gdb/lldb" },
      { id: "p4-valgrind-tool", title: "valgrind" },
      { id: "p4-perf", title: "perf" },
      { id: "p4-strace", title: "strace/ltrace" },
      { id: "p4-static", title: "static analyzers" },
      { id: "p4-fuzzing", title: "fuzzing" },
    ],
    questions: [
      {
        id: "q4-1",
        text: "What is the main goal of Data-Oriented Design?",
        options: [
          "Encapsulation and inheritance.",
          "Optimizing data layout for cache efficiency.",
          "Using databases for everything.",
          "Writing clear documentation."
        ],
        correctAnswer: 1
      },
      {
        id: "q4-2",
        text: "What does SIMD stand for?",
        options: [
          "Single Instruction, Multiple Data",
          "Simple Internal Memory Dump",
          "Synchronous Input Multiple Devices",
          "Static Inline Method Definition"
        ],
        correctAnswer: 0
      }
    ]
  },
  {
    id: "phase-5",
    title: "Phase 5: Advanced & Internals",
    description: "Runtime & OS Concepts, Language & Engine Topics",
    topics: [
      { id: "p5-virtual-mem", title: "Virtual memory" },
      { id: "p5-scheduling", title: "Scheduling basics" },
      { id: "p5-fs", title: "File system internals" },
      { id: "p5-elf", title: "ELF binaries" },
      { id: "p5-loaders", title: "Dynamic loaders" },
      { id: "p5-vm", title: "Bytecode VM" },
      { id: "p5-interpreter", title: "Interpreter" },
      { id: "p5-gc", title: "Garbage collection" },
      { id: "p5-jit", title: "JIT basics" },
      { id: "p5-plugins", title: "Plugin systems" },
    ],
    questions: [
      {
        id: "q5-1",
        text: "What component resolves symbols at runtime?",
        options: [
          "Compiler",
          "Dynamic Linker/Loader",
          "Assembler",
          "Pre-processor"
        ],
        correctAnswer: 1
      },
      {
        id: "q5-2",
        text: "What does a JIT compiler do?",
        options: [
          "Compiles code before execution starts.",
          "Interprets code line by line without compiling.",
          "Compiles bytecode to machine code during execution.",
          "Removes unused code."
        ],
        correctAnswer: 2
      }
    ]
  }
];

export const projects = [
  {
    id: "proj-1",
    title: "Project 1: Core Systems Library",
    description: "Custom allocator, Containers, File utilities, Logger, Test & benchmark framework",
    phaseId: "phase-2"
  },
  {
    id: "proj-2",
    title: "Project 2: Unix-Style Shell",
    description: "Command parsing, Pipes & redirection, Job control, Signals",
    phaseId: "phase-3"
  },
  {
    id: "proj-3",
    title: "Project 3: High-Performance Server",
    description: "epoll event loop, Thread pool, Async networking, Custom memory pools",
    phaseId: "phase-3"
  },
  {
    id: "proj-4",
    title: "Project 4: Language Runtime / VM",
    description: "Parser, Bytecode compiler, Interpreter, Garbage collector",
    phaseId: "phase-5"
  },
  {
    id: "proj-5",
    title: "Project 5: Low-Level Tools",
    description: "Memory profiler, Packet sniffer, Hex editor, Mini debugger, File indexer",
    phaseId: "phase-4"
  }
];
