import { Phase, Topic } from '@/data/curriculum';
import { CheckSquare, Square, Award } from 'lucide-react';
import { cn } from '@/utils/cn';

interface PhaseViewProps {
  phase: Phase;
  completedTopics: string[];
  onToggleTopic: (id: string) => void;
  onStartQuiz: () => void;
  phaseScore?: number;
}

export function PhaseView({ phase, completedTopics, onToggleTopic, onStartQuiz, phaseScore }: PhaseViewProps) {
  const completedCount = phase.topics.filter(t => completedTopics.includes(t.id)).length;
  const progress = Math.round((completedCount / phase.topics.length) * 100);
  const isAllTopicsCompleted = completedCount === phase.topics.length;

  return (
    <div className="max-w-4xl mx-auto p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-2">{phase.title}</h2>
        <p className="text-lg text-slate-600">{phase.description}</p>
        
        <div className="mt-6 flex items-center gap-4">
          <div className="flex-1 bg-slate-200 h-2 rounded-full overflow-hidden">
            <div 
              className="bg-indigo-600 h-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-sm font-medium text-slate-600">{progress}% Complete</span>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
          <h3 className="font-semibold text-slate-900">Topics Checklist</h3>
          {phaseScore !== undefined && (
             <div className="flex items-center gap-2 px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-sm font-medium">
               <Award className="w-4 h-4" />
               Score: {phaseScore}%
             </div>
          )}
        </div>
        <div className="divide-y divide-slate-100">
          {phase.topics.map((topic) => {
            const isChecked = completedTopics.includes(topic.id);
            return (
              <button
                key={topic.id}
                onClick={() => onToggleTopic(topic.id)}
                className="w-full text-left px-6 py-4 hover:bg-slate-50 transition-colors flex items-start gap-4 group"
              >
                <div className={cn(
                  "mt-0.5 flex-shrink-0 transition-colors",
                  isChecked ? "text-indigo-600" : "text-slate-300 group-hover:text-slate-400"
                )}>
                  {isChecked ? <CheckSquare className="w-5 h-5" /> : <Square className="w-5 h-5" />}
                </div>
                <div>
                  <span className={cn(
                    "block font-medium transition-colors",
                    isChecked ? "text-slate-900" : "text-slate-700"
                  )}>
                    {topic.title}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 flex justify-end">
        <button
          onClick={onStartQuiz}
          disabled={!isAllTopicsCompleted}
          className={cn(
            "px-6 py-3 rounded-lg font-semibold shadow-sm transition-all flex items-center gap-2",
            isAllTopicsCompleted
              ? "bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-md hover:-translate-y-0.5"
              : "bg-slate-200 text-slate-400 cursor-not-allowed"
          )}
        >
          <Award className="w-5 h-5" />
          {phaseScore !== undefined ? "Retake Test" : "Take Phase Test"}
        </button>
      </div>
    </div>
  );
}
