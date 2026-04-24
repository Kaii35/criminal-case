'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { caseData } from '@/data/caseData';
import {
  Lightbulb,
  AlertTriangle,
  DollarSign,
  Target,
  ArrowRight,
  Brain,
  Crosshair,
  Shield
} from 'lucide-react';

export default function Hypothesis() {
  const [activeConnection, setActiveConnection] = useState<number | null>(null);
  const { hypothesis, weaponOrigin } = caseData;

  const connectionNodes = [
    { id: 'debt', label: 'Deuda Económica', icon: DollarSign, color: 'text-green-400', bgColor: 'bg-green-500/20' },
    { id: 'conflict', label: 'Conflictos Previos', icon: AlertTriangle, color: 'text-yellow-400', bgColor: 'bg-yellow-500/20' },
    { id: 'frustration', label: 'Frustración Acumulada', icon: Brain, color: 'text-orange-400', bgColor: 'bg-orange-500/20' },
    { id: 'decision', label: 'Decisión de Actuar', icon: Target, color: 'text-red-400', bgColor: 'bg-red-500/20' },
    { id: 'weapon', label: 'Acceso al Arma', icon: Crosshair, color: 'text-purple-400', bgColor: 'bg-purple-500/20' },
    { id: 'execution', label: 'Ejecución del Plan', icon: Shield, color: 'text-[#c9a227]', bgColor: 'bg-[#c9a227]/20' }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-4 sm:space-y-8 px-1 sm:px-0">
      {/* Header */}
      <div>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 sm:gap-3 mb-2"
        >
          <Lightbulb className="w-5 h-5 sm:w-6 sm:h-6 text-[#c9a227] flex-shrink-0" />
          <h2 className="text-lg sm:text-2xl font-bold text-white">Hipótesis del Caso</h2>
        </motion.div>
        <p className="text-sm sm:text-base text-gray-400">
          Teoría construida a partir del análisis de evidencias
        </p>
      </div>

      {/* Main hypothesis */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-[#c9a227]/10 to-transparent border border-[#c9a227]/30 rounded-lg sm:rounded-xl p-3 sm:p-6"
      >
        <h3 className="text-sm sm:text-lg font-semibold text-[#c9a227] mb-2 sm:mb-4 flex items-center gap-2">
          <Target className="w-4 h-4 sm:w-5 sm:h-5" />
          Hipótesis Principal
        </h3>
        <p className="text-xs sm:text-lg text-gray-200 leading-relaxed">
          {hypothesis.main}
        </p>
      </motion.div>

      {/* Connection diagram */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-[#121216] border border-[#2a2a30] rounded-lg sm:rounded-xl p-3 sm:p-6"
      >
        <h3 className="text-sm sm:text-lg font-semibold text-white mb-3 sm:mb-6">Mapa de Conexiones</h3>

        {/* Visual connection flow */}
        <div className="relative">
          {/* Mobile: 3x2 grid layout */}
          <div className="sm:hidden">
            <div className="grid grid-cols-3 gap-2">
              {connectionNodes.map((node, index) => {
                const Icon = node.icon;
                const isActive = activeConnection === index;

                return (
                  <button
                    key={node.id}
                    onClick={() => setActiveConnection(activeConnection === index ? null : index)}
                    className={`relative flex flex-col items-center p-2 rounded-lg transition-all duration-200 touch-manipulation ${
                      isActive
                        ? `${node.bgColor} border-2 ${node.color.replace('text-', 'border-')} shadow-lg`
                        : 'bg-[#1a1a1f] border-2 border-transparent'
                    }`}
                  >
                    <div className={`w-9 h-9 rounded-full ${node.bgColor} flex items-center justify-center mb-1`}>
                      <Icon className={`w-4 h-4 ${node.color}`} />
                    </div>
                    <span className={`text-[9px] font-medium text-center leading-tight ${isActive ? 'text-white' : 'text-gray-400'}`}>
                      {node.label}
                    </span>
                    {/* Number indicator */}
                    <span className={`absolute top-1 right-1 w-4 h-4 rounded-full text-[8px] flex items-center justify-center ${isActive ? 'bg-white/20 text-white' : 'bg-[#2a2a30] text-gray-500'}`}>
                      {index + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Desktop: centered flex */}
          <div className="hidden sm:flex items-center justify-center gap-3 px-4">
            {connectionNodes.map((node, index) => {
              const Icon = node.icon;
              const isActive = activeConnection === index;

              return (
                <div key={node.id} className="flex items-center">
                  {/* Node */}
                  <div
                    onMouseEnter={() => setActiveConnection(index)}
                    onMouseLeave={() => setActiveConnection(null)}
                    className={`relative flex flex-col items-center p-3 rounded-xl cursor-pointer transition-all duration-200 ${
                      isActive
                        ? `${node.bgColor} border-2 ${node.color.replace('text-', 'border-')} shadow-lg`
                        : 'bg-[#1a1a1f] border-2 border-transparent hover:bg-[#222228]'
                    }`}
                    style={{ zIndex: isActive ? 20 : 1 }}
                  >
                    <div className={`w-12 h-12 rounded-full ${node.bgColor} flex items-center justify-center mb-2`}>
                      <Icon className={`w-6 h-6 ${node.color}`} />
                    </div>
                    <span className={`text-xs font-medium text-center max-w-[80px] leading-tight ${isActive ? 'text-white' : 'text-gray-400'}`}>
                      {node.label}
                    </span>
                  </div>

                  {/* Arrow */}
                  {index < connectionNodes.length - 1 && (
                    <div className="mx-2 flex-shrink-0">
                      <ArrowRight className={`w-5 h-5 transition-colors duration-200 ${
                        activeConnection !== null && (activeConnection === index || activeConnection === index + 1)
                          ? 'text-[#c9a227]'
                          : 'text-[#3a3a42]'
                      }`} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Connection description */}
        <div className="mt-4 sm:mt-6 p-3 sm:p-4 bg-[#0c0c0e] rounded-lg">
          <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
            La secuencia de eventos muestra cómo una situación de <span className="text-green-400">deuda económica</span> generó
            <span className="text-yellow-400"> conflictos previos</span> que llevaron a una <span className="text-orange-400">frustración acumulada</span>.
            Esta frustración derivó en la <span className="text-red-400">decisión de actuar violentamente</span>, aprovechando el
            <span className="text-purple-400"> acceso al arma</span> familiar para finalmente <span className="text-[#c9a227]">ejecutar el plan</span>.
          </p>
        </div>
      </motion.div>

      {/* Motive analysis */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-[#121216] border border-[#2a2a30] rounded-lg sm:rounded-xl p-3 sm:p-6"
      >
        <h3 className="text-sm sm:text-lg font-semibold text-white mb-3 sm:mb-4 flex items-center gap-2">
          <Brain className="w-4 h-4 sm:w-5 sm:h-5 text-[#c9a227]" />
          Análisis del Móvil
        </h3>

        <div className="space-y-3 sm:space-y-0 sm:grid sm:grid-cols-2 sm:gap-6">
          <div className="p-2.5 bg-[#0c0c0e] rounded-lg">
            <span className="text-[10px] sm:text-xs text-gray-500 uppercase tracking-wider">Tipo de móvil</span>
            <p className="text-base sm:text-xl font-semibold text-[#c9a227] mt-1">{hypothesis.motive.type}</p>
          </div>

          <div className="p-2.5 bg-[#0c0c0e] rounded-lg sm:row-span-2">
            <span className="text-[10px] sm:text-xs text-gray-500 uppercase tracking-wider">Evidencia clave</span>
            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mt-1">
              {hypothesis.motive.evidence}
            </p>
          </div>

          <div className="p-2.5 bg-[#0c0c0e] rounded-lg">
            <span className="text-[10px] sm:text-xs text-gray-500 uppercase tracking-wider">Descripción</span>
            <p className="text-xs sm:text-base text-gray-300 mt-1 leading-relaxed">
              {hypothesis.motive.description}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Aggravating factors */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-red-500/10 border border-red-500/30 rounded-lg sm:rounded-xl p-3 sm:p-6"
      >
        <h3 className="text-sm sm:text-lg font-semibold text-red-400 mb-2 sm:mb-4 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5" />
          Factores Agravantes
        </h3>

        <div className="space-y-1.5 sm:space-y-0 sm:grid sm:grid-cols-2 sm:gap-3">
          {hypothesis.aggravatingFactors.map((factor, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.05 }}
              className="flex items-center gap-2 p-2 sm:p-3 bg-red-500/10 rounded-lg"
            >
              <div className="w-1.5 h-1.5 bg-red-500 rounded-full flex-shrink-0" />
              <span className="text-xs sm:text-base text-gray-300">{factor}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Weapon origin */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-[#121216] border border-[#2a2a30] rounded-lg sm:rounded-xl p-3 sm:p-6"
      >
        <h3 className="text-sm sm:text-lg font-semibold text-white mb-3 sm:mb-4 flex items-center gap-2">
          <Crosshair className="w-4 h-4 sm:w-5 sm:h-5 text-[#c9a227]" />
          Origen del Arma
        </h3>

        <div className="grid grid-cols-2 gap-2 sm:gap-4 mb-3 sm:mb-6">
          <div className="p-2 bg-[#0c0c0e] rounded-lg">
            <span className="text-[9px] sm:text-xs text-gray-500">Tipo</span>
            <p className="text-xs sm:text-base text-white font-medium">{weaponOrigin.type}</p>
          </div>
          <div className="p-2 bg-[#0c0c0e] rounded-lg">
            <span className="text-[9px] sm:text-xs text-gray-500">Registro</span>
            <p className="text-xs sm:text-base text-white">{weaponOrigin.registration}</p>
          </div>
          <div className="p-2 bg-[#0c0c0e] rounded-lg">
            <span className="text-[9px] sm:text-xs text-gray-500">Propietario</span>
            <p className="text-xs sm:text-base text-white">{weaponOrigin.owner}</p>
          </div>
          <div className="p-2 bg-[#0c0c0e] rounded-lg">
            <span className="text-[9px] sm:text-xs text-gray-500">Ocupación</span>
            <p className="text-xs sm:text-base text-white">{weaponOrigin.ownerOccupation}</p>
          </div>
        </div>

        <div className="p-2.5 sm:p-4 bg-[#0c0c0e] rounded-lg mb-2 sm:mb-4">
          <span className="text-[9px] sm:text-xs text-gray-500 block mb-1">Acceso al arma</span>
          <p className="text-xs sm:text-base text-gray-300">{weaponOrigin.access}</p>
        </div>

        <div className="p-2.5 sm:p-4 bg-purple-500/10 border border-purple-500/30 rounded-lg">
          <span className="text-[9px] sm:text-xs text-purple-400 block mb-1">Implicaciones</span>
          <ul className="space-y-1">
            {weaponOrigin.implications.map((implication, index) => (
              <li key={index} className="flex items-start gap-1.5 text-[11px] sm:text-sm text-gray-300">
                <span className="text-purple-400">•</span>
                {implication}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  );
}
