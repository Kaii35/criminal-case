export interface ChainOfCustodyEntry {
  time: string;
  action: string;
  responsible: string;
}

export interface Evidence {
  id: string;
  code: string;
  name: string;
  type: string;
  description: string;
  technicalDetails: string[];
  forensicValue: string;
  location: string;
  collectionMethod: string;
  packaging: string;
  destination: string;
  chainOfCustody: ChainOfCustodyEntry[];
}

export interface CrimeSceneElement {
  id: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  type: 'critical' | 'evidence' | 'weapon' | 'biological';
  description: string;
  empReference?: string;
}

export interface Distance {
  element: string;
  distance: string;
}

export interface CrimeScene {
  type: string;
  lighting: string;
  conditions: string[];
  bodyPosition: {
    position: string;
    wounds: string;
    defenseMarks: string;
  };
  distances: Distance[];
  interactiveElements: CrimeSceneElement[];
}

export interface InitialReport {
  callTime: string;
  caller: string;
  callDescription: string;
  dispatchTime: string;
  arrivalTime: string;
  observations: string[];
  firstResponder: {
    unit: string;
    actions: string[];
  };
  medicalConfirmation: string;
  ctiArrival: string;
}

export interface HypothesisConnection {
  from: string;
  to: string;
  type: string;
}

export interface Hypothesis {
  main: string;
  aggravatingFactors: string[];
  motive: {
    type: string;
    description: string;
    evidence: string;
  };
  connections: HypothesisConnection[];
}

export interface VictimProfile {
  name: string;
  age: number;
  occupation: string;
  institution: string;
  description: string;
  relevance: string;
  characteristics: string[];
}

export interface SuspectProfile {
  name: string;
  age: string;
  occupation: string;
  description: string;
  profile: {
    behavioral: string[];
    relationship: string;
    access: string;
  };
  characteristics: string[];
}

export interface Profiles {
  victim: VictimProfile;
  suspect: SuspectProfile;
}

export interface WeaponOrigin {
  type: string;
  registration: string;
  owner: string;
  ownerOccupation: string;
  justification: string;
  access: string;
  implications: string[];
}

export interface ReconstructionStep {
  step: number;
  title: string;
  description: string;
  icon: string;
}

export interface ForensicAnalysis {
  id: string;
  name: string;
  icon: string;
  status: string;
  findings: string[];
  conclusion: string;
}

export interface LegalClassification {
  crime: string;
  article: string;
  aggravatingFactors: string[];
}

export interface Conclusion {
  summary: string;
  keyPoints: string[];
  weaponAnalysis: string;
}

export interface CaseData {
  caseNumber: string;
  title: string;
  classification: string;
  date: string;
  time: string;
  location: string;
  status: string;
  initialReport: InitialReport;
  crimeScene: CrimeScene;
  evidences: Evidence[];
  hypothesis: Hypothesis;
  profiles: Profiles;
  weaponOrigin: WeaponOrigin;
  reconstruction: ReconstructionStep[];
  forensicAnalysis: ForensicAnalysis[];
  legalClassification: LegalClassification;
  conclusion: Conclusion;
}

export interface InvestigationState {
  started: boolean;
  currentSection: string;
  examinedElements: string[];
  viewedEvidences: string[];
}
