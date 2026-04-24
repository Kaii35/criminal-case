'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { caseData } from '@/data/caseData';
import MainLayout from '@/components/MainLayout';
import {
  FolderOpen,
  FileText,
  AlertTriangle,
  Scale,
  Calendar,
  MapPin,
  Clock,
  Shield
} from 'lucide-react';

export default function Home() {
  const { started, startInvestigation } = useStore();
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenExpediente = () => {
    setIsOpening(true);
    setTimeout(() => {
      startInvestigation();
    }, 1500);
  };

  if (started) {
    return <MainLayout />;
  }

  return (
    <main className="min-h-screen bg-[#0c0c0e] flex items-center justify-center p-3 sm:p-4 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="noise-overlay" />

      {/* Ambient light effect */}
      <div className="absolute top-1/4 left-1/4 w-48 sm:w-96 h-48 sm:h-96 bg-[#c9a227]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-48 sm:w-96 h-48 sm:h-96 bg-[#c9a227]/3 rounded-full blur-3xl" />

      <AnimatePresence mode="wait">
        {!isOpening ? (
          <motion.div
            key="folder"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, rotateX: -15 }}
            transition={{ duration: 0.6 }}
            className="relative max-w-2xl w-full"
          >
            {/* Folder Tab */}
            <motion.div
              className="folder-tab w-36 sm:w-48 h-7 sm:h-8 ml-4 sm:ml-8"
              initial={{ y: 10 }}
              animate={{ y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="relative z-10 h-full flex items-center justify-center">
                <span className="text-[10px] sm:text-xs font-mono text-[#d4c4a8]/80 tracking-wider">
                  EXPEDIENTE JUDICIAL
                </span>
              </div>
            </motion.div>

            {/* Folder Body */}
            <motion.div
              className="folder-body rounded-lg rounded-tl-none shadow-2xl overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <div className="relative z-10 p-4 sm:p-8 md:p-12">
                {/* Header with stamps */}
                <div className="flex flex-col sm:flex-row justify-between items-start gap-3 sm:gap-0 mb-6 sm:mb-8">
                  <div>
                    <div className="flex items-center gap-2 mb-1 sm:mb-2">
                      <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-[#5D4637]" />
                      <span className="text-[10px] sm:text-xs font-mono text-[#5D4637] tracking-widest">
                        FISCALÍA GENERAL DE LA NACIÓN
                      </span>
                    </div>
                    <h2 className="text-xs sm:text-sm font-mono text-[#5D4637]/70">
                      Cuerpo Técnico de Investigación
                    </h2>
                  </div>

                  <motion.div
                    initial={{ rotate: 0, scale: 0.8 }}
                    animate={{ rotate: -5, scale: 1 }}
                    transition={{ delay: 0.5 }}
                    className="case-stamp stamp-confidential text-xs sm:text-sm self-end sm:self-auto"
                  >
                    CONFIDENCIAL
                  </motion.div>
                </div>

                {/* Case number */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="mb-4 sm:mb-6"
                >
                  <span className="text-[10px] sm:text-xs text-[#5D4637]/60 font-mono">RADICADO N°</span>
                  <p className="text-lg sm:text-2xl font-mono font-bold text-[#3D2E24] tracking-wider">
                    {caseData.caseNumber}
                  </p>
                </motion.div>

                {/* Case title */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  className="mb-6 sm:mb-8"
                >
                  <h1 className="text-xl sm:text-3xl md:text-4xl font-serif font-bold text-[#2D1E14] mb-2">
                    {caseData.title}
                  </h1>
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-3 h-3 sm:w-4 sm:h-4 text-[#dc3545]" />
                    <span className="text-xs sm:text-sm font-semibold text-[#dc3545]">
                      {caseData.classification}
                    </span>
                  </div>
                </motion.div>

                {/* Case details */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="grid grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8 p-3 sm:p-4 bg-[#c9b896]/30 rounded-lg"
                >
                  <div className="flex items-center gap-2 sm:gap-3">
                    <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-[#5D4637] flex-shrink-0" />
                    <div className="min-w-0">
                      <span className="text-[10px] sm:text-xs text-[#5D4637]/60 block">Fecha</span>
                      <span className="text-xs sm:text-sm font-medium text-[#3D2E24] truncate block">{caseData.date}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-[#5D4637] flex-shrink-0" />
                    <div className="min-w-0">
                      <span className="text-[10px] sm:text-xs text-[#5D4637]/60 block">Hora</span>
                      <span className="text-xs sm:text-sm font-medium text-[#3D2E24]">{caseData.time}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3 col-span-2">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-[#5D4637] flex-shrink-0" />
                    <div className="min-w-0">
                      <span className="text-[10px] sm:text-xs text-[#5D4637]/60 block">Lugar</span>
                      <span className="text-xs sm:text-sm font-medium text-[#3D2E24]">{caseData.location}</span>
                    </div>
                  </div>
                </motion.div>

                {/* Divider */}
                <div className="border-t-2 border-dashed border-[#5D4637]/30 my-4 sm:my-6" />

                {/* Status and action */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  className="flex flex-col sm:flex-row items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-[#ffc107] rounded-full animate-pulse" />
                    <span className="text-xs sm:text-sm font-mono text-[#5D4637]">
                      Estado: {caseData.status}
                    </span>
                  </div>

                  <motion.button
                    onClick={handleOpenExpediente}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full sm:w-auto flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-[#3D2E24] text-[#d4c4a8] rounded-lg font-semibold transition-all hover:bg-[#2D1E14] shadow-lg text-sm sm:text-base"
                  >
                    <FolderOpen className="w-4 h-4 sm:w-5 sm:h-5" />
                    Abrir Expediente
                  </motion.button>
                </motion.div>

                {/* Footer */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="mt-6 sm:mt-8 pt-3 sm:pt-4 border-t border-[#5D4637]/20"
                >
                  <p className="text-[10px] sm:text-xs text-[#5D4637]/50 text-center font-mono">
                    Documento de uso exclusivo para fines investigativos
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="w-16 h-16 border-4 border-[#c9a227]/20 border-t-[#c9a227] rounded-full mx-auto mb-6"
            />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-[#c9a227] font-mono"
            >
              Abriendo expediente...
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
