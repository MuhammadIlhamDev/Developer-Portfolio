import React, { useState, useEffect, useMemo } from 'react';
import { useTranslation } from '../../hooks/useTranslation';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

interface TodoAppProps {
  onBack: () => void;
}

const TodoApp: React.FC<TodoAppProps> = ({ onBack }) => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingText, setEditingText] = useState('');
  const t = useTranslation();

  useEffect(() => {
    try {
      const storedTodos = localStorage.getItem('todos');
      if (storedTodos) {
        setTodos(JSON.parse(storedTodos));
      }
    } catch (error) {
      console.error("Failed to parse todos from localStorage", error);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      const newTodo: Todo = {
        id: Date.now(),
        text: inputValue.trim(),
        completed: false,
      };
      setTodos([newTodo, ...todos]);
      setInputValue('');
    }
  };

  const handleDeleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const handleToggleTodo = (id: number) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const handleEditStart = (todo: Todo) => {
    setEditingId(todo.id);
    setEditingText(todo.text);
  };
  
  const handleEditCancel = () => {
    setEditingId(null);
    setEditingText('');
  }

  const handleEditSave = (id: number) => {
    if (editingText.trim()) {
       setTodos(todos.map(todo => 
        todo.id === id ? { ...todo, text: editingText.trim() } : todo
      ));
    }
    setEditingId(null);
    setEditingText('');
  };

  const filteredTodos = useMemo(() => {
    return todos.filter(todo => {
      if (filter === 'active') return !todo.completed;
      if (filter === 'completed') return todo.completed;
      return true;
    });
  }, [todos, filter]);

  return (
    <div className="container mx-auto mt-10 p-4 max-w-2xl">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold text-cyan-400">{t('todoTitle')}</h1>
        <p className="text-slate-400">{t('todoSubtitle')}</p>
      </header>

      <main>
        <form onSubmit={handleAddTodo} className="flex gap-4 mb-8">
          <input 
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="flex-grow bg-slate-800 text-slate-200 p-3 rounded-lg border-2 border-slate-700 focus:outline-none focus:border-cyan-500 transition-colors" 
            placeholder={t('todoPlaceholder')} 
            required
          />
          <button type="submit" className="bg-cyan-400 text-slate-900 font-bold px-6 py-3 rounded-lg hover:bg-cyan-300 transition-colors">{t('todoAdd')}</button>
        </form>

        <div className="flex justify-center gap-4 mb-8">
          {(['all', 'active', 'completed'] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)} className={`capitalize text-slate-400 hover:text-cyan-400 ${filter === f ? 'font-bold text-cyan-400' : ''}`}>
              {t(`todoFilter${f.charAt(0).toUpperCase() + f.slice(1)}` as any)}
            </button>
          ))}
        </div>
        
        <ul className="space-y-4">
          {filteredTodos.length === 0 ? (
             <li className="text-center text-slate-500 p-4">{t('todoEmpty')}</li>
          ) : (
            filteredTodos.map(todo => (
              <li key={todo.id} className="bg-slate-800 p-4 rounded-lg flex items-center justify-between transition-opacity duration-300">
                {editingId === todo.id ? (
                    <input type="text" value={editingText} onChange={(e) => setEditingText(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleEditSave(todo.id)} className="flex-grow bg-slate-700 p-1 rounded focus:outline-none" autoFocus/>
                ) : (
                  <div className="flex items-center gap-4 cursor-pointer" onClick={() => handleToggleTodo(todo.id)}>
                    <input type="checkbox" checked={todo.completed} readOnly className="h-5 w-5 bg-slate-700 border-slate-600 rounded text-cyan-500 focus:ring-cyan-500 pointer-events-none" />
                    <span className={`${todo.completed ? 'line-through text-slate-500' : ''}`}>{todo.text}</span>
                  </div>
                )}
                
                <div className="flex gap-2">
                  {editingId === todo.id ? (
                    <>
                      <button onClick={() => handleEditSave(todo.id)} className="text-green-500 hover:text-green-400">{t('todoSave')}</button>
                      <button onClick={handleEditCancel} className="text-slate-500 hover:text-slate-400">{t('todoCancel')}</button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => handleEditStart(todo)} className="text-yellow-500 hover:text-yellow-400">{t('todoEdit')}</button>
                      <button onClick={() => handleDeleteTodo(todo.id)} className="text-red-500 hover:text-red-400">{t('todoDelete')}</button>
                    </>
                  )}
                </div>
              </li>
            ))
          )}
        </ul>
      </main>
      
      <footer className="text-center mt-12 text-slate-500">
        <button onClick={onBack} className="hover:text-cyan-400">&larr; {t('backToPortfolio')}</button>
      </footer>
    </div>
  );
};

export default TodoApp;
