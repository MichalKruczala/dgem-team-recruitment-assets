import { AppFooter } from "./components/layout/AppFooter";
import { AppHeader } from "./components/layout/AppHeader";
import { CollapsibleBar } from "./components/layout/CollapsibleBar";
import { Toast } from "./components/ui/Toast";
import { Dashboard } from "./pages/Dashboard";
import { useCaseStore } from "./store/useCaseStore";

export default function App() {
  const barsHidden = useCaseStore((s) => s.barsHidden);

  return (
    <div className="relative z-10 flex h-[100dvh] flex-col overflow-hidden">
      <CollapsibleBar hidden={barsHidden}>
        <AppHeader />
      </CollapsibleBar>
      <Dashboard />
      <CollapsibleBar hidden={barsHidden}>
        <AppFooter />
      </CollapsibleBar>
      <Toast />
    </div>
  );
}
