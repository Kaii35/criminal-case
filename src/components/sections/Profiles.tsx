'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { caseData } from '@/data/caseData';
import {
  Users,
  User,
  Skull,
  AlertTriangle,
  GraduationCap,
  Briefcase,
  Link2,
  Brain,
  CheckCircle,
  ArrowRightLeft
} from 'lucide-react';

export default function Profiles() {
  const [activeProfile, setActiveProfile] = useState<'victim' | 'suspect'>('victim');
  const { profiles } = caseData;

  return (
    <div className="max-w-5xl mx-auto space-y-6 sm:space-y-8">
      {/* Header */}
      <div>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 sm:gap-3 mb-2"
        >
          <Users className="w-5 h-5 sm:w-6 sm:h-6 text-[#c9a227] flex-shrink-0" />
          <h2 className="text-lg sm:text-2xl font-bold text-white">Perfiles del Caso</h2>
        </motion.div>
        <p className="text-sm sm:text-base text-gray-400">
          Información sobre las personas involucradas en los hechos
        </p>
      </div>

      {/* Profile selector */}
      <div className="grid grid-cols-2 gap-2 sm:gap-4">
        <motion.button
          onClick={() => setActiveProfile('victim')}
          whileTap={{ scale: 0.98 }}
          className={`p-3 sm:p-6 rounded-xl border-2 transition-all ${
            activeProfile === 'victim'
              ? 'bg-red-500/10 border-red-500'
              : 'bg-[#121216] border-[#2a2a30] hover:border-[#3a3a42]'
          }`}
        >
          <div className="flex flex-col sm:flex-row items-center sm:items-center gap-2 sm:gap-4">
            <div className={`p-2 sm:p-3 rounded-lg ${activeProfile === 'victim' ? 'bg-red-500/20' : 'bg-[#2a2a30]'}`}>
              <Skull className={`w-5 h-5 sm:w-6 sm:h-6 ${activeProfile === 'victim' ? 'text-red-400' : 'text-gray-400'}`} />
            </div>
            <div className="text-center sm:text-left">
              <span className="text-xs text-gray-500 uppercase tracking-wider hidden sm:block">Perfil</span>
              <h3 className="text-sm sm:text-lg font-semibold text-white">Víctima</h3>
            </div>
          </div>
        </motion.button>

        <motion.button
          onClick={() => setActiveProfile('suspect')}
          whileTap={{ scale: 0.98 }}
          className={`p-3 sm:p-6 rounded-xl border-2 transition-all ${
            activeProfile === 'suspect'
              ? 'bg-orange-500/10 border-orange-500'
              : 'bg-[#121216] border-[#2a2a30] hover:border-[#3a3a42]'
          }`}
        >
          <div className="flex flex-col sm:flex-row items-center sm:items-center gap-2 sm:gap-4">
            <div className={`p-2 sm:p-3 rounded-lg ${activeProfile === 'suspect' ? 'bg-orange-500/20' : 'bg-[#2a2a30]'}`}>
              <AlertTriangle className={`w-5 h-5 sm:w-6 sm:h-6 ${activeProfile === 'suspect' ? 'text-orange-400' : 'text-gray-400'}`} />
            </div>
            <div className="text-center sm:text-left">
              <span className="text-xs text-gray-500 uppercase tracking-wider hidden sm:block">Perfil</span>
              <h3 className="text-sm sm:text-lg font-semibold text-white">Sospechoso</h3>
            </div>
          </div>
        </motion.button>
      </div>

      {/* Profile details */}
      <AnimatePresence mode="wait">
        {activeProfile === 'victim' ? (
          <motion.div
            key="victim"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            {/* Victim profile card */}
            <div className="bg-[#121216] border border-[#2a2a30] rounded-xl overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-r from-red-500/20 to-transparent p-4 sm:p-6 border-b border-[#2a2a30]">
                <div className="flex items-center gap-4 sm:gap-6">
                  {/* Avatar */}
                  <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-red-500/20 border-2 border-red-500/50 flex items-center justify-center flex-shrink-0">
                    <User className="w-7 h-7 sm:w-10 sm:h-10 text-red-400" />
                  </div>

                  <div className="min-w-0">
                    <span className="inline-block px-2 sm:px-3 py-0.5 sm:py-1 bg-red-500/20 border border-red-500/30 rounded-full text-xs font-mono text-red-400 mb-1 sm:mb-2">
                      VÍCTIMA
                    </span>
                    <h3 className="text-lg sm:text-2xl font-bold text-white truncate">{profiles.victim.name}</h3>
                    <div className="flex flex-wrap items-center gap-2 sm:gap-4 mt-1 sm:mt-2 text-xs sm:text-sm text-gray-400">
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3 sm:w-4 sm:h-4" />
                        {profiles.victim.age} años
                      </span>
                      <span className="flex items-center gap-1">
                        <GraduationCap className="w-3 h-3 sm:w-4 sm:h-4" />
                        {profiles.victim.occupation}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
                <div>
                  <span className="text-xs text-gray-500 uppercase tracking-wider">Institución</span>
                  <p className="text-sm sm:text-base text-white mt-1">{profiles.victim.institution}</p>
                </div>

                <div>
                  <span className="text-xs text-gray-500 uppercase tracking-wider">Descripción</span>
                  <p className="text-sm sm:text-base text-gray-300 mt-1 leading-relaxed">{profiles.victim.description}</p>
                </div>

                <div className="p-3 sm:p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                  <span className="text-xs text-red-400 uppercase tracking-wider">Relevancia en el caso</span>
                  <p className="text-sm sm:text-base text-gray-300 mt-1">{profiles.victim.relevance}</p>
                </div>

                <div>
                  <span className="text-xs text-gray-500 uppercase tracking-wider block mb-2 sm:mb-3">Características</span>
                  <div className="grid grid-cols-1 gap-2 sm:gap-3">
                    {profiles.victim.characteristics.map((char, index) => (
                      <div key={index} className="flex items-start gap-2 p-2 sm:p-3 bg-[#0c0c0e] rounded-lg">
                        <CheckCircle className="w-4 h-4 text-[#c9a227] flex-shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm text-gray-300">{char}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="suspect"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            {/* Suspect profile card */}
            <div className="bg-[#121216] border border-[#2a2a30] rounded-xl overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-r from-orange-500/20 to-transparent p-4 sm:p-6 border-b border-[#2a2a30]">
                <div className="flex items-center gap-4 sm:gap-6">
                  {/* Avatar */}
                  <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full bg-orange-500/20 border-2 border-orange-500/50 flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="w-7 h-7 sm:w-10 sm:h-10 text-orange-400" />
                  </div>

                  <div className="min-w-0">
                    <span className="inline-block px-2 sm:px-3 py-0.5 sm:py-1 bg-orange-500/20 border border-orange-500/30 rounded-full text-xs font-mono text-orange-400 mb-1 sm:mb-2">
                      SOSPECHOSO
                    </span>
                    <h3 className="text-lg sm:text-2xl font-bold text-white truncate">{profiles.suspect.name}</h3>
                    <div className="flex flex-wrap items-center gap-2 sm:gap-4 mt-1 sm:mt-2 text-xs sm:text-sm text-gray-400">
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3 sm:w-4 sm:h-4" />
                        {profiles.suspect.age}
                      </span>
                      <span className="flex items-center gap-1">
                        <Briefcase className="w-3 h-3 sm:w-4 sm:h-4" />
                        {profiles.suspect.occupation}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 sm:p-6 space-y-4 sm:space-y-6">
                <div>
                  <span className="text-xs text-gray-500 uppercase tracking-wider">Descripción</span>
                  <p className="text-sm sm:text-base text-gray-300 mt-1 leading-relaxed">{profiles.suspect.description}</p>
                </div>

                {/* Behavioral profile */}
                <div className="p-3 sm:p-4 bg-orange-500/10 border border-orange-500/30 rounded-lg">
                  <div className="flex items-center gap-2 mb-2 sm:mb-3">
                    <Brain className="w-4 h-4 sm:w-5 sm:h-5 text-orange-400" />
                    <span className="text-xs sm:text-sm font-semibold text-orange-400">Perfil Conductual</span>
                  </div>
                  <ul className="space-y-2">
                    {profiles.suspect.profile.behavioral.map((behavior, index) => (
                      <li key={index} className="flex items-start gap-2 text-xs sm:text-sm text-gray-300">
                        <span className="text-orange-400 mt-0.5">•</span>
                        {behavior}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:gap-4">
                  <div className="p-3 sm:p-4 bg-[#0c0c0e] rounded-lg">
                    <div className="flex items-center gap-2 mb-1 sm:mb-2">
                      <Link2 className="w-3 h-3 sm:w-4 sm:h-4 text-[#c9a227]" />
                      <span className="text-xs text-gray-500">Relación con víctima</span>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-300">{profiles.suspect.profile.relationship}</p>
                  </div>

                  <div className="p-3 sm:p-4 bg-[#0c0c0e] rounded-lg">
                    <div className="flex items-center gap-2 mb-1 sm:mb-2">
                      <AlertTriangle className="w-3 h-3 sm:w-4 sm:h-4 text-[#c9a227]" />
                      <span className="text-xs text-gray-500">Acceso al arma</span>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-300">{profiles.suspect.profile.access}</p>
                  </div>
                </div>

                <div>
                  <span className="text-xs text-gray-500 uppercase tracking-wider block mb-2 sm:mb-3">Características identificadas</span>
                  <div className="grid grid-cols-1 gap-2 sm:gap-3">
                    {profiles.suspect.characteristics.map((char, index) => (
                      <div key={index} className="flex items-start gap-2 p-2 sm:p-3 bg-[#0c0c0e] rounded-lg">
                        <CheckCircle className="w-4 h-4 text-orange-400 flex-shrink-0 mt-0.5" />
                        <span className="text-xs sm:text-sm text-gray-300">{char}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Relationship diagram */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-[#121216] border border-[#2a2a30] rounded-xl p-4 sm:p-6"
      >
        <h3 className="text-base sm:text-lg font-semibold text-white mb-4 sm:mb-6 flex items-center gap-2">
          <ArrowRightLeft className="w-4 h-4 sm:w-5 sm:h-5 text-[#c9a227]" />
          Relación entre los involucrados
        </h3>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 py-4 sm:py-8">
          {/* Victim node */}
          <div className="text-center">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-red-500/20 border-2 border-red-500 flex items-center justify-center mx-auto mb-2 sm:mb-3">
              <Skull className="w-6 h-6 sm:w-8 sm:h-8 text-red-400" />
            </div>
            <span className="text-sm sm:text-base text-white font-medium block">Víctima</span>
            <span className="text-xs text-gray-500">{profiles.victim.occupation}</span>
          </div>

          {/* Connection */}
          <div className="flex flex-col items-center w-full sm:w-auto sm:max-w-[200px]">
            {/* Vertical line for mobile */}
            <div className="w-0.5 h-8 sm:hidden bg-gradient-to-b from-red-500 via-[#c9a227] to-orange-500" />
            {/* Horizontal line for desktop */}
            <div className="hidden sm:block h-0.5 w-full bg-gradient-to-r from-red-500 via-[#c9a227] to-orange-500" />
            <div className="my-2 sm:mt-3 text-center">
              <span className="block text-[#c9a227] font-mono font-bold text-base sm:text-lg">DEUDA</span>
              <span className="text-xs text-gray-500">Conflicto económico</span>
            </div>
            <div className="flex gap-2">
              <span className="text-xs px-2 py-0.5 sm:py-1 bg-red-500/20 text-red-400 rounded">Acreedor</span>
              <span className="text-xs text-gray-500 hidden sm:inline">→</span>
              <span className="text-xs text-gray-500 sm:hidden">↓</span>
              <span className="text-xs px-2 py-0.5 sm:py-1 bg-orange-500/20 text-orange-400 rounded">Deudor</span>
            </div>
            {/* Vertical line for mobile */}
            <div className="w-0.5 h-8 sm:hidden bg-gradient-to-b from-[#c9a227] to-orange-500" />
          </div>

          {/* Suspect node */}
          <div className="text-center">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-orange-500/20 border-2 border-orange-500 flex items-center justify-center mx-auto mb-2 sm:mb-3">
              <AlertTriangle className="w-6 h-6 sm:w-8 sm:h-8 text-orange-400" />
            </div>
            <span className="text-sm sm:text-base text-white font-medium block">Sospechoso</span>
            <span className="text-xs text-gray-500">Entorno cercano</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
