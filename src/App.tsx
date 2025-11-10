import { useState, useEffect } from 'react';
import AuthPage from './components/AuthPage';
import HomePage from './components/HomePage';
import CourseDetailPage from './page/CoursedDetailPage';
import ChatWidget from './components/ChatWidget';
import { IntroScreen } from './components/IntroScreen'; // Importar IntroScreen
import { GameScreen } from './components/GameScreen';   // Importar GameScreen
import { ResultsScreen } from './components/ResultsScreen'; // Importar ResultsScreen
import './index.css';

type User = {
  nombre: string;
  email: string;
  carrera: string;
};

// Definimos los estados posibles de la aplicación
type AppState = 'auth' | 'intro' | 'playing' | 'results' | 'home' | 'courseDetail';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [appState, setAppState] = useState<AppState>('auth'); // Estado actual de la aplicación
  const [gameScore, setGameScore] = useState(0); // Puntuación del juego

  // Efecto para cargar el usuario y el estado del juego desde localStorage al iniciar
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      const hasPlayedGame = localStorage.getItem('hasPlayedGame');
      if (hasPlayedGame === 'true') {
        setAppState('home'); // Si ya jugó, va directo a home
      } else {
        setAppState('intro'); // Si no ha jugado, va a la intro del juego
      }
    } else {
      setAppState('auth'); // Si no hay usuario, va a la autenticación
    }
  }, []);

  const handleLoginSuccess = (loggedInUser: User) => {
    setUser(loggedInUser);
    localStorage.setItem('user', JSON.stringify(loggedInUser));
    const hasPlayedGame = localStorage.getItem('hasPlayedGame');
    if (hasPlayedGame === 'true') {
      setAppState('home');
    } else {
      setAppState('intro');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setSelectedCourseId(null);
    localStorage.removeItem('user');
    localStorage.removeItem('hasPlayedGame'); // Limpiar estado del juego al cerrar sesión
    setAppState('auth');
  };

  const handleSelectCourse = (courseId: string) => {
    setSelectedCourseId(courseId);
    setAppState('courseDetail');
  };

  const handleBackToHome = () => {
    setSelectedCourseId(null);
    setAppState('home');
  };

  // Handlers para el flujo del juego
  const handleStartGame = () => {
    setAppState('playing');
  };

  const handleGameEnd = (score: number) => {
    setGameScore(score);
    localStorage.setItem('hasPlayedGame', 'true'); // Marcar que el usuario ya jugó
    setAppState('results');
  };

  const handleGameComplete = () => {
    // Después de ver los resultados, el usuario vuelve a la app principal
    setGameScore(0); // Resetear puntuación
    setAppState('home');
  };

  const renderContent = () => {
    switch (appState) {
      case 'auth':
        return <AuthPage onLoginSuccess={handleLoginSuccess} />;
      case 'intro':
        return <IntroScreen onStart={handleStartGame} />;
      case 'playing':
        return <GameScreen onGameEnd={handleGameEnd} initialLevelIndex={0} />;
      case 'results':
        return <ResultsScreen score={gameScore} onComplete={handleGameComplete} />;
      case 'courseDetail':
        if (selectedCourseId && user) {
          return <CourseDetailPage courseId={selectedCourseId} onBack={handleBackToHome} user={user} />;
        }
        // Fallback si no hay curso seleccionado o usuario (debería ser manejado por el flujo)
        setAppState('home');
        return null; // O un loader, o la HomePage
      case 'home':
      default:
        if (user) {
          return (
            <>
              <HomePage user={user} onLogout={handleLogout} onSelectCourse={handleSelectCourse} />
              <ChatWidget user={user} />
            </>
          );
        }
        // Fallback si no hay usuario pero el estado es 'home'
        setAppState('auth');
        return null;
    }
  };

  return <div className="app-container">{renderContent()}</div>;
}

export default App;
