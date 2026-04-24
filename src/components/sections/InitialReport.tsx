'use client';

import { motion } from 'framer-motion';
import { caseData } from '@/data/caseData';
import {
  Phone,
  Clock,
  Eye,
  Shield,
  Stethoscope,
  Search,
  AlertTriangle,
  FileText,
  User,
  CheckCircle
} from 'lucide-react';

export default function InitialReport() {
  const { initialReport } = caseData;

  const timelineEvents = [
    {
      time: initialReport.callTime,
      title: "Llamada de emergencia (123)",
      description: initialReport.callDescription,
      icon: Phone,
      color: "text-red-400",
      bgColor: "bg-red-500/20"
    },
    {
      time: initialReport.dispatchTime,
      title: "Despacho de unidad",
      description: `${initialReport.firstResponder.unit} inicia desplazamiento`,
      icon: Shield,
      color: "text-blue-400",
      bgColor: "bg-blue-500/20"
    },
    {
      time: initialReport.arrivalTime,
      title: "Llegada al lugar",
      description: "Uniformados llegan a la escena",
      icon: Eye,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/20"
    },
    {
      time: initialReport.medicalConfirmation,
      title: "Confirmación médica",
      description: "Personal médico confirma el fallecimiento",
      icon: Stethoscope,
      color: "text-purple-400",
      bgColor: "bg-purple-500/20"
    },
    {
      time: initialReport.ctiArrival,
      title: "Llegada CTI",
      description: "Cuerpo Técnico de Investigación asume actos urgentes",
      icon: Search,
      color: "text-[#c9a227]",
      bgColor: "bg-[#c9a227]/20"
    }
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 sm:gap-3 mb-2"
          >
            <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-[#c9a227] flex-shrink-0" />
            <h2 className="text-lg sm:text-2xl font-bold text-white">Informe Inicial</h2>
          </motion.div>
          <p className="text-sm sm:text-base text-gray-400">
            Reporte de primera respuesta y notificación del hecho
          </p>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="px-3 sm:px-4 py-2 bg-[#121216] border border-[#2a2a30] rounded-lg self-start"
        >
          <span className="text-[10px] sm:text-xs text-gray-500 block">Fecha del hecho</span>
          <span className="font-mono text-sm sm:text-base text-[#c9a227]">{caseData.date}</span>
        </motion.div>
      </div>

      {/* Alert notification */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 sm:p-6"
      >
        <div className="flex flex-col sm:flex-row items-start gap-3 sm:gap-4">
          <div className="p-2 sm:p-3 bg-red-500/20 rounded-lg flex-shrink-0">
            <AlertTriangle className="w-5 h-5 sm:w-6 sm:h-6 text-red-400" />
          </div>
          <div>
            <h3 className="font-semibold text-red-400 mb-2 text-sm sm:text-base">Notificación de Emergencia</h3>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
              Siendo las <span className="font-mono text-white">{initialReport.callTime}</span> horas,
              la central de radio de la Policía Nacional recibe llamada a la línea 123 por parte de un{' '}
              <span className="text-white">{initialReport.caller}</span>, quien informa sobre{' '}
              <span className="text-red-400">{initialReport.callDescription.toLowerCase()}</span>.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Timeline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-[#121216] border border-[#2a2a30] rounded-xl p-4 sm:p-6"
      >
        <h3 className="text-base sm:text-lg font-semibold text-white mb-4 sm:mb-6 flex items-center gap-2">
          <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-[#c9a227]" />
          Cronología de Respuesta
        </h3>

        <div className="relative ml-1 sm:ml-2">
          {/* Timeline line - positioned to go through center of icons */}
          <div
            className="absolute w-0.5 bg-gradient-to-b from-[#c9a227] via-[#2a2a30] to-transparent hidden sm:block"
            style={{ left: '20px', top: '24px', bottom: '24px', zIndex: 0 }}
          />
          <div
            className="absolute w-0.5 bg-gradient-to-b from-[#c9a227] via-[#2a2a30] to-transparent sm:hidden"
            style={{ left: '16px', top: '20px', bottom: '20px', zIndex: 0 }}
          />

          <div className="space-y-4 sm:space-y-5">
            {timelineEvents.map((event, index) => {
              const Icon = event.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="relative flex items-start gap-3 sm:gap-4"
                >
                  {/* Icon container with solid background */}
                  <div
                    className="relative flex-shrink-0"
                    style={{ zIndex: 10 }}
                  >
                    {/* Solid background circle to cover the line */}
                    <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-[#121216] flex items-center justify-center border border-[#2a2a30]">
                      <div className={`w-7 h-7 sm:w-9 sm:h-9 rounded-md sm:rounded-lg ${event.bgColor} flex items-center justify-center`}>
                        <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${event.color}`} />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-0.5 sm:pt-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-1">
                      <span className="font-mono text-xs sm:text-sm text-[#c9a227] bg-[#c9a227]/10 px-1.5 sm:px-2 py-0.5 rounded">
                        {event.time} hrs
                      </span>
                      <span className="font-semibold text-sm sm:text-base text-white">{event.title}</span>
                    </div>
                    <p className="text-gray-400 text-xs sm:text-sm">{event.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Observations grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {/* First observations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-[#121216] border border-[#2a2a30] rounded-xl p-4 sm:p-6"
        >
          <h3 className="text-base sm:text-lg font-semibold text-white mb-3 sm:mb-4 flex items-center gap-2">
            <Eye className="w-4 h-4 sm:w-5 sm:h-5 text-[#c9a227]" />
            Observaciones Iniciales
          </h3>
          <ul className="space-y-2 sm:space-y-3">
            {initialReport.observations.map((observation, index) => (
              <li key={index} className="flex items-start gap-2 sm:gap-3">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-500 rounded-full mt-1.5 sm:mt-2 flex-shrink-0" />
                <span className="text-sm sm:text-base text-gray-300">{observation}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* First responder actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-[#121216] border border-[#2a2a30] rounded-xl p-4 sm:p-6"
        >
          <h3 className="text-base sm:text-lg font-semibold text-white mb-3 sm:mb-4 flex items-center gap-2">
            <User className="w-4 h-4 sm:w-5 sm:h-5 text-[#c9a227]" />
            Acciones del Primer Respondiente
          </h3>
          <div className="mb-3 sm:mb-4 p-2 sm:p-3 bg-[#0c0c0e] rounded-lg">
            <span className="text-[10px] sm:text-xs text-gray-500">Unidad</span>
            <p className="font-mono text-sm sm:text-base text-white">{initialReport.firstResponder.unit}</p>
          </div>
          <ul className="space-y-2 sm:space-y-3">
            {initialReport.firstResponder.actions.map((action, index) => (
              <li key={index} className="flex items-start gap-2 sm:gap-3">
                <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm sm:text-base text-gray-300">{action}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* Case info summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-gradient-to-r from-[#c9a227]/10 to-transparent border border-[#c9a227]/30 rounded-xl p-4 sm:p-6"
      >
        <h3 className="text-base sm:text-lg font-semibold text-[#c9a227] mb-3 sm:mb-4">Datos del Caso</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          <div className="p-2 sm:p-0 bg-[#c9a227]/5 sm:bg-transparent rounded-lg">
            <span className="text-[10px] sm:text-xs text-gray-500 block mb-0.5 sm:mb-1">Radicado</span>
            <span className="font-mono text-xs sm:text-base text-white break-all">{caseData.caseNumber}</span>
          </div>
          <div className="p-2 sm:p-0 bg-[#c9a227]/5 sm:bg-transparent rounded-lg">
            <span className="text-[10px] sm:text-xs text-gray-500 block mb-0.5 sm:mb-1">Clasificación</span>
            <span className="text-xs sm:text-base text-red-400 font-medium">{caseData.classification}</span>
          </div>
          <div className="p-2 sm:p-0 bg-[#c9a227]/5 sm:bg-transparent rounded-lg col-span-2 md:col-span-1">
            <span className="text-[10px] sm:text-xs text-gray-500 block mb-0.5 sm:mb-1">Lugar</span>
            <span className="text-xs sm:text-base text-white">{caseData.location}</span>
          </div>
          <div className="p-2 sm:p-0 bg-[#c9a227]/5 sm:bg-transparent rounded-lg col-span-2 md:col-span-1">
            <span className="text-[10px] sm:text-xs text-gray-500 block mb-0.5 sm:mb-1">Estado</span>
            <span className="text-xs sm:text-base text-yellow-400 font-medium">{caseData.status}</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
