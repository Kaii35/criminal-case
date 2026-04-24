'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { caseData } from '@/data/caseData';
import {
  Link,
  Camera,
  Package,
  Box,
  Truck,
  FlaskConical,
  ChevronDown,
  ChevronUp,
  Clock,
  User,
  CheckCircle
} from 'lucide-react';

const custodyStages = [
  {
    id: 'fixation',
    name: 'Fijación',
    description: 'Documentación fotográfica y planimétrica del elemento en su ubicación original',
    icon: Camera,
    color: 'text-blue-400',
    bgColor: 'bg-blue-500/20',
    borderColor: 'border-blue-500/30'
  },
  {
    id: 'collection',
    name: 'Recolección',
    description: 'Extracción del elemento utilizando técnicas apropiadas para preservar su integridad',
    icon: Package,
    color: 'text-green-400',
    bgColor: 'bg-green-500/20',
    borderColor: 'border-green-500/30'
  },
  {
    id: 'packaging',
    name: 'Embalaje',
    description: 'Almacenamiento en contenedores adecuados con rotulado completo',
    icon: Box,
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-500/20',
    borderColor: 'border-yellow-500/30'
  },
  {
    id: 'transport',
    name: 'Transporte',
    description: 'Traslado al laboratorio correspondiente manteniendo la cadena de custodia',
    icon: Truck,
    color: 'text-purple-400',
    bgColor: 'bg-purple-500/20',
    borderColor: 'border-purple-500/30'
  },
  {
    id: 'laboratory',
    name: 'Laboratorio',
    description: 'Recepción y análisis por personal especializado',
    icon: FlaskConical,
    color: 'text-[#c9a227]',
    bgColor: 'bg-[#c9a227]/20',
    borderColor: 'border-[#c9a227]/30'
  }
];

export default function ChainOfCustody() {
  const [expandedEvidence, setExpandedEvidence] = useState<string | null>(null);
  const [activeStage, setActiveStage] = useState(0);

  const toggleEvidence = (evidenceId: string) => {
    setExpandedEvidence(expandedEvidence === evidenceId ? null : evidenceId);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-4 sm:space-y-8 px-1 sm:px-0">
      {/* Header */}
      <div>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 sm:gap-3 mb-2"
        >
          <Link className="w-5 h-5 sm:w-6 sm:h-6 text-[#c9a227] flex-shrink-0" />
          <h2 className="text-lg sm:text-2xl font-bold text-white">Cadena de Custodia</h2>
        </motion.div>
        <p className="text-sm sm:text-base text-gray-400">
          Registro del manejo de cada elemento material probatorio
        </p>
      </div>

      {/* Process stages visual */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#121216] border border-[#2a2a30] rounded-lg sm:rounded-xl p-3 sm:p-6"
      >
        <h3 className="text-sm sm:text-lg font-semibold text-white mb-3 sm:mb-6">Proceso de Custodia</h3>

        {/* Stage timeline */}
        <div className="relative">
          {/* Mobile: vertical stacked layout for better visibility */}
          <div className="sm:hidden">
            <div className="grid grid-cols-5 gap-1">
              {custodyStages.map((stage, index) => {
                const Icon = stage.icon;
                const isActive = index <= activeStage;
                const isCurrent = index === activeStage;

                return (
                  <button
                    key={stage.id}
                    onClick={() => setActiveStage(index)}
                    className="flex flex-col items-center touch-manipulation"
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                      isActive ? stage.bgColor + ' ' + stage.borderColor : 'bg-[#2a2a30] border-[#3a3a42]'
                    } border-2 ${isCurrent ? 'ring-2 ring-offset-1 ring-offset-[#121216] ring-[#c9a227]' : ''}`}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? stage.color : 'text-gray-500'}`} />
                    </div>
                    <span className={`mt-1 text-[8px] font-medium text-center leading-tight ${isActive ? 'text-white' : 'text-gray-500'}`}>
                      {stage.name}
                    </span>
                  </button>
                );
              })}
            </div>
            {/* Progress bar below icons on mobile */}
            <div className="mt-3 h-1 bg-[#2a2a30] rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-blue-500 via-green-500 to-[#c9a227]"
                initial={{ width: 0 }}
                animate={{ width: `${((activeStage + 1) / custodyStages.length) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>

          {/* Desktop: full width with progress line */}
          <div className="hidden sm:block">
            {/* Progress line - behind icons */}
            <div
              className="absolute left-0 right-0 h-1 bg-[#2a2a30]"
              style={{ top: '28px', zIndex: 0 }}
            >
              <motion.div
                className="h-full bg-gradient-to-r from-blue-500 via-green-500 via-yellow-500 via-purple-500 to-[#c9a227]"
                initial={{ width: 0 }}
                animate={{ width: `${(activeStage / (custodyStages.length - 1)) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>

            {/* Stages */}
            <div className="relative flex justify-between">
              {custodyStages.map((stage, index) => {
                const Icon = stage.icon;
                const isActive = index <= activeStage;
                const isCurrent = index === activeStage;

                return (
                  <motion.button
                    key={stage.id}
                    onClick={() => setActiveStage(index)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex flex-col items-center"
                    style={{ zIndex: 10 }}
                  >
                    {/* Outer container with solid background to cover line */}
                    <div className="w-14 h-14 rounded-full bg-[#121216] flex items-center justify-center">
                      <div
                        className={`relative w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                          isActive ? stage.bgColor + ' ' + stage.borderColor : 'bg-[#2a2a30] border-[#3a3a42]'
                        } border-2`}
                      >
                        <Icon className={`w-5 h-5 ${isActive ? stage.color : 'text-gray-500'}`} />
                        {isCurrent && (
                          <motion.div
                            className={`absolute inset-0 rounded-full ${stage.bgColor}`}
                            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          />
                        )}
                      </div>
                    </div>
                    <span className={`mt-2 text-xs font-medium ${isActive ? 'text-white' : 'text-gray-500'}`}>
                      {stage.name}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Stage description */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`mt-4 sm:mt-8 p-3 sm:p-4 rounded-lg ${custodyStages[activeStage].bgColor} ${custodyStages[activeStage].borderColor} border`}
          >
            <h4 className={`font-semibold text-sm sm:text-base ${custodyStages[activeStage].color} mb-1 sm:mb-2`}>
              {custodyStages[activeStage].name}
            </h4>
            <p className="text-gray-300 text-xs sm:text-sm">
              {custodyStages[activeStage].description}
            </p>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Evidence chain details */}
      <div className="space-y-2 sm:space-y-4">
        <h3 className="text-sm sm:text-lg font-semibold text-white">Registro por Evidencia</h3>

        {caseData.evidences.map((evidence, index) => {
          const isExpanded = expandedEvidence === evidence.id;

          return (
            <motion.div
              key={evidence.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-[#121216] border border-[#2a2a30] rounded-lg sm:rounded-xl overflow-hidden"
            >
              {/* Header */}
              <button
                onClick={() => toggleEvidence(evidence.id)}
                className="w-full p-3 sm:p-4 flex items-center justify-between hover:bg-white/5 transition-colors gap-2"
              >
                <div className="flex items-center gap-2 sm:gap-4 min-w-0">
                  <span className="font-mono text-sm sm:text-base text-[#c9a227] font-bold flex-shrink-0">{evidence.code}</span>
                  <span className="text-sm sm:text-base text-white truncate">{evidence.name}</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
                  <span className="text-[10px] sm:text-xs text-gray-500 hidden sm:inline">
                    {evidence.chainOfCustody.length} registros
                  </span>
                  <span className="text-[10px] text-gray-500 sm:hidden">
                    {evidence.chainOfCustody.length}
                  </span>
                  {isExpanded ? (
                    <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                  ) : (
                    <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                  )}
                </div>
              </button>

              {/* Expanded content */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-3 sm:px-4 pb-3 sm:pb-4 border-t border-[#2a2a30]">
                      {/* Chain timeline */}
                      <div className="relative pt-3 sm:pt-4 ml-1 sm:ml-2">
                        {/* Vertical line - behind markers */}
                        <div
                          className="absolute w-0.5 bg-gradient-to-b from-[#c9a227] to-[#2a2a30] hidden sm:block"
                          style={{ left: '18px', top: '24px', bottom: '24px', zIndex: 0 }}
                        />
                        <div
                          className="absolute w-0.5 bg-gradient-to-b from-[#c9a227] to-[#2a2a30] sm:hidden"
                          style={{ left: '14px', top: '20px', bottom: '20px', zIndex: 0 }}
                        />

                        <div className="space-y-3 sm:space-y-4">
                          {evidence.chainOfCustody.map((entry, entryIndex) => (
                            <motion.div
                              key={entryIndex}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: entryIndex * 0.1 }}
                              className="relative flex items-start gap-2 sm:gap-4"
                            >
                              {/* Marker with solid background */}
                              <div
                                className="flex-shrink-0"
                                style={{ zIndex: 10 }}
                              >
                                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#121216] flex items-center justify-center">
                                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-[#c9a227]/20 border border-[#c9a227]/50 rounded-full flex items-center justify-center">
                                    <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-[#c9a227]" />
                                  </div>
                                </div>
                              </div>

                              {/* Content */}
                              <div className="flex-1 bg-[#0c0c0e] rounded-lg p-2.5 sm:p-4 min-w-0">
                                <div className="flex items-center gap-2 sm:gap-4 mb-1 sm:mb-2">
                                  <span className="flex items-center gap-1 text-xs sm:text-sm font-mono text-[#c9a227]">
                                    <Clock className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                                    {entry.time} hrs
                                  </span>
                                </div>
                                <p className="text-sm sm:text-base text-white mb-1 sm:mb-2">{entry.action}</p>
                                <p className="text-xs sm:text-sm text-gray-400 flex items-center gap-1">
                                  <User className="w-2.5 h-2.5 sm:w-3 sm:h-3 flex-shrink-0" />
                                  <span className="truncate">{entry.responsible}</span>
                                </p>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      {/* Destination info */}
                      <div className="mt-3 sm:mt-4 p-2.5 sm:p-3 bg-[#c9a227]/10 border border-[#c9a227]/30 rounded-lg">
                        <p className="text-xs sm:text-sm">
                          <span className="text-[#c9a227] font-medium">Destino final:</span>{' '}
                          <span className="text-gray-300">{evidence.destination}</span>
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Important note */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-blue-500/10 border border-blue-500/30 rounded-lg sm:rounded-xl p-3 sm:p-6"
      >
        <h4 className="font-semibold text-xs sm:text-base text-blue-400 mb-1.5 sm:mb-2">Importancia de la Cadena de Custodia</h4>
        <p className="text-gray-300 text-[11px] sm:text-sm leading-relaxed">
          La cadena de custodia garantiza la integridad y autenticidad de los elementos materiales
          probatorios desde su recolección hasta su presentación en juicio.
        </p>
      </motion.div>
    </div>
  );
}
