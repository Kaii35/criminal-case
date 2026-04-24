'use client';

import { create } from 'zustand';

interface InvestigationState {
  // Navigation
  started: boolean;
  currentSection: string;

  // Progress tracking
  examinedElements: string[];
  viewedEvidences: string[];
  viewedSections: string[];

  // Actions
  startInvestigation: () => void;
  setCurrentSection: (section: string) => void;
  examineElement: (elementId: string) => void;
  viewEvidence: (evidenceId: string) => void;
  markSectionViewed: (section: string) => void;
  resetInvestigation: () => void;

  // Getters
  getProgress: () => number;
  isElementExamined: (elementId: string) => boolean;
  isEvidenceViewed: (evidenceId: string) => boolean;
}

const TOTAL_SECTIONS = 8;
const TOTAL_EVIDENCES = 6;
const TOTAL_SCENE_ELEMENTS = 5;

export const useStore = create<InvestigationState>((set, get) => ({
  started: false,
  currentSection: 'initial-report',
  examinedElements: [],
  viewedEvidences: [],
  viewedSections: [],

  startInvestigation: () => set({ started: true }),

  setCurrentSection: (section) => {
    const { viewedSections, markSectionViewed } = get();
    if (!viewedSections.includes(section)) {
      markSectionViewed(section);
    }
    set({ currentSection: section });
  },

  examineElement: (elementId) => {
    const { examinedElements } = get();
    if (!examinedElements.includes(elementId)) {
      set({ examinedElements: [...examinedElements, elementId] });
    }
  },

  viewEvidence: (evidenceId) => {
    const { viewedEvidences } = get();
    if (!viewedEvidences.includes(evidenceId)) {
      set({ viewedEvidences: [...viewedEvidences, evidenceId] });
    }
  },

  markSectionViewed: (section) => {
    const { viewedSections } = get();
    if (!viewedSections.includes(section)) {
      set({ viewedSections: [...viewedSections, section] });
    }
  },

  resetInvestigation: () => set({
    started: false,
    currentSection: 'initial-report',
    examinedElements: [],
    viewedEvidences: [],
    viewedSections: []
  }),

  getProgress: () => {
    const { viewedSections, viewedEvidences, examinedElements } = get();
    const sectionProgress = (viewedSections.length / TOTAL_SECTIONS) * 40;
    const evidenceProgress = (viewedEvidences.length / TOTAL_EVIDENCES) * 30;
    const sceneProgress = (examinedElements.length / TOTAL_SCENE_ELEMENTS) * 30;
    return Math.round(sectionProgress + evidenceProgress + sceneProgress);
  },

  isElementExamined: (elementId) => {
    return get().examinedElements.includes(elementId);
  },

  isEvidenceViewed: (evidenceId) => {
    return get().viewedEvidences.includes(evidenceId);
  }
}));
