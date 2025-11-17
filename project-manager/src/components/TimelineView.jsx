import { CheckCircle2, Circle, Clock } from 'lucide-react';

export default function TimelineView({ timeline, completedPhases = [], onTogglePhase }) {
  return (
    <div className="space-y-4">
      {timeline.map((phase, index) => {
        const isCompleted = completedPhases.includes(phase.id);
        const isFirst = index === 0;
        const isLast = index === timeline.length - 1;

        return (
          <div key={phase.id} className="relative">
            {/* Connecting Line */}
            {!isFirst && (
              <div className="absolute left-5 -top-4 w-0.5 h-4 bg-gray-300" />
            )}

            {/* Phase Item */}
            <button
              onClick={() => onTogglePhase(phase.id)}
              className="w-full flex items-start gap-4 p-4 rounded-lg border-2 transition-all hover:shadow-md group"
              style={{
                borderColor: isCompleted ? '#2563eb' : '#e5e7eb',
                backgroundColor: isCompleted ? '#eff6ff' : '#ffffff'
              }}
            >
              {/* Icon */}
              <div
                className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition ${
                  isCompleted
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-400 group-hover:bg-gray-200'
                }`}
              >
                {isCompleted ? (
                  <CheckCircle2 className="w-6 h-6" />
                ) : (
                  <Circle className="w-6 h-6" />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 text-left">
                <h3
                  className={`font-semibold mb-1 transition ${
                    isCompleted ? 'text-primary-900' : 'text-gray-900'
                  }`}
                >
                  {phase.name}
                </h3>
                <div className="flex items-center gap-4 text-sm">
                  <span
                    className={`font-medium ${
                      isCompleted ? 'text-primary-700' : 'text-gray-600'
                    }`}
                  >
                    {phase.percentage}% del progetto
                  </span>
                  {isCompleted && (
                    <span className="flex items-center gap-1 text-green-600">
                      <CheckCircle2 className="w-4 h-4" />
                      Completato
                    </span>
                  )}
                </div>
              </div>

              {/* Percentage Badge */}
              <div
                className={`flex-shrink-0 px-3 py-1 rounded-full text-sm font-bold ${
                  isCompleted
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 text-gray-700'
                }`}
              >
                {phase.percentage}%
              </div>
            </button>
          </div>
        );
      })}

      {/* Legend */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
        <p className="text-sm text-gray-600">
          <strong>Suggerimento:</strong> Clicca su una fase per contrassegnarla come completata.
          La percentuale di avanzamento del progetto si aggiornerà automaticamente.
        </p>
      </div>
    </div>
  );
}
