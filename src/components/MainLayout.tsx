'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { caseData } from '@/data/caseData';
import InitialReport from './sections/InitialReport';
import CrimeSceneInspection from './sections/CrimeSceneInspection';
import EvidencePanel from './sections/EvidencePanel';
import ChainOfCustody from './sections/ChainOfCustody';
import Hypothesis from './sections/Hypothesis';
import Profiles from './sections/Profiles';
import Reconstruction from './sections/Reconstruction';
import ForensicAnalysis from './sections/ForensicAnalysis';
import {
  FileText,
  MapPin,
  Package,
  Link,
  Lightbulb,
  Users,
  GitBranch,
  Microscope,
  Menu,
  X,
  ChevronRight,
  ChevronLeft,
  Shield,
  RotateCcw
} from 'lucide-react';

const sections = [
  { id: 'initial-report', label: 'Informe Inicial', icon: FileText },
  { id: 'crime-scene', label: 'Inspección del Lugar', icon: MapPin },
  { id: 'evidence', label: 'Evidencias (EMP)', icon: Package },
  { id: 'chain-custody', label: 'Cadena de Custodia', icon: Link },
  { id: 'hypothesis', label: 'Hipótesis', icon: Lightbulb },
  { id: 'profiles', label: 'Perfiles', icon: Users },
  { id: 'reconstruction', label: 'Reconstrucción', icon: GitBranch },
  { id: 'forensic', label: 'Análisis Forense', icon: Microscope },
];

export default function MainLayout() {
  const { currentSection, setCurrentSection, getProgress, resetInvestigation, viewedSections } = useStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const progress = getProgress();

  const currentIndex = sections.findIndex(s => s.id === currentSection);
  const canGoNext = currentIndex < sections.length - 1;
  const canGoPrev = currentIndex > 0;

  const goToNext = () => {
    if (canGoNext) {
      setCurrentSection(sections[currentIndex + 1].id);
    }
  };

  const goToPrev = () => {
    if (canGoPrev) {
      setCurrentSection(sections[currentIndex - 1].id);
    }
  };

  const renderSection = () => {
    switch (currentSection) {
      case 'initial-report':
        return <InitialReport />;
      case 'crime-scene':
        return <CrimeSceneInspection />;
      case 'evidence':
        return <EvidencePanel />;
      case 'chain-custody':
        return <ChainOfCustody />;
      case 'hypothesis':
        return <Hypothesis />;
      case 'profiles':
        return <Profiles />;
      case 'reconstruction':
        return <Reconstruction />;
      case 'forensic':
        return <ForensicAnalysis />;
      default:
        return <InitialReport />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0c0c0e] flex">
      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={`fixed lg:relative inset-y-0 left-0 z-50 w-72 bg-[#121216] border-r border-[#2a2a30] flex flex-col transform transition-transform duration-300 ease-in-out ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Sidebar header */}
        <div className="p-6 border-b border-[#2a2a30]">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#c9a227]" />
              <span className="text-xs font-mono text-[#c9a227]">CTI</span>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-2 text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <h2 className="font-mono text-sm text-gray-400 mb-1">Expediente</h2>
          <p className="font-bold text-white">{caseData.caseNumber}</p>
        </div>

        {/* Progress */}
        <div className="px-6 py-4 border-b border-[#2a2a30]">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500">Progreso de revisión</span>
            <span className="text-xs font-mono text-[#c9a227]">{progress}%</span>
          </div>
          <div className="h-1.5 bg-[#2a2a30] rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#c9a227] to-[#a68520]"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4">
          <div className="px-3 space-y-1">
            {sections.map((section, index) => {
              const Icon = section.icon;
              const isActive = currentSection === section.id;
              const isViewed = viewedSections.includes(section.id);

              return (
                <button
                  key={section.id}
                  onClick={() => {
                    setCurrentSection(section.id);
                    setSidebarOpen(false);
                  }}
                  className={`nav-item w-full ${isActive ? 'active' : ''}`}
                >
                  <span className="w-6 h-6 rounded-full bg-[#2a2a30] flex items-center justify-center text-xs font-mono text-gray-500 flex-shrink-0">
                    {index + 1}
                  </span>
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <span className="flex-1 text-left text-sm">{section.label}</span>
                  {isViewed && !isActive && (
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                  )}
                  {isActive && (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </button>
              );
            })}
          </div>
        </nav>

        {/* Sidebar footer */}
        <div className="p-4 border-t border-[#2a2a30]">
          <button
            onClick={resetInvestigation}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 text-gray-500 hover:text-white hover:bg-white/5 rounded-lg transition-colors text-sm"
          >
            <RotateCcw className="w-4 h-4" />
            Cerrar Expediente
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-h-screen lg:ml-0">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-[#0c0c0e]/95 backdrop-blur-sm border-b border-[#2a2a30]">
          <div className="flex items-center justify-between px-3 sm:px-4 lg:px-8 py-3 sm:py-4">
            <div className="flex items-center gap-2 sm:gap-4 min-w-0">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/5 flex-shrink-0"
              >
                <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] sm:text-xs font-mono text-[#c9a227] bg-[#c9a227]/10 px-1.5 sm:px-2 py-0.5 rounded flex-shrink-0">
                    {currentIndex + 1}/{sections.length}
                  </span>
                  <h1 className="text-sm sm:text-lg font-semibold text-white truncate">
                    {sections.find(s => s.id === currentSection)?.label}
                  </h1>
                </div>
                <p className="text-[10px] sm:text-xs text-gray-500 font-mono truncate hidden sm:block">
                  {caseData.title} • {caseData.date}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
              {/* Navigation buttons */}
              <div className="hidden sm:flex items-center gap-2">
                <button
                  onClick={goToPrev}
                  disabled={!canGoPrev}
                  className="p-1.5 sm:p-2 rounded-lg bg-[#1a1a1f] border border-[#2a2a30] text-gray-400 hover:text-white hover:border-[#3a3a42] disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                >
                  <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
                <button
                  onClick={goToNext}
                  disabled={!canGoNext}
                  className="p-1.5 sm:p-2 rounded-lg bg-[#1a1a1f] border border-[#2a2a30] text-gray-400 hover:text-white hover:border-[#3a3a42] disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                >
                  <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-1 sm:py-1.5 bg-red-500/10 border border-red-500/30 rounded-full">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-500 rounded-full animate-pulse" />
                <span className="text-[10px] sm:text-xs font-mono text-red-400 hidden xs:inline">{caseData.classification}</span>
                <span className="text-[10px] font-mono text-red-400 xs:hidden">HOMICIDIO</span>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSection}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="p-4 lg:p-8"
            >
              {renderSection()}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Bottom navigation bar */}
        <footer className="sticky bottom-0 z-30 bg-[#0c0c0e]/95 backdrop-blur-sm border-t border-[#2a2a30] p-2 sm:p-4">
          <div className="max-w-5xl mx-auto flex items-center justify-between gap-2">
            <button
              onClick={goToPrev}
              disabled={!canGoPrev}
              className={`flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 rounded-lg transition-all text-sm ${
                canGoPrev
                  ? 'bg-[#1a1a1f] border border-[#2a2a30] text-gray-300 hover:text-white hover:border-[#c9a227]/50'
                  : 'text-gray-600 cursor-not-allowed'
              }`}
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="hidden md:inline truncate max-w-[120px]">
                {canGoPrev ? sections[currentIndex - 1].label : 'Anterior'}
              </span>
            </button>

            {/* Progress dots */}
            <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
              {sections.map((section, index) => (
                <button
                  key={section.id}
                  onClick={() => setCurrentSection(section.id)}
                  className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all ${
                    index === currentIndex
                      ? 'bg-[#c9a227] scale-125'
                      : index < currentIndex
                        ? 'bg-green-500'
                        : 'bg-[#2a2a30] hover:bg-[#3a3a42]'
                  }`}
                  title={section.label}
                />
              ))}
            </div>

            <button
              onClick={goToNext}
              disabled={!canGoNext}
              className={`flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-2 rounded-lg transition-all text-sm ${
                canGoNext
                  ? 'bg-[#c9a227] text-[#0c0c0e] font-medium hover:bg-[#a68520]'
                  : 'bg-green-500/20 text-green-400 cursor-default'
              }`}
            >
              <span className="hidden md:inline truncate max-w-[120px]">
                {canGoNext ? sections[currentIndex + 1].label : 'Completado'}
              </span>
              {canGoNext ? (
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              ) : (
                <span className="text-base sm:text-lg">✓</span>
              )}
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
