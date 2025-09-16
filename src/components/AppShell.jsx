import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Sparkles } from 'lucide-react';

const AppShell = ({ children }) => {
  return (
    <div className="min-h-screen bg-bg text-text-primary">
      <div className="w-full max-w-md mx-auto">
        {/* Header */}
        <header className="flex items-center justify-between p-4 border-b border-surface">
          <div className="flex items-center space-x-2">
            <Sparkles className="h-6 w-6 text-accent" />
            <h1 className="text-lg font-bold">Narrative Alchemy</h1>
          </div>
          <ConnectButton />
        </header>
        
        {/* Main Content */}
        <main className="p-4">
          {children}
        </main>
        
        {/* Footer */}
        <footer className="p-4 border-t border-surface text-center">
          <p className="text-text-secondary text-xs">
            Forge Your NFT Character's Legend, One Story at a Time
          </p>
        </footer>
      </div>
    </div>
  );
};

export default AppShell;