'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { caseData } from '@/data/caseData';
import {
  GitBranch,
  Play,
  Pause,
  RotateCcw,
  DollarSign,
  MessageCircle,
  Brain,
  Crosshair,
  MapPin,
  Target,
  Users,
  Zap,
  Skull,
  Package,
  LogOut,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  money: DollarSign,
  conflict: MessageCircle,
  decision: Brain,
  weapon: Crosshair,
  movement: MapPin,
  location: Target,
  confrontation: Users,
  shot: Zap,
  death: Skull,
  abandon: Package,
  escape: LogOut
};

export default function Reconstruction() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const { reconstruction, conclusion } = caseData;

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && currentStep < reconstruction.length - 1) {
      interval = setInterval(() => {
        setCurrentStep(prev => {
          if (prev >= reconstruction.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentStep, reconstruction.length]);

  const handlePlayPause = () => {
    if (currentStep >= reconstruction.length - 1) {
      setCurrentStep(0);
    }
    setIsPlaying(!isPlaying);
  };

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const handleNext = () => {
    if (currentStep < reconstruction.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const currentStepData = reconstruction[currentStep];
  const Icon = iconMap[currentStepData.icon] || GitBranch;

  return (
    <div className="max-w-5xl mx-auto space-y-6 sm:space-y-8">
      {/* Header */}
      <div>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 sm:gap-3 mb-2"
        >
          <GitBranch className="w-5 h-5 sm:w-6 sm:h-6 text-[#c9a227] flex-shrink-0" />
          <h2 className="text-lg sm:text-2xl font-bold text-white">Reconstrucción de los Hechos</h2>
        </motion.div>
        <p className="text-sm sm:text-base text-gray-400">
          Secuencia narrativa de los eventos según la investigación
        </p>
      </div>

      {/* Main visualization */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#121216] border border-[#2a2a30] rounded-xl overflow-hidden"
      >
        {/* Current step display */}
        <div className="relative min-h-[250px] sm:min-h-[300px] bg-gradient-to-br from-[#1a1a1f] to-[#0c0c0e] p-4 sm:p-8 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              {/* Step number */}
              <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-[#c9a227]/20 border border-[#c9a227]/50 rounded-full mb-4 sm:mb-6">
                <span className="font-mono text-sm sm:text-base text-[#c9a227] font-bold">PASO {currentStepData.step}</span>
                <span className="text-gray-500">/</span>
                <span className="text-gray-400">{reconstruction.length}</span>
              </div>

              {/* Icon */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
                className="w-16 h-16 sm:w-24 sm:h-24 mx-auto mb-4 sm:mb-6 rounded-full bg-[#c9a227]/20 border-2 border-[#c9a227] flex items-center justify-center"
              >
                <Icon className="w-8 h-8 sm:w-12 sm:h-12 text-[#c9a227]" />
              </motion.div>

              {/* Title */}
              <h3 className="text-lg sm:text-2xl font-bold text-white mb-2 sm:mb-4">
                {currentStepData.title}
              </h3>

              {/* Description */}
              <p className="text-sm sm:text-base text-gray-300 max-w-lg mx-auto leading-relaxed px-2">
                {currentStepData.description}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Progress indicator */}
          <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4">
            <div className="h-1 bg-[#2a2a30] rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#c9a227] to-[#a68520]"
                animate={{ width: `${((currentStep + 1) / reconstruction.length) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="p-3 sm:p-4 border-t border-[#2a2a30] flex items-center justify-center gap-2 sm:gap-4">
          <button
            onClick={handlePrev}
            disabled={currentStep === 0}
            className="p-2 sm:p-3 rounded-lg bg-[#2a2a30] text-gray-400 hover:text-white hover:bg-[#3a3a42] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          <button
            onClick={handlePlayPause}
            className="p-3 sm:p-4 rounded-full bg-[#c9a227] text-[#0c0c0e] hover:bg-[#a68520] transition-colors"
          >
            {isPlaying ? <Pause className="w-5 h-5 sm:w-6 sm:h-6" /> : <Play className="w-5 h-5 sm:w-6 sm:h-6" />}
          </button>

          <button
            onClick={handleReset}
            className="p-2 sm:p-3 rounded-lg bg-[#2a2a30] text-gray-400 hover:text-white hover:bg-[#3a3a42] transition-colors"
          >
            <RotateCcw className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          <button
            onClick={handleNext}
            disabled={currentStep === reconstruction.length - 1}
            className="p-2 sm:p-3 rounded-lg bg-[#2a2a30] text-gray-400 hover:text-white hover:bg-[#3a3a42] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </motion.div>

      {/* Step timeline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-[#121216] border border-[#2a2a30] rounded-xl p-4 sm:p-6"
      >
        <h3 className="text-base sm:text-lg font-semibold text-white mb-4 sm:mb-6">Secuencia Completa</h3>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3">
          {reconstruction.map((step, index) => {
            const StepIcon = iconMap[step.icon] || GitBranch;
            const isActive = index === currentStep;
            const isPast = index < currentStep;

            return (
              <motion.button
                key={step.step}
                onClick={() => setCurrentStep(index)}
                whileTap={{ scale: 0.98 }}
                className={`p-2 sm:p-4 rounded-lg text-left transition-all ${
                  isActive
                    ? 'bg-[#c9a227]/20 border border-[#c9a227]'
                    : isPast
                      ? 'bg-green-500/10 border border-green-500/30'
                      : 'bg-[#0c0c0e] border border-[#2a2a30] hover:border-[#3a3a42]'
                }`}
              >
                <div className="flex items-start gap-2 sm:gap-3">
                  <div className={`p-1.5 sm:p-2 rounded-lg flex-shrink-0 ${
                    isActive
                      ? 'bg-[#c9a227]/20'
                      : isPast
                        ? 'bg-green-500/20'
                        : 'bg-[#2a2a30]'
                  }`}>
                    <StepIcon className={`w-3 h-3 sm:w-4 sm:h-4 ${
                      isActive
                        ? 'text-[#c9a227]'
                        : isPast
                          ? 'text-green-400'
                          : 'text-gray-500'
                    }`} />
                  </div>
                  <div className="min-w-0">
                    <span className={`text-[10px] sm:text-xs font-mono ${
                      isActive ? 'text-[#c9a227]' : isPast ? 'text-green-400' : 'text-gray-500'
                    }`}>
                      Paso {step.step}
                    </span>
                    <h4 className={`text-xs sm:text-sm font-medium truncate ${isActive || isPast ? 'text-white' : 'text-gray-400'}`}>
                      {step.title}
                    </h4>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* Conclusion */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-gradient-to-r from-[#c9a227]/10 to-transparent border border-[#c9a227]/30 rounded-xl p-4 sm:p-6"
      >
        <h3 className="text-base sm:text-lg font-semibold text-[#c9a227] mb-3 sm:mb-4">Conclusión de la Reconstrucción</h3>
        <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-4 sm:mb-6">
          {conclusion.summary}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-4">
          {conclusion.keyPoints.slice(0, 4).map((point, index) => (
            <div key={index} className="flex items-start gap-2 sm:gap-3 p-2 sm:p-3 bg-[#0c0c0e] rounded-lg">
              <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#c9a227]/20 flex items-center justify-center flex-shrink-0">
                <span className="text-[10px] sm:text-xs font-mono text-[#c9a227]">{index + 1}</span>
              </div>
              <span className="text-xs sm:text-sm text-gray-300">{point}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
