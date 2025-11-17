import { Link } from 'react-router-dom';
import { PlayCircle, PauseCircle, CheckCircle2, ChevronRight } from 'lucide-react';
import { WORK_TYPE_LABELS, getTimelineForWorkType, calculateProgress } from '../utils/timelines';

export default function ProjectCard({ project }) {
  const timeline = getTimelineForWorkType(project.workType);
  const progress = calculateProgress(timeline, project.completedPhases || []);

  // Calcola progress per ogni episodio
  const episodesWithProgress = (project.episodes || []).map(episode => {
    const episodeTimeline = getTimelineForWorkType(episode.workType);
    const episodeProgress = calculateProgress(episodeTimeline, episode.completedPhases || []);
    return { ...episode, progress: episodeProgress };
  });

  const getStatusConfig = (status) => {
    switch (status) {
      case 'active':
        return {
          icon: PlayCircle,
          label: 'Attiva',
          color: 'text-green-600',
          bgColor: 'bg-green-50',
          borderColor: 'border-green-200'
        };
      case 'suspended':
        return {
          icon: PauseCircle,
          label: 'Sospesa',
          color: 'text-yellow-600',
          bgColor: 'bg-yellow-50',
          borderColor: 'border-yellow-200'
        };
      case 'completed':
        return {
          icon: CheckCircle2,
          label: 'Conclusa',
          color: 'text-primary-600',
          bgColor: 'bg-primary-50',
          borderColor: 'border-primary-200'
        };
      default:
        return {
          icon: PlayCircle,
          label: 'Attiva',
          color: 'text-gray-600',
          bgColor: 'bg-gray-50',
          borderColor: 'border-gray-200'
        };
    }
  };

  const statusConfig = getStatusConfig(project.status);
  const StatusIcon = statusConfig.icon;

  return (
    <Link
      to={`/project/${project.id}`}
      className="block bg-white rounded-lg border border-gray-200 hover:shadow-lg transition-shadow"
    >
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 mb-2">{project.name}</h3>
            <p className="text-sm text-gray-600 line-clamp-2">{project.description}</p>
            <p className="text-xs text-gray-500 mt-2">
              {WORK_TYPE_LABELS[project.workType]}
            </p>
          </div>

          <div className={`flex items-center gap-2 px-3 py-1.5 ${statusConfig.bgColor} ${statusConfig.borderColor} border rounded-lg`}>
            <StatusIcon className={`w-4 h-4 ${statusConfig.color}`} />
            <span className={`text-sm font-medium ${statusConfig.color}`}>
              {statusConfig.label}
            </span>
          </div>
        </div>

        {/* Barra di avanzamento principale */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Avanzamento</span>
            <span className="text-sm font-bold text-primary-600">{progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className="h-full bg-primary-600 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Episodi (se presenti) */}
        {episodesWithProgress.length > 0 && (
          <div className="space-y-2 pt-4 border-t border-gray-100">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">
              Episodi ({episodesWithProgress.length})
            </p>
            {episodesWithProgress.slice(0, 3).map((episode, index) => (
              <div key={episode.id || index} className="flex items-center gap-3">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-700">{episode.name}</span>
                    <span className="text-xs font-medium text-gray-600">{episode.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="h-full bg-primary-400 rounded-full transition-all duration-500"
                      style={{ width: `${episode.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
            {episodesWithProgress.length > 3 && (
              <p className="text-xs text-gray-500 italic">
                +{episodesWithProgress.length - 3} altri episodi
              </p>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
          <div className="text-xs text-gray-500">
            {project.createdAt && (
              <>
                Creata il {new Date(project.createdAt.toDate()).toLocaleDateString('it-IT')}
              </>
            )}
          </div>
          <div className="flex items-center gap-1 text-primary-600 text-sm font-medium">
            <span>Visualizza</span>
            <ChevronRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </Link>
  );
}
