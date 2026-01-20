import { useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { PhaseView } from '@/components/PhaseView';
import { QuizModal } from '@/components/QuizModal';
import { curriculum, projects } from '@/data/curriculum';
import { useProgress } from '@/hooks/useProgress';
import { Terminal, Code, Cpu } from 'lucide-react';

export function App() {
  const [currentPhaseId, setCurrentPhaseId] = useState(curriculum[0].id);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  
  const { 
    completedTopics, 
    completedPhases, 
    phaseScores,
    toggleTopic, 
    completePhase,
    getPhaseScore 
  } = useProgress();

  const currentPhase = curriculum.find(p => p.id === currentPhaseId) || curriculum[0];
  const currentProjects = projects.filter(p => p.phaseId === currentPhaseId);

  const handleStartQuiz = () => {
    setIsQuizOpen(true);
  };

  const handleQuizComplete = (score: number) => {
    completePhase(currentPhaseId, score);
    // Maybe wait a bit before closing?
    // The modal handles its own completion state, so we can just close it when user clicks "Continue"
    // But here we receive the callback.
    // Actually the modal has a "Continue" button that calls onClose in my implementation?
    // Let's check QuizModal implementation.
    // Ah, onClose is passed to "Continue Learning" button.
    // onComplete is called when quiz finishes to update state.
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      <Sidebar 
        phases={curriculum}
        currentPhaseId={currentPhaseId}
        onSelectPhase={setCurrentPhaseId}
        completedPhases={completedPhases}
      />
      
      <main className="flex-1 overflow-y-auto">
        <PhaseView 
          phase={currentPhase}
          completedTopics={completedTopics}
          onToggleTopic={toggleTopic}
          onStartQuiz={handleStartQuiz}
          phaseScore={getPhaseScore(currentPhaseId)}
        />

        {currentProjects.length > 0 && (
          <div className="max-w-4xl mx-auto px-8 pb-12">
            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Terminal className="w-6 h-6 text-slate-700" />
              Phase Projects
            </h3>
            <div className="grid gap-6 md:grid-cols-2">
              {currentProjects.map(project => (
                <div key={project.id} className="bg-slate-900 text-slate-300 rounded-xl p-6 border border-slate-800 shadow-xl">
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 bg-indigo-500/10 rounded-lg">
                      <Code className="w-6 h-6 text-indigo-400" />
                    </div>
                    <span className="text-xs font-mono text-indigo-400 bg-indigo-500/10 px-2 py-1 rounded">
                      PROJECT
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2">{project.title}</h4>
                  <p className="text-sm text-slate-400 leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <div className="flex gap-2">
                    <button className="text-xs font-medium px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-md transition-colors text-white">
                      View Specs
                    </button>
                    {/* Placeholder for project status */}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="max-w-4xl mx-auto px-8 pb-8 text-center text-slate-400 text-sm">
           <div className="inline-flex items-center gap-2 opacity-50">
             <Cpu className="w-4 h-4" />
             <span>Systems Programming Track</span>
           </div>
        </div>
      </main>

      {isQuizOpen && (
        <QuizModal 
          questions={currentPhase.questions}
          onClose={() => setIsQuizOpen(false)}
          onComplete={handleQuizComplete}
        />
      )}
    </div>
  );
}
