'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { caseData } from '@/data/caseData';
import {
  Package,
  Search,
  Eye,
  X,
  FileText,
  MapPin,
  Box,
  Truck,
  ChevronRight,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

export default function EvidencePanel() {
  const { viewEvidence, isEvidenceViewed, viewedEvidences } = useStore();
  const [selectedEvidence, setSelectedEvidence] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const evidence = selectedEvidence
    ? caseData.evidences.find(e => e.id === selectedEvidence)
    : null;

  const filteredEvidences = caseData.evidences.filter(e =>
    e.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleViewEvidence = (evidenceId: string) => {
    viewEvidence(evidenceId);
    setSelectedEvidence(evidenceId);
  };

  const getTypeBadgeClass = (type: string) => {
    switch (type.toLowerCase()) {
      case 'balístico': return 'badge-ballistic';
      case 'biológico': return 'badge-biological';
      case 'documental': return 'badge-documentary';
      case 'arma': return 'badge-weapon';
      case 'lofoscópico': return 'badge-lofoscopic';
      default: return 'bg-gray-500/20 text-gray-400 border border-gray-500/30';
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-4 sm:space-y-8 px-1 sm:px-0">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:gap-4">
        <div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 sm:gap-3 mb-2"
          >
            <Package className="w-5 h-5 sm:w-6 sm:h-6 text-[#c9a227] flex-shrink-0" />
            <h2 className="text-lg sm:text-2xl font-bold text-white">Elementos Materiales Probatorios</h2>
          </motion.div>
          <p className="text-sm sm:text-base text-gray-400">
            Registro de evidencias recolectadas en la escena del crimen
          </p>
        </div>

        <div className="flex items-center">
          <div className="flex items-center gap-2 px-2 sm:px-3 py-1.5 sm:py-2 bg-[#121216] border border-[#2a2a30] rounded-lg">
            <Eye className="w-3 h-3 sm:w-4 sm:h-4 text-[#c9a227]" />
            <span className="text-xs sm:text-sm text-gray-400">
              {viewedEvidences.length}/{caseData.evidences.length} revisadas
            </span>
          </div>
        </div>
      </div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative"
      >
        <Search className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
        <input
          type="text"
          placeholder="Buscar por código, nombre o tipo..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-2.5 sm:py-3 bg-[#121216] border border-[#2a2a30] rounded-xl text-sm sm:text-base text-white placeholder-gray-500 focus:outline-none focus:border-[#c9a227] transition-colors"
        />
      </motion.div>

      {/* Evidence grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {filteredEvidences.map((emp, index) => {
          const isViewed = isEvidenceViewed(emp.id);

          return (
            <motion.div
              key={emp.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => handleViewEvidence(emp.id)}
              className="evidence-card cursor-pointer group"
            >
              {/* Image placeholder */}
              <div className="relative h-24 sm:h-32 bg-gradient-to-br from-[#1a1a1f] to-[#0c0c0e] flex items-center justify-center">
                <Package className="w-10 h-10 sm:w-12 sm:h-12 text-[#2a2a30]" />

                {/* Status badge */}
                <div className="absolute top-2 sm:top-3 right-2 sm:right-3">
                  {isViewed ? (
                    <div className="flex items-center gap-1 px-1.5 sm:px-2 py-0.5 sm:py-1 bg-green-500/20 border border-green-500/30 rounded-full">
                      <CheckCircle className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-green-400" />
                      <span className="text-[10px] sm:text-xs text-green-400">Revisada</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 px-1.5 sm:px-2 py-0.5 sm:py-1 bg-[#c9a227]/20 border border-[#c9a227]/30 rounded-full">
                      <AlertCircle className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#c9a227]" />
                      <span className="text-[10px] sm:text-xs text-[#c9a227]">Pendiente</span>
                    </div>
                  )}
                </div>

                {/* Code overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0c0c0e] to-transparent p-2 sm:p-3">
                  <span className="font-mono text-base sm:text-lg font-bold text-[#c9a227]">{emp.code}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-3 sm:p-4">
                <div className={`inline-block px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-xs font-medium rounded mb-2 ${getTypeBadgeClass(emp.type)}`}>
                  {emp.type}
                </div>

                <h3 className="font-semibold text-sm sm:text-base text-white mb-1 sm:mb-2 group-hover:text-[#c9a227] transition-colors line-clamp-1">
                  {emp.name}
                </h3>

                <p className="text-xs sm:text-sm text-gray-400 line-clamp-2 mb-2 sm:mb-3">
                  {emp.description}
                </p>

                <div className="flex items-center justify-between pt-2 sm:pt-3 border-t border-[#2a2a30]">
                  <span className="text-[10px] sm:text-xs text-gray-500 flex items-center gap-1 truncate max-w-[70%]">
                    <MapPin className="w-2.5 h-2.5 sm:w-3 sm:h-3 flex-shrink-0" />
                    <span className="truncate">{emp.location}</span>
                  </span>
                  <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-gray-500 group-hover:text-[#c9a227] transition-colors flex-shrink-0" />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {evidence && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4"
            onClick={() => setSelectedEvidence(null)}
          >
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 100 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full sm:max-w-2xl max-h-[85vh] sm:max-h-[90vh] flex flex-col bg-[#121216] border-t sm:border border-[#2a2a30] rounded-t-2xl sm:rounded-xl"
            >
              {/* Header */}
              <div className="flex-shrink-0 bg-[#121216] border-b border-[#2a2a30] p-4 sm:p-6">
                {/* Drag indicator for mobile */}
                <div className="w-12 h-1 bg-gray-600 rounded-full mx-auto mb-3 sm:hidden" />

                <button
                  onClick={() => setSelectedEvidence(null)}
                  className="absolute top-3 sm:top-4 right-3 sm:right-4 p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-2 sm:gap-3 mb-2 pr-10">
                  <span className="font-mono text-xl sm:text-2xl font-bold text-[#c9a227]">{evidence.code}</span>
                  <span className={`px-2 py-0.5 text-xs font-medium rounded ${getTypeBadgeClass(evidence.type)}`}>
                    {evidence.type}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white pr-8">{evidence.name}</h3>
              </div>

              {/* Content */}
              <div className="p-4 sm:p-6 space-y-3 sm:space-y-6 overflow-y-auto flex-1">
                {/* Description */}
                <div>
                  <h4 className="text-xs sm:text-sm font-semibold text-gray-400 uppercase tracking-wider mb-1.5 sm:mb-2 flex items-center gap-1.5 sm:gap-2">
                    <FileText className="w-3 h-3 sm:w-4 sm:h-4" />
                    Descripción
                  </h4>
                  <p className="text-sm sm:text-base text-gray-300">{evidence.description}</p>
                </div>

                {/* Technical details */}
                <div className="bg-[#0c0c0e] rounded-lg p-3 sm:p-4">
                  <h4 className="text-xs sm:text-sm font-semibold text-[#c9a227] uppercase tracking-wider mb-2 sm:mb-3">
                    Detalles Técnicos
                  </h4>
                  <ul className="space-y-1.5 sm:space-y-2">
                    {evidence.technicalDetails.map((detail, index) => (
                      <li key={index} className="flex items-start gap-2 text-xs sm:text-sm">
                        <span className="text-[#c9a227]">•</span>
                        <span className="text-gray-300">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Forensic value */}
                <div className={`p-3 sm:p-4 rounded-lg ${
                  evidence.forensicValue.startsWith('CRÍTICO')
                    ? 'bg-red-500/10 border border-red-500/30'
                    : 'bg-[#c9a227]/10 border border-[#c9a227]/30'
                }`}>
                  <h4 className="text-xs sm:text-sm font-semibold uppercase tracking-wider mb-1 sm:mb-2">
                    Valor Probatorio
                  </h4>
                  <p className={`text-xs sm:text-sm ${
                    evidence.forensicValue.startsWith('CRÍTICO') ? 'text-red-300' : 'text-[#c9a227]'
                  }`}>
                    {evidence.forensicValue}
                  </p>
                </div>

                {/* Collection info */}
                <div className="grid grid-cols-2 gap-2 sm:gap-4">
                  <div className="bg-[#0c0c0e] rounded-lg p-2.5 sm:p-4">
                    <div className="flex items-center gap-1.5 sm:gap-2 mb-1 sm:mb-2">
                      <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-[#c9a227]" />
                      <span className="text-[10px] sm:text-xs text-gray-500">Ubicación</span>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-300 line-clamp-2">{evidence.location}</p>
                  </div>

                  <div className="bg-[#0c0c0e] rounded-lg p-2.5 sm:p-4">
                    <div className="flex items-center gap-1.5 sm:gap-2 mb-1 sm:mb-2">
                      <Box className="w-3 h-3 sm:w-4 sm:h-4 text-[#c9a227]" />
                      <span className="text-[10px] sm:text-xs text-gray-500">Embalaje</span>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-300 line-clamp-2">{evidence.packaging}</p>
                  </div>

                  <div className="bg-[#0c0c0e] rounded-lg p-2.5 sm:p-4">
                    <div className="flex items-center gap-1.5 sm:gap-2 mb-1 sm:mb-2">
                      <Package className="w-3 h-3 sm:w-4 sm:h-4 text-[#c9a227]" />
                      <span className="text-[10px] sm:text-xs text-gray-500">Recolección</span>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-300 line-clamp-2">{evidence.collectionMethod}</p>
                  </div>

                  <div className="bg-[#0c0c0e] rounded-lg p-2.5 sm:p-4">
                    <div className="flex items-center gap-1.5 sm:gap-2 mb-1 sm:mb-2">
                      <Truck className="w-3 h-3 sm:w-4 sm:h-4 text-[#c9a227]" />
                      <span className="text-[10px] sm:text-xs text-gray-500">Destino</span>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-300 line-clamp-2">{evidence.destination}</p>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="flex-shrink-0 bg-[#121216] border-t border-[#2a2a30] p-3 sm:p-4 flex justify-end">
                <button
                  onClick={() => setSelectedEvidence(null)}
                  className="flex items-center gap-2 px-4 sm:px-6 py-2 bg-[#c9a227] text-[#0c0c0e] rounded-lg text-sm sm:text-base font-medium hover:bg-[#a68520] transition-colors"
                >
                  Cerrar
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
