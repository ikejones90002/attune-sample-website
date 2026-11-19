export interface AccessibilityNeeds {
  deafHoH: boolean;
  blindLowVision: boolean;
  mobility: boolean;
  cognitive: boolean;
  other: boolean;
  otherDetails: string;
}

export interface CommunicationPrefs {
  asl: boolean;
  bsl: boolean;
  otherSignLanguage: string;
  lipReading: boolean;
  captions: boolean;
  screenReader: boolean;
  voiceControl: boolean;
  largeText: boolean;
}

export interface MatchingPrefs {
  ageMin: number;
  ageMax: number;
  maxDistanceMi: number;
  openTo: string[];
}

/** Gender values used by profiles and by the "I'm open to" preference. */
export type Gender = 'Woman' | 'Man' | 'Nonbinary';

export interface UserProfile {
  name: string;
  age: number;
  /** '' when the user hasn't said (profiles stored before this field existed read as undefined). */
  gender: Gender | '';
  location: string;
  bio: string;
  interests: string[];
  accessibilityNeeds: AccessibilityNeeds;
  communicationPreferences: CommunicationPrefs;
  matchingPrefs: MatchingPrefs;
  onboardingComplete: boolean;
}

export interface SampleProfile {
  id: string;
  name: string;
  age: number;
  gender: Gender;
  location: string;
  distanceMi: number;
  bio: string;
  interests: string[];
  communication: string[];
  access: string[];
  gradient: [string, string];
  photo: string;
  likesMeBack: boolean;
}

export interface MatchRecord {
  profileId: string;
  matchedAt: string;
}

export interface ChatMessage {
  id: string;
  from: 'me' | 'them';
  text: string;
  at: string;
}
