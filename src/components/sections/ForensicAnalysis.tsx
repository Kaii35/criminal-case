'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { caseData } from '@/data/caseData';
import {
  Microscope,
  Target,
  Fingerprint,
  Stethoscope,
  Phone,
  ChevronDown,
  ChevronUp,
  CheckCircle,
  Clock,
  AlertCircle,
  Scale,
  FileText
} from 'lucide-react';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  target: Target,
  fingerprint: Fingerprint,
  medical: Stethoscope,
  phone: Phone
};

export default function ForensicAnalysis() {
  const [expandedAnalysis, setExpandedAnalysis] = useState<string | null>('ballistics');
  const { forensicAnalysis, legalClassification, conclusion } = caseData;

  const toggleAnalysis = (analysisId: string) => {
    setExpandedAnalysis(expandedAnalysis === analysisId ? null : analysisId);
  };

  const getStatusStyles = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completado':
        return { bg: 'bg-green-500/20', text: 'text-green-400', border: 'border-green-500/30' };
      case 'en proceso':
        return { bg: 'bg-blue-500/20', text: 'text-blue-400', border: 'border-blue-500/30' };
      case 'pendiente':
        return { bg: 'bg-yellow-500/20', text: 'text-yellow-400', border: 'border-yellow-500/30' };
      default:
        return { bg: 'bg-gray-500/20', text: 'text-gray-400', border: 'border-gray-500/30' };
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 sm:space-y-8">
      {/* Header */}
      <div>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 sm:gap-3 mb-2"
        >
          <Microscope className="w-5 h-5 sm:w-6 sm:h-6 text-[#c9a227] flex-shrink-0" />
          <h2 className="text-lg sm:text-2xl font-bold text-white">Análisis Forense</h2>
        </motion.div>
        <p className="text-sm sm:text-base text-gray-400">
          Resultados de los análisis técnicos realizados sobre las evidencias
        </p>
      </div>

      {/* Analysis status overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-2 gap-2 sm:gap-4"
      >
        {forensicAnalysis.map((analysis, index) => {
          const Icon = iconMap[analysis.icon] || Microscope;
          const statusStyles = getStatusStyles(analysis.status);

          return (
            <motion.div
              key={analysis.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => toggleAnalysis(analysis.id)}
              className={`bg-[#121216] border border-[#2a2a30] rounded-lg sm:rounded-xl p-3 sm:p-4 cursor-pointer hover:border-[#c9a227]/50 transition-all ${
                expandedAnalysis === analysis.id ? 'border-[#c9a227]' : ''
              }`}
            >
              <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg ${statusStyles.bg} flex items-center justify-center mb-2 sm:mb-3`}>
                <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${statusStyles.text}`} />
              </div>
              <h4 className="text-white font-medium text-xs sm:text-sm mb-1 line-clamp-1">{analysis.name}</h4>
              <span className={`text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded-full ${statusStyles.bg} ${statusStyles.text} ${statusStyles.border} border`}>
                {analysis.status}
              </span>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Analysis details */}
      <div className="space-y-3 sm:space-y-4">
        {forensicAnalysis.map((analysis, index) => {
          const isExpanded = expandedAnalysis === analysis.id;
          const Icon = iconMap[analysis.icon] || Microscope;
          const statusStyles = getStatusStyles(analysis.status);

          return (
            <motion.div
              key={analysis.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-[#121216] border border-[#2a2a30] rounded-xl overflow-hidden"
            >
              {/* Header */}
              <button
                onClick={() => toggleAnalysis(analysis.id)}
                className="w-full p-3 sm:p-5 flex items-center justify-between hover:bg-white/5 transition-colors gap-2"
              >
                <div className="flex items-center gap-2 sm:gap-4 min-w-0">
                  <div className={`p-1.5 sm:p-2 rounded-lg ${statusStyles.bg} flex-shrink-0`}>
                    <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${statusStyles.text}`} />
                  </div>
                  <div className="text-left min-w-0">
                    <h3 className="font-semibold text-sm sm:text-base text-white truncate">{analysis.name}</h3>
                    <span className={`text-[10px] sm:text-xs ${statusStyles.text}`}>{analysis.status}</span>
                  </div>
                </div>
                {isExpanded ? (
                  <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 flex-shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 flex-shrink-0" />
                )}
              </button>

              {/* Content */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-3 sm:px-5 pb-3 sm:pb-5 space-y-3 sm:space-y-4 border-t border-[#2a2a30] pt-3 sm:pt-4">
                      {/* Findings */}
                      <div>
                        <h4 className="text-xs sm:text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2 sm:mb-3">
                          Hallazgos
                        </h4>
                        <ul className="space-y-2">
                          {analysis.findings.map((finding, fIndex) => (
                            <motion.li
                              key={fIndex}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: fIndex * 0.05 }}
                              className="flex items-start gap-2 sm:gap-3 p-2 sm:p-3 bg-[#0c0c0e] rounded-lg"
                            >
                              <CheckCircle className={`w-3 h-3 sm:w-4 sm:h-4 mt-0.5 flex-shrink-0 ${statusStyles.text}`} />
                              <span className="text-gray-300 text-xs sm:text-sm">{finding}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>

                      {/* Conclusion */}
                      <div className={`p-3 sm:p-4 rounded-lg ${statusStyles.bg} border ${statusStyles.border}`}>
                        <h4 className={`text-xs sm:text-sm font-semibold ${statusStyles.text} mb-1 sm:mb-2`}>Conclusión</h4>
                        <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">{analysis.conclusion}</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Legal classification */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 sm:p-6"
      >
        <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
          <Scale className="w-5 h-5 sm:w-6 sm:h-6 text-red-400 flex-shrink-0" />
          <h3 className="text-base sm:text-lg font-semibold text-red-400">Clasificación Legal del Delito</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          <div className="p-3 sm:p-0 bg-red-500/5 sm:bg-transparent rounded-lg">
            <span className="text-[10px] sm:text-xs text-gray-500 uppercase tracking-wider">Delito</span>
            <p className="text-lg sm:text-2xl font-bold text-white mt-1">{legalClassification.crime}</p>
            <p className="text-xs sm:text-sm text-gray-400 mt-1">{legalClassification.article}</p>
          </div>

          <div>
            <span className="text-[10px] sm:text-xs text-gray-500 uppercase tracking-wider">Agravantes</span>
            <ul className="mt-2 space-y-1.5 sm:space-y-2">
              {legalClassification.aggravatingFactors.map((factor, index) => (
                <li key={index} className="flex items-center gap-2 text-xs sm:text-sm">
                  <AlertCircle className="w-3 h-3 sm:w-4 sm:h-4 text-red-400 flex-shrink-0" />
                  <span className="text-gray-300">{factor}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Final conclusion */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-r from-[#c9a227]/10 to-transparent border border-[#c9a227]/30 rounded-xl p-4 sm:p-6"
      >
        <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
          <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-[#c9a227] flex-shrink-0" />
          <h3 className="text-base sm:text-lg font-semibold text-[#c9a227]">Conclusión Final del Caso</h3>
        </div>

        <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-4 sm:mb-6">
          {conclusion.summary}
        </p>

        <div className="p-3 sm:p-4 bg-[#0c0c0e] rounded-lg mb-4 sm:mb-6">
          <h4 className="text-xs sm:text-sm font-semibold text-[#c9a227] mb-2 sm:mb-3">Análisis del Arma</h4>
          <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
            {conclusion.weaponAnalysis}
          </p>
        </div>

        <div>
          <h4 className="text-xs sm:text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2 sm:mb-3">
            Puntos Clave del Caso
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-3">
            {conclusion.keyPoints.map((point, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.05 }}
                className="flex items-start gap-2 sm:gap-3 p-2 sm:p-3 bg-[#0c0c0e] rounded-lg"
              >
                <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#c9a227]/20 flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#c9a227]" />
                </div>
                <span className="text-xs sm:text-sm text-gray-300">{point}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
