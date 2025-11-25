import { Volume2, VolumeX } from 'lucide-react'

interface GameMenuProps {
  onStartGame: () => void
  soundEnabled: boolean
  onToggleSound: () => void
}

export function GameMenu({ onStartGame, soundEnabled, onToggleSound }: GameMenuProps) {
  return (
    <div className="relative w-full max-w-md mx-auto">
      {/* Sound Toggle */}
      <button
        onClick={onToggleSound}
        className="absolute top-4 right-4 z-10 p-3 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all duration-200 text-white"
      >
        {soundEnabled ? (
          <Volume2 className="w-5 h-5" />
        ) : (
          <VolumeX className="w-5 h-5" />
        )}
      </button>

      {/* Main Menu Panel */}
      <div className="relative bg-gradient-to-br from-liquid-secondary/90 to-liquid-dark/90 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-liquid-muted/20">
        {/* Liquid Logo */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            <img 
              src="/liquid-logo.jpg" 
              alt="Liquid Logo" 
              className="w-20 h-20 rounded-2xl shadow-lg animate-pulse"
            />
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-transparent via-liquid-text/20 to-transparent animate-pulse" />
          </div>
        </div>

        {/* Game Title */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-liquid-text mb-2 font-montserrat">
            Liquid
          </h1>
          <h2 className="text-2xl font-semibold text-liquid-light">
            SLICER
          </h2>
        </div>

        {/* Instructions */}
        <div className="text-center mb-8">
          <p className="text-white/90 text-lg leading-relaxed px-4">
            Hold left mouse button and slice objects!
          </p>
          <p className="text-liquid-muted text-sm mt-2 font-medium">
            Stay sharp, don't miss.
          </p>
        </div>

        {/* Start Game Button */}
        <button
          onClick={onStartGame}
          className="w-full py-4 px-8 rounded-xl text-xl font-bold text-liquid-dark bg-gradient-to-r from-liquid-muted via-liquid-text to-liquid-light hover:from-liquid-light hover:via-liquid-muted hover:to-liquid-text transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl border-2 border-liquid-card/30 hover:border-liquid-card/50"
        >
          START GAME
        </button>

        {/* Attribution */}
        <div className="mt-6 text-center">
          <p className="text-white/60 text-sm">
            Created by MiniMax Agent
          </p>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-4 left-4 w-3 h-3 bg-liquid-light rounded-full animate-pulse" />
          <div className="absolute top-8 right-8 w-2 h-2 bg-liquid-muted rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute bottom-6 left-6 w-4 h-4 bg-liquid-secondary/50 rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
          <div className="absolute bottom-4 right-12 w-2 h-2 bg-liquid-text/70 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
        </div>
      </div>
    </div>
  )
}