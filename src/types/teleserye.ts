export type LanguageDial = 'pure_tagalog' | 'natural_taglish' | 'regional_taglish';

export type Trope =
  | 'OFW Sacrifice'
  | 'Breadwinner Guilt'
  | 'Secret Heir / Ampon'
  | 'Barangay Gossip'
  | 'Rich vs. Poor Romance'
  | 'Utang na Loob'
  | 'Barkada Betrayal';

export type WizardStep =
  | 'concept'
  | 'bibles'
  | 'script'
  | 'segments'
  | 'audio_meta'
  | 'export';

export interface CharacterBible {
  id: string;
  name: string;
  age: number;
  role: 'Protagonist' | 'Antagonist' | 'Supporting' | 'Catalyst';
  signatureSilhouetteAndFace: string; // skin tone, hair, distinguishing marks
  wardrobeLock: string; // exact colors, fabric, accessories
  emotionalArc: string;
  speechMannerisms: string;
  veoVisualAnchor: string; // locked verbatim string injected into every prompt
}

export interface LocationBible {
  id: string;
  name: string;
  timeOfDayAndWeather: string;
  lightingAndColorPalette: string; // e.g., warm tungsten, humid afternoon haze
  keyPropsAndExtras: string;
  soundscapeBed: string;
  veoEnvironmentAnchor: string; // locked verbatim string injected into every prompt
}

export interface DialogueLine {
  id: string;
  speakerId: string;
  deliveryCue: string; // e.g., whispered, trembling voice, sarkastikong ngiti, pigil na iyak
  line: string;
  syllableEstimate: number;
  estimatedSeconds: number;
}

export interface AudioLayer {
  ambientBed: string;
  spotSfx: string;
  dialogueMixNotes: string;
  musicalCue: string; // e.g., silence drop before reveal -> sharp piano sting
}

export interface VeoSegment {
  id: string; // e.g., "SEG-01"
  order: number;
  arcBeat:
    | 'Cold Open / Visual Hook'
    | 'Setup & Status Quo Tension'
    | 'Rising Confrontation'
    | 'Midpoint Reveal / Turning Point'
    | 'Climax & Heartbreak'
    | 'Cliffhanger / Abangan';
  timecode: string; // e.g., "0:00–0:10"
  durationSeconds: 10 | 11 | 12;
  locationId: string;
  characterIds: string[];
  cameraFramingAndMovement: string;
  lightingAndAtmosphere: string;
  actionBeats: {
    start: string;
    mid: string;
    end: string;
  };
  dialogueLines: DialogueLine[];
  customVeoPromptOverride?: string;
  audio: AudioLayer;
}

export interface EpisodeMetadata {
  titleEnglish: string;
  titleTagalog: string;
  logline: string;
  synopsis: string;
  socialCaption: string; // Taglish hook-first caption for TikTok/Reels/YouTube
  hashtags: string[];
  thumbnailConcept: {
    framing: string;
    expression: string;
    overlayText: string; // 2-4 words
  };
  contentAdvisory: string;
}

export interface EpisodeConcept {
  workingTitle: string;
  selectedTropes: Trope[];
  languageDial: LanguageDial;
  regionalFlavor?: 'Bisaya' | 'Ilocano' | 'Bikolano' | 'None';
  settingTexture: string;
  coldOpenHook: string; // first 3 seconds
  abanganCliffhanger: string; // final 10-12 seconds
}

export interface TeleseryeProject {
  id: string;
  updatedAt: string;
  concept: EpisodeConcept;
  characters: CharacterBible[];
  locations: LocationBible[];
  segments: VeoSegment[];
  metadata: EpisodeMetadata;
}