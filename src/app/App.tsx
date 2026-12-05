import { Footer, Navbar } from '@/shared';
import { AppProviders } from './providers/AppProviders';

export function App() {
  return (
    <AppProviders>
      <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-[#0B1220] text-[#0F172A] dark:text-[#E2E8F0]">
        <Navbar />
        <main id="main-content" className="flex-1" />
        <Footer />
      </div>
    </AppProviders>
  );
}

export default App;
