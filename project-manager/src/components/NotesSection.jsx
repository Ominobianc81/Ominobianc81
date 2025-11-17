import { useState, useRef } from 'react';
import { updateDoc, doc, arrayUnion } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../services/firebase';
import { FileText, Upload, Sparkles, Image as ImageIcon, X, Loader } from 'lucide-react';
import { summarizeNotes } from '../services/ai';

export default function NotesSection({ projectId, project }) {
  const [noteText, setNoteText] = useState('');
  const [uploading, setUploading] = useState(false);
  const [summarizing, setSummarizing] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [summary, setSummary] = useState('');
  const fileInputRef = useRef(null);
  const dropZoneRef = useRef(null);

  const notes = project.notes || [];
  const attachments = project.attachments || [];

  const handleAddNote = async () => {
    if (!noteText.trim()) return;

    try {
      await updateDoc(doc(db, 'projects', projectId), {
        notes: arrayUnion({
          id: Date.now().toString(),
          text: noteText,
          createdAt: new Date().toISOString()
        })
      });

      setNoteText('');
    } catch (error) {
      console.error('Errore aggiunta nota:', error);
    }
  };

  const handleFileUpload = async (files) => {
    if (!files || files.length === 0) return;

    try {
      setUploading(true);

      for (const file of files) {
        // Upload file to Firebase Storage
        const storageRef = ref(storage, `projects/${projectId}/${Date.now()}_${file.name}`);
        await uploadBytes(storageRef, file);
        const downloadURL = await getDownloadURL(storageRef);

        // Add attachment to project
        await updateDoc(doc(db, 'projects', projectId), {
          attachments: arrayUnion({
            id: Date.now().toString(),
            name: file.name,
            url: downloadURL,
            type: file.type,
            size: file.size,
            uploadedAt: new Date().toISOString()
          })
        });
      }
    } catch (error) {
      console.error('Errore upload file:', error);
      alert('Errore durante il caricamento del file');
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    handleFileUpload(files);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handlePaste = async (e) => {
    const items = e.clipboardData.items;

    for (const item of items) {
      if (item.type.indexOf('image') !== -1) {
        const file = item.getAsFile();
        await handleFileUpload([file]);
      }
    }
  };

  const handleSummarize = async () => {
    if (notes.length === 0) {
      alert('Nessuna nota da riassumere');
      return;
    }

    try {
      setSummarizing(true);
      const summaryText = await summarizeNotes(notes);
      setSummary(summaryText);
      setShowSummary(true);
    } catch (error) {
      console.error('Errore riassunto:', error);
      alert('Errore durante la generazione del riassunto');
    } finally {
      setSummarizing(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">Storico e Allegati</h2>
        <button
          onClick={handleSummarize}
          disabled={summarizing || notes.length === 0}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {summarizing ? (
            <>
              <Loader className="w-4 h-4 animate-spin" />
              Elaborazione...
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4" />
              Riassumi Note
            </>
          )}
        </button>
      </div>

      {/* Summary Modal */}
      {showSummary && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[80vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-xl font-bold text-gray-900">Riassunto Automatico</h3>
              <button
                onClick={() => setShowSummary(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="p-6">
              <div className="prose max-w-none text-gray-700 whitespace-pre-wrap">
                {summary}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Note */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Aggiungi Nota
        </label>
        <textarea
          value={noteText}
          onChange={(e) => setNoteText(e.target.value)}
          onPaste={handlePaste}
          rows={4}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
          placeholder="Scrivi una nota o incolla un'immagine (Ctrl+V)..."
        />
        <button
          onClick={handleAddNote}
          disabled={!noteText.trim()}
          className="mt-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Aggiungi Nota
        </button>
      </div>

      {/* Drop Zone */}
      <div
        ref={dropZoneRef}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        className="mb-6 p-8 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-500 transition cursor-pointer"
        onClick={() => fileInputRef.current?.click()}
      >
        <div className="text-center">
          <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-700 font-medium mb-1">
            Trascina file qui o clicca per caricare
          </p>
          <p className="text-sm text-gray-500">
            PDF, immagini, documenti (max 10MB)
          </p>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          onChange={(e) => handleFileUpload(Array.from(e.target.files))}
          className="hidden"
        />
      </div>

      {uploading && (
        <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-center gap-3">
            <Loader className="w-5 h-5 text-blue-600 animate-spin" />
            <span className="text-sm text-blue-800">Caricamento in corso...</span>
          </div>
        </div>
      )}

      {/* Notes List */}
      <div className="space-y-4 mb-8">
        <h3 className="font-semibold text-gray-900">Note ({notes.length})</h3>
        {notes.length === 0 ? (
          <p className="text-sm text-gray-500 italic">Nessuna nota ancora</p>
        ) : (
          <div className="space-y-3">
            {notes.slice().reverse().map(note => (
              <div key={note.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <p className="text-gray-800 whitespace-pre-wrap">{note.text}</p>
                <p className="text-xs text-gray-500 mt-2">
                  {new Date(note.createdAt).toLocaleDateString('it-IT', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Attachments List */}
      <div className="space-y-4">
        <h3 className="font-semibold text-gray-900">Allegati ({attachments.length})</h3>
        {attachments.length === 0 ? (
          <p className="text-sm text-gray-500 italic">Nessun allegato ancora</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {attachments.map(attachment => (
              <a
                key={attachment.id}
                href={attachment.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200 hover:shadow-md transition"
              >
                {attachment.type?.startsWith('image/') ? (
                  <ImageIcon className="w-8 h-8 text-primary-600 flex-shrink-0" />
                ) : (
                  <FileText className="w-8 h-8 text-primary-600 flex-shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {attachment.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {(attachment.size / 1024).toFixed(1)} KB
                  </p>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
