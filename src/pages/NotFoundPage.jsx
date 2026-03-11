import { useNavigate } from 'react-router-dom';
import Button from '../components/UI/Button';

export default function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 gap-4">
      <div className="text-6xl">🌊</div>
      <h1 className="text-3xl font-bold text-gray-800">404 — Page Not Found</h1>
      <p className="text-gray-500 text-sm">Looks like this page drifted away.</p>
      <Button onClick={() => navigate('/')}>Back to Board</Button>
    </div>
  );
}