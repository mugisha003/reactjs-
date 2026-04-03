import { useState } from 'react';
import Calculator from './components/Calculator';
import TodoList from './components/TodoList';

function App() {
  const [activeTab, setActiveTab] = useState('calculator');

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">Denis Job</h1>
            </div>
            <nav className="flex space-x-1">
              <button
                onClick={() => setActiveTab('calculator')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                  activeTab === 'calculator'
                    ? 'bg-blue-500 text-white'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                Calculator
              </button>
              <button
                onClick={() => setActiveTab('todo')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                  activeTab === 'todo'
                    ? 'bg-blue-500 text-white'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                Todo List
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-center">
          {activeTab === 'calculator' && (
            <div className="w-full max-w-md">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Calculator</h2>
                <p className="text-gray-600">Perform basic arithmetic operations</p>
              </div>
              <Calculator />
            </div>
          )}
          
          {activeTab === 'todo' && (
            <div className="w-full max-w-2xl">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Todo List</h2>
                <p className="text-gray-600">Manage your tasks efficiently</p>
              </div>
              <TodoList />
            </div>
          )}
        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-gray-500 text-sm">
            <p>&copy; 2024 Denis Job. Built with React and Tailwind CSS.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
