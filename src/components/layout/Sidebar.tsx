import { Phase } from '@/data/curriculum';
import { CheckCircle, Circle, Lock } from 'lucide-react';
import { cn } from '@/utils/cn';

interface SidebarProps {
  phases: Phase[];
  currentPhaseId: string;
  onSelectPhase: (id: string) => void;
  completedPhases: string[];
}

export function Sidebar({ phases, currentPhaseId, onSelectPhase, completedPhases }: SidebarProps) {
  return (
    <div className="w-64 bg-slate-900 text-slate-300 h-screen overflow-y-auto flex-shrink-0 border-r border-slate-800">
      <div className="p-6">
        <h1 className="text-xl font-bold text-white mb-2">Systems Track</h1>
        <p className="text-xs text-slate-500 uppercase tracking-wider">Curriculum</p>
      </div>
      <nav className="space-y-1 px-3">
        {phases.map((phase, index) => {
          const isCompleted = completedPhases.includes(phase.id);
          const isActive = currentPhaseId === phase.id;
          // Unlock if previous phase is completed or it's the first one
          // Actually, let's keep it open for now to allow exploration, or strictly sequential?
          // The prompt implies a track "move from X to Y", but usually people want to see what's ahead.
          // Let's just visually indicate status.
          
          return (
            <button
              key={phase.id}
              onClick={() => onSelectPhase(phase.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-3 text-sm font-medium rounded-md transition-colors",
                isActive 
                  ? "bg-indigo-600 text-white" 
                  : "hover:bg-slate-800 text-slate-400"
              )}
            >
              {isCompleted ? (
                <CheckCircle className="w-5 h-5 text-emerald-500" />
              ) : (
                <div className={cn(
                  "w-5 h-5 rounded-full border-2 flex items-center justify-center text-xs",
                   isActive ? "border-white text-white" : "border-slate-600 text-slate-600"
                )}>
                  {index + 1}
                </div>
              )}
              <div className="text-left">
                <div className="line-clamp-1">{phase.title.split(':')[0]}</div>
                <div className={cn("text-xs font-normal line-clamp-1 opacity-80", isActive ? "text-indigo-200" : "text-slate-500")}>
                  {phase.title.split(':')[1]?.trim() || phase.description}
                </div>
              </div>
            </button>
          );
        })}
      </nav>
      
      <div className="mt-8 px-6">
        <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-800">
          <h3 className="text-sm font-medium text-white mb-2">Goal</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Move from "I know C syntax" to understanding how computers, OSes, and runtimes really work.
          </p>
        </div>
      </div>
    </div>
  );
}
