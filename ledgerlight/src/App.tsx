import { AppFooter } from "./components/layout/AppFooter";
import { AppHeader } from "./components/layout/AppHeader";
import { Toast } from "./components/ui/Toast";
import { Dashboard } from "./pages/Dashboard";

export default function App() {
  return (
    <div className="relative z-10 flex h-[100dvh] flex-col overflow-hidden">
      <AppHeader />
      <Dashboard />
      <AppFooter />
      <Toast />
    </div>
  );
}
