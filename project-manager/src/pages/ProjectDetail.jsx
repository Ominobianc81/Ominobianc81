import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { doc, getDoc, updateDoc, onSnapshot, arrayUnion, arrayRemove } from 'firebase/firestore';
import { db } from '../services/firebase';
import { useAuth } from '../contexts/AuthContext';
import {
  ArrowLeft,
  Settings,
  Plus,
  Clock,
  CheckCircle2,
  Circle
} from 'lucide-react';
import { WORK_TYPE_LABELS, getTimelineForWorkType, calculateProgress } from '../utils/timelines';
import TimelineView from '../components/TimelineView';
import EpisodesList from '../components/EpisodesList';
import NotesSection from '../components/NotesSection';
import ProjectTodos from '../components/ProjectTodos';

export default function ProjectDetail() {
  const { projectId } = useParams();
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editingStatus, setEditingStatus] = useState(false);

  // Carica il progetto in real-time
  useEffect(() => {
    if (!projectId) return;

    const projectRef = doc(db, 'projects', projectId);

    const unsubscribe = onSnapshot(projectRef, (doc) => {
      if (doc.exists()) {
        setProject({ id: doc.id, ...doc.data() });
      } else {
        navigate('/');
      }
      setLoading(false);
    }, (error) => {
      console.error('Errore caricamento progetto:', error);
      setLoading(false);
    });

    return unsubscribe;
  }, [projectId, navigate]);

  const handleStatusChange = async (newStatus) => {
    try {
      await updateDoc(doc(db, 'projects', projectId), {
        status: newStatus
      });
      setEditingStatus(false);
    } catch (error) {
      console.error('Errore aggiornamento stato:', error);
    }
  };

  const togglePhase = async (phaseId) => {
    try {
      const isCompleted = project.completedPhases?.includes(phaseId);

      if (isCompleted) {
        await updateDoc(doc(db, 'projects', projectId), {
          completedPhases: arrayRemove(phaseId)
        });
      } else {
        await updateDoc(doc(db, 'projects', projectId), {
          completedPhases: arrayUnion(phaseId)
        });
      }
    } catch (error) {
      console.error('Errore toggle fase:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-12 h-12 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-gray-600">Caricamento commessa...</p>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Commessa non trovata</p>
          <Link to="/" className="text-primary-600 hover:underline mt-2 inline-block">
            Torna alla dashboard
          </Link>
        </div>
      </div>
    );
  }

  const timeline = getTimelineForWorkType(project.workType);
  const progress = calculateProgress(timeline, project.completedPhases || []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link
              to="/"
              className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Torna alla Dashboard</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Project Header */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{project.name}</h1>
              <p className="text-gray-600 mb-3">{project.description}</p>
              <p className="text-sm text-gray-500">{WORK_TYPE_LABELS[project.workType]}</p>
            </div>

            {/* Status Selector */}
            <div className="relative">
              {editingStatus ? (
                <select
                  value={project.status}
                  onChange={(e) => handleStatusChange(e.target.value)}
                  onBlur={() => setEditingStatus(false)}
                  autoFocus
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="active">Attiva</option>
                  <option value="suspended">Sospesa</option>
                  <option value="completed">Conclusa</option>
                </select>
              ) : (
                <button
                  onClick={() => setEditingStatus(true)}
                  className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                >
                  <Settings className="w-4 h-4" />
                  <span className="capitalize">{project.status === 'active' ? 'Attiva' : project.status === 'suspended' ? 'Sospesa' : 'Conclusa'}</span>
                </button>
              )}
            </div>
          </div>

          {/* Progress Bar */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Avanzamento Totale</span>
              <span className="text-2xl font-bold text-primary-600">{progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
              <div
                className="h-full bg-primary-600 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Timeline & Episodes */}
          <div className="lg:col-span-2 space-y-8">
            {/* Timeline */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Timeline Progetto</h2>
              <TimelineView
                timeline={timeline}
                completedPhases={project.completedPhases || []}
                onTogglePhase={togglePhase}
              />
            </div>

            {/* Episodes */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <EpisodesList projectId={projectId} project={project} />
            </div>

            {/* Notes & Attachments */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <NotesSection projectId={projectId} project={project} />
            </div>
          </div>

          {/* Right Column - To-Do */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-24">
              <ProjectTodos
                projectId={projectId}
                userId={currentUser?.uid}
                projectName={project.name}
                projectDescription={project.description}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
