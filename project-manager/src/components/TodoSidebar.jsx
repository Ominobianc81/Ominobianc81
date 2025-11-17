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
  serverTimestamp,
  orderBy
} from 'firebase/firestore';
import { db } from '../services/firebase';
import { ListTodo, Plus, X, Check, Trash2, ChevronRight, ChevronLeft } from 'lucide-react';

export default function TodoSidebar({ userId }) {
  const [isOpen, setIsOpen] = useState(false);
  const [todos, setTodos] = useState([]);
  const [newTodoText, setNewTodoText] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('all'); // 'all' or 'general'

  // Carica tutti i to-do dell'utente
  useEffect(() => {
    if (!userId) return;

    const q = query(
      collection(db, 'todos'),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const todosData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setTodos(todosData);
    });

    return unsubscribe;
  }, [userId]);

  const filteredTodos = activeTab === 'general'
    ? todos.filter(t => !t.projectId)
    : todos;

  const handleAddTodo = async (e) => {
    e.preventDefault();
    if (!newTodoText.trim()) return;

    try {
      setLoading(true);
      await addDoc(collection(db, 'todos'), {
        userId,
        text: newTodoText,
        completed: false,
        projectId: null, // To-do generale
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

  const toggleTodo = async (todoId, completed) => {
    try {
      await updateDoc(doc(db, 'todos', todoId), {
        completed: !completed,
        completedAt: !completed ? serverTimestamp() : null
      });
    } catch (error) {
      console.error('Errore aggiornamento to-do:', error);
    }
  };

  const deleteTodo = async (todoId) => {
    try {
      await deleteDoc(doc(db, 'todos', todoId));
    } catch (error) {
      console.error('Errore eliminazione to-do:', error);
    }
  };

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed right-0 top-1/2 -translate-y-1/2 bg-primary-600 text-white p-3 rounded-l-lg shadow-lg hover:bg-primary-700 transition z-40"
      >
        {isOpen ? <ChevronRight className="w-5 h-5" /> : <ChevronLeft className="w-5 h-5" />}
      </button>

      {/* Sidebar */}
      <div
        className={`fixed right-0 top-0 h-full w-96 bg-white border-l border-gray-200 shadow-xl transition-transform duration-300 z-30 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center gap-3 mb-4">
              <ListTodo className="w-6 h-6 text-primary-600" />
              <h2 className="text-xl font-bold text-gray-900">Attività</h2>
            </div>

            {/* Tabs */}
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab('all')}
                className={`flex-1 px-4 py-2 text-sm font-medium rounded-lg transition ${
                  activeTab === 'all'
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Tutte ({todos.length})
              </button>
              <button
                onClick={() => setActiveTab('general')}
                className={`flex-1 px-4 py-2 text-sm font-medium rounded-lg transition ${
                  activeTab === 'general'
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Generali ({todos.filter(t => !t.projectId).length})
              </button>
            </div>
          </div>

          {/* Add Todo Form */}
          <div className="p-4 border-b border-gray-200">
            <form onSubmit={handleAddTodo} className="flex gap-2">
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
            </form>
          </div>

          {/* Todo List */}
          <div className="flex-1 overflow-y-auto p-4">
            {filteredTodos.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <ListTodo className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                <p className="text-sm">
                  {activeTab === 'general'
                    ? 'Nessuna attività generale'
                    : 'Nessuna attività'}
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {filteredTodos.map(todo => (
                  <div
                    key={todo.id}
                    className={`p-3 border rounded-lg transition ${
                      todo.completed
                        ? 'bg-gray-50 border-gray-200'
                        : 'bg-white border-gray-300 hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-start gap-3">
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

                      <div className="flex-1 min-w-0">
                        <p
                          className={`text-sm ${
                            todo.completed
                              ? 'line-through text-gray-500'
                              : 'text-gray-900'
                          }`}
                        >
                          {todo.text}
                        </p>
                        {todo.dueDate && (
                          <p className="text-xs text-gray-500 mt-1">
                            Scadenza: {new Date(todo.dueDate).toLocaleDateString('it-IT')}
                          </p>
                        )}
                        {todo.assignee && (
                          <p className="text-xs text-gray-500 mt-1">
                            Assegnato a: {todo.assignee}
                          </p>
                        )}
                      </div>

                      <button
                        onClick={() => deleteTodo(todo.id)}
                        className="flex-shrink-0 p-1 text-gray-400 hover:text-red-600 transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black bg-opacity-25 z-20"
        />
      )}
    </>
  );
}
