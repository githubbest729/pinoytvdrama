export type DramaTheme =
  | 'Family Inheritance'
  | 'OFW Homecoming'
  | 'Secret Heiress'
  | 'Forbidden Romance'
  | 'Corporate Revenge'
  | 'Barangay Rivalry'
  | 'Medical Drama'
  | 'Legal Thriller';

export type HolidayHook =
  | 'None'
  | 'Noche Buena'
  | 'Simbang Gabi'
  | 'Media Noche'
  | 'Fiesta'
  | 'Undas'
  | 'Holy Week';

export interface CharacterProfile {
  id: string;
  name: string;
  age: number;
  role: 'Lead' | 'Rival' | 'Matriarch' | 'Confidant';
  silhouetteAndFace: string;
  wardrobeLock: string;
  emotionalArc: string;
  speechMannerisms: string;
  veoVisualAnchor: string;
}

export interface LocationProfile {
  id: string;
  name: string;
  settingType: string;
  timeAndWeather: string;
  lightingAndPalette: string;
  propsAndExtras: string;
  soundscapeBed: string;
  veoEnvironmentAnchor: string;
}

export interface DialogueLine {
  speakerId: string;
  line: string;
  deliveryCue: string;
}

export interface VeoSegment {
  id: string;
  index: number;
  timecode: string;
  durationSeconds: number;
  arcBeat: string;
  locationId: string;
  characterIds: string[];
  cameraFramingAndMovement: string;
  actionBeats: {
    start: string;
    mid: string;
    end: string;
  };
  dialogueLines: DialogueLine[];
  audio: {
    ambientBed: string;
    spotSfx: string;
    musicalCue: string;
  };
}

export interface TeleseryeProject {
  id: string;
  metadata: {
    titleTagalog: string;
    titleEnglish: string;
    logline: string;
    theme: DramaTheme;
    secondaryTropes: string[];
    holidayHook: HolidayHook;
    targetRuntimeSeconds: number;
  };
  characters: CharacterProfile[];
  locations: LocationProfile[];
  segments: VeoSegment[];
}
