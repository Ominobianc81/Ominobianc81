import { useState } from 'react';
import { updateDoc, doc, arrayUnion, arrayRemove } from 'firebase/firestore';
import { db } from '../services/firebase';
import { Plus, Trash2, Edit2, ChevronDown, ChevronUp, CheckCircle2, Circle } from 'lucide-react';
import { WORK_TYPES, WORK_TYPE_LABELS, getTimelineForWorkType, calculateProgress } from '../utils/timelines';

export default function EpisodesList({ projectId, project }) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [expandedEpisode, setExpandedEpisode] = useState(null);

  const handleAddEpisode = async (episodeData) => {
    try {
      const newEpisode = {
        id: Date.now().toString(),
        ...episodeData,
        completedPhases: [],
        createdAt: new Date().toISOString()
      };

      await updateDoc(doc(db, 'projects', projectId), {
        episodes: arrayUnion(newEpisode)
      });

      setShowAddModal(false);
    } catch (error) {
      console.error('Errore aggiunta episodio:', error);
    }
  };

  const handleDeleteEpisode = async (episodeId) => {
    if (!confirm('Sei sicuro di voler eliminare questo episodio?')) return;

    try {
      const episodeToDelete = project.episodes.find(e => e.id === episodeId);
      await updateDoc(doc(db, 'projects', projectId), {
        episodes: arrayRemove(episodeToDelete)
      });
    } catch (error) {
      console.error('Errore eliminazione episodio:', error);
    }
  };

  const toggleEpisodePhase = async (episodeId, phaseId) => {
    try {
      const updatedEpisodes = project.episodes.map(episode => {
        if (episode.id === episodeId) {
          const isCompleted = episode.completedPhases?.includes(phaseId);
          return {
            ...episode,
            completedPhases: isCompleted
              ? episode.completedPhases.filter(id => id !== phaseId)
              : [...(episode.completedPhases || []), phaseId]
          };
        }
        return episode;
      });

      await updateDoc(doc(db, 'projects', projectId), {
        episodes: updatedEpisodes
      });
    } catch (error) {
      console.error('Errore toggle fase episodio:', error);
    }
  };

  const episodes = project.episodes || [];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">
          Episodi ({episodes.length})
        </h2>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
        >
          <Plus className="w-4 h-4" />
          Aggiungi Episodio
        </button>
      </div>

      {episodes.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <p className="text-sm">Nessun episodio ancora.</p>
          <p className="text-xs mt-2">
            Gli episodi sono sotto-progetti come varianti, collaudi, ecc.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {episodes.map(episode => {
            const timeline = getTimelineForWorkType(episode.workType);
            const progress = calculateProgress(timeline, episode.completedPhases || []);
            const isExpanded = expandedEpisode === episode.id;

            return (
              <div key={episode.id} className="border border-gray-200 rounded-lg overflow-hidden">
                {/* Episode Header */}
                <div className="p-4 bg-gray-50">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{episode.name}</h3>
                      <p className="text-xs text-gray-500 mt-1">
                        {WORK_TYPE_LABELS[episode.workType]}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setExpandedEpisode(isExpanded ? null : episode.id)}
                        className="p-2 hover:bg-gray-200 rounded transition"
                      >
                        {isExpanded ? (
                          <ChevronUp className="w-5 h-5 text-gray-600" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-gray-600" />
                        )}
                      </button>
                      <button
                        onClick={() => handleDeleteEpisode(episode.id)}
                        className="p-2 hover:bg-red-50 text-red-600 rounded transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-gray-600">Avanzamento</span>
                      <span className="text-sm font-bold text-primary-600">{progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                      <div
                        className="h-full bg-primary-400 rounded-full transition-all duration-500"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Episode Timeline (Expanded) */}
                {isExpanded && (
                  <div className="p-4 space-y-3 bg-white">
                    {timeline.map(phase => {
                      const isCompleted = episode.completedPhases?.includes(phase.id);

                      return (
                        <button
                          key={phase.id}
                          onClick={() => toggleEpisodePhase(episode.id, phase.id)}
                          className="w-full flex items-center gap-3 p-3 rounded-lg border hover:shadow-sm transition text-left"
                          style={{
                            borderColor: isCompleted ? '#93c5fd' : '#e5e7eb',
                            backgroundColor: isCompleted ? '#eff6ff' : '#ffffff'
                          }}
                        >
                          <div
                            className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${
                              isCompleted ? 'bg-primary-600' : 'bg-gray-200'
                            }`}
                          >
                            {isCompleted ? (
                              <CheckCircle2 className="w-4 h-4 text-white" />
                            ) : (
                              <Circle className="w-4 h-4 text-gray-400" />
                            )}
                          </div>
                          <div className="flex-1">
                            <p className={`text-sm ${isCompleted ? 'text-primary-900 font-medium' : 'text-gray-700'}`}>
                              {phase.name}
                            </p>
                          </div>
                          <span className={`text-xs font-medium ${isCompleted ? 'text-primary-700' : 'text-gray-500'}`}>
                            {phase.percentage}%
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Add Episode Modal */}
      {showAddModal && (
        <AddEpisodeModal
          onClose={() => setShowAddModal(false)}
          onSubmit={handleAddEpisode}
        />
      )}
    </div>
  );
}

// Modal per aggiungere episodio
function AddEpisodeModal({ onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    name: '',
    workType: WORK_TYPES.VARIANTE_SOSTANZIALE
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-xl font-bold text-gray-900">Nuovo Episodio</h3>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nome Episodio *
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="es. Variante 1 - Ampliamento"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Tipo di Lavoro *
            </label>
            <select
              value={formData.workType}
              onChange={(e) => setFormData({ ...formData, workType: e.target.value })}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              {Object.entries(WORK_TYPE_LABELS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
            >
              Annulla
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
            >
              Aggiungi Episodio
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
