import { useState, useEffect } from 'react';
import {
  collection,
  query,
  where,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp
} from 'firebase/firestore';
import { db } from '../services/firebase';
import { generateTaskSuggestions } from '../services/ai';
import { ListTodo, Plus, Check, Trash2, Sparkles, Loader, Calendar, User as UserIcon } from 'lucide-react';

export default function ProjectTodos({ projectId, userId, projectName, projectDescription }) {
  const [todos, setTodos] = useState([]);
  const [newTodoText, setNewTodoText] = useState('');
  const [loading, setLoading] = useState(false);
  const [generatingAI, setGeneratingAI] = useState(false);

  // Carica to-do del progetto
  useEffect(() => {
    if (!userId || !projectId) return;

    const q = query(
      collection(db, 'todos'),
      where('userId', '==', userId),
      where('projectId', '==', projectId)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const todosData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setTodos(todosData);
    });

    return unsubscribe;
  }, [userId, projectId]);

  const handleAddTodo = async (e) => {
    e.preventDefault();
    if (!newTodoText.trim()) return;

    try {
      setLoading(true);
      await addDoc(collection(db, 'todos'), {
        userId,
        projectId,
        text: newTodoText,
        completed: false,
        assignee: '',
        dueDate: null,
        createdAt: serverTimestamp()
      });
      setNewTodoText('');
    } catch (error) {
      console.error('Errore aggiunta to-do:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateAI = async () => {
    try {
      setGeneratingAI(true);

      const suggestions = await generateTaskSuggestions(projectName, projectDescription);

      // Aggiungi tutte le attività suggerite
      for (const task of suggestions) {
        await addDoc(collection(db, 'todos'), {
          userId,
          projectId,
          text: task.title,
          completed: false,
          assignee: task.assignee || '',
          dueDate: task.dueDate || null,
          createdAt: serverTimestamp()
        });
      }

      alert(`${suggestions.length} attività generate con successo!`);
    } catch (error) {
      console.error('Errore generazione AI:', error);
      alert('Errore durante la generazione delle attività. Verifica che l\'API key sia configurata.');
    } finally {
      setGeneratingAI(false);
    }
  };

  const toggleTodo = async (todoId, completed) => {
    try {
      await updateDoc(doc(db, 'todos', todoId), {
        completed: !completed,
        completedAt: !completed ? serverTimestamp() : null
      });
    } catch (error) {
      console.error('Errore toggle to-do:', error);
    }
  };

  const deleteTodo = async (todoId) => {
    try {
      await deleteDoc(doc(db, 'todos', todoId));
    } catch (error) {
      console.error('Errore eliminazione to-do:', error);
    }
  };

  const updateTodoField = async (todoId, field, value) => {
    try {
      await updateDoc(doc(db, 'todos', todoId), {
        [field]: value
      });
    } catch (error) {
      console.error('Errore aggiornamento to-do:', error);
    }
  };

  const completedCount = todos.filter(t => t.completed).length;

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-gray-900">
            Cose da Fare
          </h2>
          <p className="text-sm text-gray-500">
            {completedCount} di {todos.length} completate
          </p>
        </div>
      </div>

      {/* AI Generate Button */}
      <button
        onClick={handleGenerateAI}
        disabled={generatingAI}
        className="w-full mb-4 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {generatingAI ? (
          <>
            <Loader className="w-4 h-4 animate-spin" />
            Generazione...
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4" />
            Suggerisci Attività AI
          </>
        )}
      </button>

      {/* Add Todo Form */}
      <form onSubmit={handleAddTodo} className="mb-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={newTodoText}
            onChange={(e) => setNewTodoText(e.target.value)}
            placeholder="Nuova attività..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
          />
          <button
            type="submit"
            disabled={loading}
            className="p-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition disabled:opacity-50"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </form>

      {/* Progress Bar */}
      {todos.length > 0 && (
        <div className="mb-4">
          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <div
              className="h-full bg-primary-600 rounded-full transition-all duration-500"
              style={{ width: `${(completedCount / todos.length) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Todo List */}
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {todos.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <ListTodo className="w-12 h-12 mx-auto mb-3 text-gray-400" />
            <p className="text-sm">Nessuna attività</p>
            <p className="text-xs mt-1">
              Aggiungi manualmente o usa l'AI
            </p>
          </div>
        ) : (
          todos.map(todo => (
            <div
              key={todo.id}
              className={`p-3 border rounded-lg transition ${
                todo.completed
                  ? 'bg-gray-50 border-gray-200'
                  : 'bg-white border-gray-300'
              }`}
            >
              <div className="flex items-start gap-3 mb-2">
                <button
                  onClick={() => toggleTodo(todo.id, todo.completed)}
                  className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition ${
                    todo.completed
                      ? 'bg-primary-600 border-primary-600'
                      : 'border-gray-300 hover:border-primary-600'
                  }`}
                >
                  {todo.completed && <Check className="w-3 h-3 text-white" />}
                </button>

                <p
                  className={`flex-1 text-sm ${
                    todo.completed
                      ? 'line-through text-gray-500'
                      : 'text-gray-900'
                  }`}
                >
                  {todo.text}
                </p>

                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="flex-shrink-0 p-1 text-gray-400 hover:text-red-600 transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Assignee & Due Date */}
              {!todo.completed && (
                <div className="ml-8 space-y-2">
                  <div className="flex items-center gap-2">
                    <UserIcon className="w-3 h-3 text-gray-400" />
                    <input
                      type="text"
                      value={todo.assignee || ''}
                      onChange={(e) => updateTodoField(todo.id, 'assignee', e.target.value)}
                      placeholder="Assegnato a..."
                      className="flex-1 text-xs px-2 py-1 border border-gray-200 rounded focus:ring-1 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3 h-3 text-gray-400" />
                    <input
                      type="date"
                      value={todo.dueDate || ''}
                      onChange={(e) => updateTodoField(todo.id, 'dueDate', e.target.value)}
                      className="flex-1 text-xs px-2 py-1 border border-gray-200 rounded focus:ring-1 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
