'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { caseData } from '@/data/caseData';
import {
  MapPin,
  Lightbulb,
  Ruler,
  Eye,
  X,
  AlertTriangle,
  ChevronRight,
  Target,
  Info,
  Maximize2,
  RotateCcw
} from 'lucide-react';

export default function CrimeSceneInspection() {
  const { examineElement, isElementExamined, examinedElements } = useStore();
  const [selectedElement, setSelectedElement] = useState<string | null>(null);
  const [hoveredElement, setHoveredElement] = useState<string | null>(null);
  const [showFullscreenMap, setShowFullscreenMap] = useState(false);

  const { crimeScene } = caseData;
  const selectedData = crimeScene.interactiveElements.find(e => e.id === selectedElement);

  const handleElementClick = (elementId: string) => {
    examineElement(elementId);
    setSelectedElement(elementId);
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'critical': return { border: 'border-red-500', bg: 'bg-red-500', text: 'text-red-400' };
      case 'evidence': return { border: 'border-yellow-500', bg: 'bg-yellow-500', text: 'text-yellow-400' };
      case 'weapon': return { border: 'border-orange-500', bg: 'bg-orange-500', text: 'text-orange-400' };
      case 'biological': return { border: 'border-purple-500', bg: 'bg-purple-500', text: 'text-purple-400' };
      default: return { border: 'border-gray-500', bg: 'bg-gray-500', text: 'text-gray-400' };
    }
  };

  // SVG Scene component to reuse in both views
  const SceneSVG = () => (
    <svg
      viewBox="0 0 800 400"
      className="absolute inset-0 w-full h-full"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Definitions */}
      <defs>
        <pattern id="tiles" patternUnits="userSpaceOnUse" width="40" height="40">
          <rect width="40" height="40" fill="#0c0c0e" stroke="#1a1a1f" strokeWidth="1" />
        </pattern>
        <pattern id="wallTexture" patternUnits="userSpaceOnUse" width="8" height="8">
          <rect width="8" height="8" fill="#2a2a30" />
          <rect x="0" y="0" width="4" height="4" fill="#252529" />
          <rect x="4" y="4" width="4" height="4" fill="#252529" />
        </pattern>
      </defs>

      <rect x="0" y="0" width="800" height="400" fill="#1a1a1f" />
      <rect x="40" y="60" width="720" height="280" fill="url(#tiles)" />
      <rect x="40" y="40" width="720" height="20" fill="url(#wallTexture)" stroke="#3a3a42" strokeWidth="2" />
      <rect x="40" y="340" width="720" height="20" fill="url(#wallTexture)" stroke="#3a3a42" strokeWidth="2" />
      <rect x="20" y="60" width="20" height="280" fill="#0c0c0e" stroke="#2a2a30" strokeWidth="1" />
      <text x="30" y="200" fontSize="12" fill="#3a3a42" textAnchor="middle" transform="rotate(-90, 30, 200)">ENTRADA</text>
      <rect x="760" y="60" width="20" height="280" fill="#0c0c0e" stroke="#2a2a30" strokeWidth="1" />
      <text x="770" y="200" fontSize="12" fill="#3a3a42" textAnchor="middle" transform="rotate(90, 770, 200)">BLOQUE X</text>
      <rect x="300" y="40" width="80" height="20" fill="#1a1a1f" stroke="#c9a227" strokeWidth="1" />
      <text x="340" y="54" fontSize="10" fill="#c9a227" textAnchor="middle">AULA X-201</text>
      <rect x="500" y="40" width="80" height="20" fill="#1a1a1f" stroke="#3a3a42" strokeWidth="1" />
      <text x="540" y="54" fontSize="10" fill="#3a3a42" textAnchor="middle">AULA X-202</text>
      <rect x="200" y="340" width="80" height="20" fill="#1a1a1f" stroke="#3a3a42" strokeWidth="1" />
      <text x="240" y="354" fontSize="10" fill="#3a3a42" textAnchor="middle">BAÑOS</text>
      <rect x="600" y="340" width="80" height="20" fill="#1a1a1f" stroke="#3a3a42" strokeWidth="1" />
      <text x="640" y="354" fontSize="10" fill="#3a3a42" textAnchor="middle">ESCALERA</text>

      {/* Blood pool */}
      <ellipse cx="420" cy="210" rx="70" ry="50" fill="#3a1010" opacity="0.4" />
      <ellipse cx="415" cy="205" rx="55" ry="40" fill="#4a1515" opacity="0.6" />
      <ellipse cx="410" cy="200" rx="40" ry="30" fill="#6a1f1f" opacity="0.8" />

      {/* Body outline */}
      <g stroke="#dc3545" strokeWidth="2" fill="none" opacity="0.7">
        <ellipse cx="400" cy="140" rx="18" ry="22" />
        <line x1="400" y1="162" x2="400" y2="170" />
        <line x1="355" y1="175" x2="445" y2="175" />
        <ellipse cx="400" cy="210" rx="45" ry="45" />
        <line x1="355" y1="175" x2="310" y2="200" />
        <ellipse cx="300" cy="205" rx="12" ry="8" />
        <line x1="445" y1="175" x2="490" y2="200" />
        <ellipse cx="500" cy="205" rx="12" ry="8" />
        <line x1="365" y1="255" x2="435" y2="255" />
        <line x1="375" y1="255" x2="360" y2="320" />
        <ellipse cx="355" cy="330" rx="10" ry="15" />
        <line x1="425" y1="255" x2="440" y2="320" />
        <ellipse cx="445" cy="330" rx="10" ry="15" />
      </g>

      {/* Shotgun */}
      <g transform="translate(150, 280)">
        <rect x="0" y="0" width="80" height="12" rx="3" fill="#4a4a4a" stroke="#5a5a5a" strokeWidth="1" />
        <rect x="70" y="-3" width="25" height="18" rx="2" fill="#3a3a3a" stroke="#4a4a4a" strokeWidth="1" />
        <circle cx="8" cy="6" r="4" fill="#2a2a2a" />
        <text x="45" y="-10" fontSize="11" fill="#c9a227" textAnchor="middle" fontWeight="bold">ESCOPETA</text>
      </g>

      {/* Shell casing */}
      <g transform="translate(510, 150)">
        <ellipse cx="0" cy="0" rx="8" ry="4" fill="#c9a227" opacity="0.8" />
        <ellipse cx="0" cy="-2" rx="6" ry="3" fill="#d4b030" />
        <text x="0" y="-15" fontSize="10" fill="#c9a227" textAnchor="middle">VAINILLA</text>
      </g>

      {/* Wallet */}
      <g transform="translate(470, 260)">
        <rect x="-15" y="-10" width="30" height="20" rx="3" fill="#4a3a2a" stroke="#5a4a3a" strokeWidth="1" />
        <line x1="-12" y1="-5" x2="12" y2="-5" stroke="#5a4a3a" strokeWidth="1" />
        <text x="0" y="25" fontSize="10" fill="#c9a227" textAnchor="middle">BILLETERA</text>
      </g>

      {/* Distance markers */}
      <g stroke="#c9a227" strokeWidth="1.5" strokeDasharray="8,4" opacity="0.7">
        <line x1="440" y1="170" x2="500" y2="155" />
        <line x1="360" y1="230" x2="230" y2="280" />
      </g>

      <g>
        <rect x="455" y="148" width="45" height="18" rx="3" fill="#0c0c0e" opacity="0.9" />
        <text x="478" y="162" fontSize="12" fill="#c9a227" textAnchor="middle" fontWeight="bold">1.5 m</text>
        <rect x="270" y="240" width="40" height="18" rx="3" fill="#0c0c0e" opacity="0.9" />
        <text x="290" y="254" fontSize="12" fill="#c9a227" textAnchor="middle" fontWeight="bold">4 m</text>
      </g>

      {/* Scale indicator */}
      <g transform="translate(650, 370)">
        <line x1="0" y1="0" x2="80" y2="0" stroke="#c9a227" strokeWidth="2" />
        <line x1="0" y1="-6" x2="0" y2="6" stroke="#c9a227" strokeWidth="2" />
        <line x1="80" y1="-6" x2="80" y2="6" stroke="#c9a227" strokeWidth="2" />
        <line x1="40" y1="-4" x2="40" y2="4" stroke="#c9a227" strokeWidth="1" />
        <text x="40" y="-12" fontSize="12" fill="#c9a227" textAnchor="middle">ESCALA: 2m</text>
      </g>

      {/* North indicator */}
      <g transform="translate(80, 90)">
        <circle cx="0" cy="0" r="20" fill="#0c0c0e" stroke="#c9a227" strokeWidth="1.5" />
        <polygon points="0,-15 -5,5 0,0 5,5" fill="#c9a227" />
        <polygon points="0,15 -5,-5 0,0 5,-5" fill="#3a3a42" />
        <text x="0" y="-25" fontSize="14" fill="#c9a227" textAnchor="middle" fontWeight="bold">N</text>
      </g>

      <g transform="translate(400, 25)">
        <text x="0" y="0" fontSize="14" fill="#c9a227" textAnchor="middle" fontWeight="bold">PASILLO BLOQUE X - UNIVERSIDAD DE MEDELLÍN</text>
      </g>

      <g opacity="0.3">
        <circle cx="400" cy="200" r="100" fill="none" stroke="#dc3545" strokeWidth="1" strokeDasharray="5,5" />
        <text x="400" y="310" fontSize="10" fill="#dc3545" textAnchor="middle">ZONA CRÍTICA</text>
      </g>
    </svg>
  );

  // Interactive markers component
  const InteractiveMarkers = ({ isFullscreen = false }: { isFullscreen?: boolean }) => (
    <>
      {crimeScene.interactiveElements.map((element) => {
        const colors = getTypeColor(element.type);
        const isExamined = isElementExamined(element.id);
        const isHovered = hoveredElement === element.id;
        const markerSize = isFullscreen ? 'w-12 h-12' : 'w-8 h-8';
        const iconSize = isFullscreen ? 'w-6 h-6' : 'w-4 h-4';

        return (
          <motion.button
            key={element.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 touch-manipulation"
            style={{
              left: `${element.x}%`,
              top: `${element.y}%`,
            }}
            onMouseEnter={() => setHoveredElement(element.id)}
            onMouseLeave={() => setHoveredElement(null)}
            onClick={() => handleElementClick(element.id)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            {!isExamined && (
              <motion.div
                className={`absolute inset-0 ${colors.bg} rounded-full`}
                animate={{ scale: [1, 1.6, 1], opacity: [0.4, 0, 0.4] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            )}

            <div
              className={`relative ${markerSize} rounded-full border-2 ${colors.border} ${
                isExamined ? 'bg-green-500/30 border-green-500' : colors.bg + '/30'
              } flex items-center justify-center cursor-pointer transition-all shadow-lg`}
            >
              <Target className={`${iconSize} ${isExamined ? 'text-green-400' : colors.text}`} />
            </div>

            <AnimatePresence>
              {isHovered && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 z-20"
                >
                  <div className="bg-[#1a1a1f] border border-[#2a2a30] rounded-lg px-3 py-2 shadow-xl whitespace-nowrap">
                    <p className="text-sm font-medium text-white">{element.name}</p>
                    {element.empReference && (
                      <p className={`text-xs ${colors.text}`}>{element.empReference}</p>
                    )}
                    <p className="text-xs text-gray-500 mt-1">Toca para examinar</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        );
      })}
    </>
  );

  // Legend component
  const Legend = ({ compact = false }: { compact?: boolean }) => (
    <div className={`bg-[#0c0c0e]/95 backdrop-blur-sm border border-[#2a2a30] rounded-lg ${compact ? 'p-2' : 'p-3'}`}>
      <p className={`${compact ? 'text-[10px]' : 'text-xs'} text-gray-500 mb-1.5`}>Leyenda</p>
      <div className={`${compact ? 'grid grid-cols-2 gap-1' : 'space-y-1'}`}>
        {[
          { type: 'critical', label: 'Crítico' },
          { type: 'evidence', label: 'Evidencia' },
          { type: 'weapon', label: 'Arma' },
          { type: 'biological', label: 'Biológico' },
        ].map((item) => {
          const colors = getTypeColor(item.type);
          return (
            <div key={item.type} className="flex items-center gap-1.5">
              <div className={`${compact ? 'w-2 h-2' : 'w-3 h-3'} rounded-full ${colors.bg}/50 border ${colors.border} flex-shrink-0`} />
              <span className={`${compact ? 'text-[10px]' : 'text-xs'} text-gray-400`}>{item.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto space-y-4 sm:space-y-8 px-1 sm:px-0">
      {/* Header */}
      <div>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 sm:gap-3 mb-2"
        >
          <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-[#c9a227] flex-shrink-0" />
          <h2 className="text-lg sm:text-2xl font-bold text-white">Inspección del Lugar</h2>
        </motion.div>
        <p className="text-sm sm:text-base text-gray-400">
          Examina los puntos marcados en el plano
        </p>
      </div>

      {/* Scene info cards */}
      <div className="grid grid-cols-3 gap-2 sm:gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#121216] border border-[#2a2a30] rounded-lg sm:rounded-xl p-2 sm:p-4"
        >
          <div className="flex items-center gap-1 sm:gap-2 mb-1 sm:mb-2">
            <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-[#c9a227]" />
            <span className="text-xs sm:text-sm text-gray-400 truncate">Lugar</span>
          </div>
          <p className="font-medium text-white text-xs sm:text-base truncate">{crimeScene.type}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-[#121216] border border-[#2a2a30] rounded-lg sm:rounded-xl p-2 sm:p-4"
        >
          <div className="flex items-center gap-1 sm:gap-2 mb-1 sm:mb-2">
            <Lightbulb className="w-3 h-3 sm:w-4 sm:h-4 text-[#c9a227]" />
            <span className="text-xs sm:text-sm text-gray-400">Luz</span>
          </div>
          <p className="font-medium text-white text-xs sm:text-base">{crimeScene.lighting}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-[#121216] border border-[#2a2a30] rounded-lg sm:rounded-xl p-2 sm:p-4"
        >
          <div className="flex items-center gap-1 sm:gap-2 mb-1 sm:mb-2">
            <Eye className="w-3 h-3 sm:w-4 sm:h-4 text-[#c9a227]" />
            <span className="text-xs sm:text-sm text-gray-400 hidden sm:inline">Examinados</span>
            <span className="text-xs text-gray-400 sm:hidden">Exam.</span>
          </div>
          <p className="font-medium text-white text-xs sm:text-base">
            {examinedElements.length}/{crimeScene.interactiveElements.length}
          </p>
        </motion.div>
      </div>

      {/* Mobile: Button to open fullscreen map */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="sm:hidden"
      >
        <button
          onClick={() => setShowFullscreenMap(true)}
          className="w-full bg-[#121216] border border-[#2a2a30] rounded-lg overflow-hidden group hover:border-[#c9a227]/50 transition-all"
        >
          {/* Preview image */}
          <div className="relative h-40 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1f] to-[#0c0c0e]">
              <SceneSVG />
            </div>
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <div className="text-center">
                <div className="w-14 h-14 rounded-full bg-[#c9a227]/20 border-2 border-[#c9a227] flex items-center justify-center mx-auto mb-2 group-hover:scale-110 transition-transform">
                  <Maximize2 className="w-6 h-6 text-[#c9a227]" />
                </div>
                <p className="text-white font-medium text-sm">Ver Plano Interactivo</p>
                <p className="text-gray-400 text-xs mt-1 flex items-center justify-center gap-1">
                  <RotateCcw className="w-3 h-3" />
                  Gira tu dispositivo
                </p>
              </div>
            </div>
          </div>
          {/* Info bar */}
          <div className="p-3 flex items-center justify-between bg-[#0c0c0e]">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-[#c9a227]" />
              <span className="text-xs text-gray-400">
                {crimeScene.interactiveElements.length} puntos de evidencia
              </span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-[#c9a227] transition-colors" />
          </div>
        </button>
      </motion.div>

      {/* Desktop: Interactive scene */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="relative bg-[#121216] border border-[#2a2a30] rounded-xl overflow-hidden hidden sm:block"
      >
        <div className="relative aspect-[2/1] min-h-[450px]">
          <SceneSVG />
          <InteractiveMarkers />
          <div className="absolute bottom-4 left-4">
            <Legend />
          </div>
        </div>
      </motion.div>

      {/* Fullscreen Map Modal for Mobile */}
      <AnimatePresence>
        {showFullscreenMap && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0c0c0e] sm:hidden"
          >
            {/* Close button */}
            <button
              onClick={() => setShowFullscreenMap(false)}
              className="absolute top-4 right-4 z-50 p-2 bg-[#121216] border border-[#2a2a30] rounded-full text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Rotate instruction */}
            <div className="absolute top-4 left-4 z-50 flex items-center gap-2 px-3 py-1.5 bg-[#121216]/90 border border-[#2a2a30] rounded-full">
              <RotateCcw className="w-4 h-4 text-[#c9a227]" />
              <span className="text-xs text-gray-400">Rota para mejor vista</span>
            </div>

            {/* Progress indicator */}
            <div className="absolute bottom-4 left-4 z-50">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-[#121216]/90 border border-[#2a2a30] rounded-full">
                <Eye className="w-4 h-4 text-[#c9a227]" />
                <span className="text-xs text-white">
                  {examinedElements.length}/{crimeScene.interactiveElements.length} examinados
                </span>
              </div>
            </div>

            {/* Legend */}
            <div className="absolute bottom-4 right-4 z-50">
              <Legend compact />
            </div>

            {/* Full map - horizontal optimized */}
            <div className="w-full h-full flex items-center justify-center p-4">
              <div className="relative w-full h-full max-h-[100vw]" style={{ aspectRatio: '2/1' }}>
                <SceneSVG />
                <InteractiveMarkers isFullscreen />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scene conditions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-[#121216] border border-[#2a2a30] rounded-lg sm:rounded-xl p-3 sm:p-6"
        >
          <h3 className="text-sm sm:text-lg font-semibold text-white mb-2 sm:mb-4 flex items-center gap-2">
            <Info className="w-4 h-4 sm:w-5 sm:h-5 text-[#c9a227]" />
            Condiciones de la Escena
          </h3>
          <ul className="space-y-1.5 sm:space-y-3">
            {crimeScene.conditions.map((condition, index) => (
              <li key={index} className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-[#c9a227] rounded-full mt-1.5 flex-shrink-0" />
                <span className="text-xs sm:text-base text-gray-300">{condition}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-[#121216] border border-[#2a2a30] rounded-lg sm:rounded-xl p-3 sm:p-6"
        >
          <h3 className="text-sm sm:text-lg font-semibold text-white mb-2 sm:mb-4 flex items-center gap-2">
            <Ruler className="w-4 h-4 sm:w-5 sm:h-5 text-[#c9a227]" />
            Distancias Relevantes
          </h3>
          <div className="space-y-2 sm:space-y-4">
            {crimeScene.distances.map((distance, index) => (
              <div key={index} className="flex items-center justify-between p-2 sm:p-3 bg-[#0c0c0e] rounded-lg gap-2">
                <span className="text-xs sm:text-base text-gray-300">{distance.element}</span>
                <span className="font-mono text-xs sm:text-base text-[#c9a227] whitespace-nowrap">{distance.distance}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Body position info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-red-500/10 border border-red-500/30 rounded-lg sm:rounded-xl p-3 sm:p-6"
      >
        <h3 className="text-sm sm:text-lg font-semibold text-red-400 mb-2 sm:mb-4 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5" />
          Posición del Cuerpo
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4">
          <div className="p-2 bg-red-500/5 rounded-lg">
            <span className="text-[10px] sm:text-xs text-gray-500 block mb-0.5">Posición</span>
            <span className="text-xs sm:text-base text-white">{crimeScene.bodyPosition.position}</span>
          </div>
          <div className="p-2 bg-red-500/5 rounded-lg">
            <span className="text-[10px] sm:text-xs text-gray-500 block mb-0.5">Heridas visibles</span>
            <span className="text-xs sm:text-base text-white">{crimeScene.bodyPosition.wounds}</span>
          </div>
          <div className="p-2 bg-red-500/5 rounded-lg">
            <span className="text-[10px] sm:text-xs text-gray-500 block mb-0.5">Signos de defensa</span>
            <span className="text-xs sm:text-base text-white">{crimeScene.bodyPosition.defenseMarks}</span>
          </div>
        </div>
      </motion.div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedElement && selectedData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center sm:p-4"
            onClick={() => setSelectedElement(null)}
          >
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 100 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full sm:max-w-lg bg-[#121216] border-t sm:border border-[#2a2a30] rounded-t-2xl sm:rounded-xl overflow-hidden max-h-[80vh] sm:max-h-[90vh] flex flex-col"
            >
              <div className="w-12 h-1 bg-gray-600 rounded-full mx-auto mt-3 sm:hidden" />

              <div className={`flex-shrink-0 p-4 sm:p-6 border-b border-[#2a2a30] ${getTypeColor(selectedData.type).bg}/10`}>
                <button
                  onClick={() => setSelectedElement(null)}
                  className="absolute top-3 sm:top-4 right-3 sm:right-4 p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>

                {selectedData.empReference && (
                  <span className={`inline-block px-2 py-1 text-xs font-mono rounded ${getTypeColor(selectedData.type).bg}/20 ${getTypeColor(selectedData.type).text} mb-2`}>
                    {selectedData.empReference}
                  </span>
                )}
                <h3 className="text-lg sm:text-xl font-bold text-white pr-8">{selectedData.name}</h3>
              </div>

              <div className="p-4 sm:p-6 overflow-y-auto flex-1">
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed">{selectedData.description}</p>

                {selectedData.empReference && (
                  <div className="mt-3 sm:mt-4 p-3 sm:p-4 bg-[#0c0c0e] rounded-lg">
                    <p className="text-xs sm:text-sm text-gray-400">
                      <span className="text-[#c9a227]">Nota:</span> Este elemento está catalogado como {selectedData.empReference} en el registro de evidencias.
                    </p>
                  </div>
                )}
              </div>

              <div className="flex-shrink-0 p-3 sm:p-4 border-t border-[#2a2a30] flex justify-end">
                <button
                  onClick={() => setSelectedElement(null)}
                  className="flex items-center gap-2 px-4 py-2 bg-[#c9a227] text-[#0c0c0e] rounded-lg text-sm sm:text-base font-medium hover:bg-[#a68520] transition-colors"
                >
                  Continuar
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
