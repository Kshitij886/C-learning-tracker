# C Systems Programming Roadmap

A comprehensive interactive learning platform designed to guide developers from "I know C syntax" to understanding how computers, operating systems, and runtimes really work.

🌐 **Live Demo:** https://c-learning-tracker-740w594ys-kshitij-khatris-projects.vercel.app/

## 📚 Overview

This project provides a structured curriculum for mastering systems programming in C. It covers everything from low-level memory management to advanced OS concepts, with interactive quizzes and progress tracking to keep you engaged throughout your learning journey.

## 🎯 Learning Path

The curriculum is organized into **7 progressive phases**:

1. **Phase 1: Core Low-Level Foundations**
   - Memory & Data Representation
   - Stack vs heap, malloc/free internals
   - Cache lines, alignment, struct layout
   - Valgrind, sanitizers, and debugging

2. **Phase 2: Concurrency Fundamentals**
   - Threading basics and synchronization
   - Mutexes, condition variables, semaphores
   - Race conditions and deadlocks
   - Memory models and atomics

3. **Phase 3: Operating Systems Basics**
   - Process management and IPC
   - File systems and I/O
   - Virtual memory and paging
   - Kernel fundamentals

4. **Phase 4: Advanced Networking**
   - Socket programming and protocols
   - TCP/IP stack implementation
   - Non-blocking I/O and multiplexing
   - Performance optimization

5. **Phase 5: Performance & Optimization**
   - Profiling and benchmarking
   - CPU optimization techniques
   - SIMD and vectorization
   - Memory optimization strategies

6. **Phase 6: Systems Design Patterns**
   - Common architectures
   - Scalability considerations
   - Load balancing and caching
   - Fault tolerance

7. **Phase 7: Real-World Projects**
   - Putting it all together
   - Building production systems
   - Advanced debugging techniques
   - Performance tuning case studies

## ✨ Features

- **Interactive Curriculum** - Organized topics with detailed explanations
- **Progress Tracking** - Mark topics as complete and track your advancement
- **Quiz System** - Test your knowledge at the end of each phase with scoring
- **Responsive Design** - Fully responsive UI built with React and Tailwind CSS
- **Dark Theme** - Comfortable dark theme optimized for programming environments
- **Phase Navigation** - Intuitive sidebar to jump between phases

## 🛠️ Tech Stack

- **Frontend Framework:** React 19
- **Build Tool:** Vite 7.2
- **Styling:** Tailwind CSS 4.1 + Tailwind Merge
- **Language:** TypeScript 5.9
- **Icons:** Lucide React
- **Deployment:** Vercel

### Dependencies

```json
{
  "react": "19.2.3",
  "react-dom": "19.2.3",
  "tailwindcss": "4.1.17",
  "lucide-react": "^0.562.0",
  "clsx": "2.1.1",
  "tailwind-merge": "3.4.0"
}
```

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ (LTS recommended)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd c-systems-programming-roadmap
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`

### Available Scripts

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── PhaseView.tsx          # Phase content display
│   ├── QuizModal.tsx          # Quiz modal and questions
│   └── layout/
│       └── Sidebar.tsx        # Navigation sidebar
├── data/
│   └── curriculum.ts          # All curriculum content and questions
├── hooks/
│   └── useProgress.ts         # Progress tracking hook
├── utils/
│   └── cn.ts                  # Utility functions
├── App.tsx                    # Main app component
├── main.tsx                   # React entry point
└── index.css                  # Global styles
```

## 🎓 How to Use

1. **Select a Phase** - Choose a phase from the sidebar to explore its topics
2. **Review Topics** - Read through the topics and concepts in each phase
3. **Take Quizzes** - Complete quizzes at the end of each phase to test your understanding
4. **Track Progress** - Your progress is automatically saved as you complete topics
5. **Advance** - Unlock the next phase by completing quizzes

## 🔄 Progress Tracking

- Topics are marked as complete when you manually check them off
- Phases show a completion indicator (number or checkmark) in the sidebar
- Quiz scores are recorded and displayed
- Progress is persisted in browser storage for future sessions

## 📋 Quiz System

- **Multiple Choice Questions** - Carefully crafted questions for each topic
- **Instant Feedback** - Get immediate results after completing a quiz
- **Score Tracking** - View your performance metrics
- **Topic Coverage** - Quizzes cover all major concepts in each phase

## 🌐 Deployment

This project is deployed on **Vercel** with automatic deployment from the main branch.

**Production URL:** https://c-learning-tracker-740w594ys-kshitij-khatris-projects.vercel.app/

### Deploy Your Own

1. **Push to GitHub**
   ```bash
   git push origin main
   ```

2. **Connect to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Import your GitHub repository
   - Vercel will automatically detect Vite configuration
   - Click "Deploy"

3. **Automatic Deployments**
   - Every push to main branch triggers automatic deployment
   - Preview deployments for pull requests

## 🔧 Configuration

### Vite Configuration

The project uses `vite.config.ts` for build configuration with:
- React plugin for JSX transformation
- Tailwind CSS Vite plugin
- Single file output plugin for bundled builds

### TypeScript Configuration

Configured in `tsconfig.json` with:
- Path aliases (`@/` for src directory)
- JSX support
- ES2020 target with ESNext module format

## 📝 Learning Resources

This curriculum teaches:
- **Memory Management** - Deep dive into allocation, deallocation, and optimization
- **Concurrency** - Multi-threading, synchronization, and avoiding pitfalls
- **OS Internals** - How processes, memory, and I/O actually work
- **Performance** - Profiling, optimization, and real-world tuning
- **Systems Design** - Architectural patterns for scalable systems

## 🤝 Contributing

Contributions are welcome! Areas for improvement:
- Additional quiz questions and topics
- Code examples for each concept
- Visual diagrams and illustrations
- More interactive components
- Curated external resources links

## 📄 License

This project is open source and available under the MIT License.

## 🎯 Learning Goal

> Move from "I know C syntax" to understanding how computers, OSes, and runtimes really work.

This roadmap provides the structured path to achieve that goal. Whether you're preparing for systems-level development, interviews, or simply want to deepen your understanding of computer systems, this curriculum has you covered.

## 💡 Tips for Success

1. **Be Patient** - Systems programming takes time to master
2. **Practice** - Write code alongside the theory
3. **Experiment** - Modify examples and observe the results
4. **Persist** - Some concepts require multiple exposures
5. **Build Projects** - Apply what you learn to real problems

---

**Last Updated:** January 2026

For questions, suggestions, or contributions, please reach out!
