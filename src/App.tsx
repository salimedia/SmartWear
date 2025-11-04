import { AuthProvider } from './components/auth/AuthProvider';
import { Router } from './router';
import './i18n/config';

function App() {
  return (
    <AuthProvider>
      <Router />
    </AuthProvider>
  );
}

export default App;
