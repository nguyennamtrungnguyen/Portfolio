import { AppProviders } from './providers/AppProviders';

export function App() {
  return (
    <AppProviders>
      <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#0B1220] text-[#0F172A] dark:text-[#E2E8F0]" />
    </AppProviders>
  );
}

export default App;
