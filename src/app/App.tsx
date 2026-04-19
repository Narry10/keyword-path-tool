import { DashboardPage } from '../pages/DashboardPage';
import { AuthGate } from '../components/auth/AuthGate';

export function App() {
  return (
    <AuthGate>
      <DashboardPage />
    </AuthGate>
  );
}
