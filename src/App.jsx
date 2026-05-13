import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { ProgressProvider } from './contexts/ProgressContext';
import Dashboard from './pages/Dashboard';
import TopicPage from './pages/TopicPage';
import QuizPage from './pages/QuizPage';
import AdminPage from './pages/AdminPage';

function App() {
  return (
    <ThemeProvider>
      <ProgressProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/topic/:chapterId/:topicId" element={<TopicPage />} />
            <Route path="/quiz/:quizId" element={<QuizPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </BrowserRouter>
      </ProgressProvider>
    </ThemeProvider>
  );
}

export default App;
