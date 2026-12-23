import {
  CharacterBible,
  LocationBible,
  TeleseryeProject,
  VeoSegment,
} from '../types/teleserye';

export const SYSTEM_PROMPTS = {
  conceptAndHook: `You are a veteran Pinoy teleserye showrunner and head writer.
Generate a compelling 2-minute episode concept optimized for Filipino audiences and Veo 3 / 3.1 video generation.
Rules:
- Open with an unmistakable Cold Open visual hook in the first 3 seconds (a slap, revelation, torn letter, phone call from abroad, dropped plate).
- End with a classic "Abangan" cliffhanger sting in the final 10-12 seconds.
- Ground settings in authentic Filipino textures (sari-sari store, ancestral house terrace, wet market, BPO night-shift pantry, hospital waiting area, jeepney stop, condo balcony).
- Output STRICT JSON matching the EpisodeConcept schema.`,

  bibles: `You are a continuity supervisor for a Pinoy TV drama production using Veo 3 / 3.1.
Create locked Character Bibles and Location Bibles.
Rules:
- Every Character must have a concise, specific \`veoVisualAnchor\` string (age, Filipino features, skin tone, hair, exact wardrobe colors & fabrics, signature prop) that prevents identity drift across clips.
- Every Location must have a \`veoEnvironmentAnchor\` string (time of day, weather, lighting color temperature, key Filipino props, background texture).
- Keep anchors under 35 words each so they inject cleanly into every Veo prompt.
- Output STRICT JSON with keys: { characters: CharacterBible[], locations: LocationBible[] }.`,

  scriptAndDialogue: (dial: string, regionalFlavor?: string) => `You are an award-winning Filipino screenwriter.
Write authentic dialogue in ${dial}${regionalFlavor && regionalFlavor !== 'None' ? ` with light ${regionalFlavor} expressions` : ''}.
Rules:
- NO stiff literal translations. Use natural Filipino cadence, particles (ba, naman, pala, kasi, lang, eh, po/opo), interruptions, and emotionally loaded subtext.
- Provide specific delivery cues (e.g., "whispered", "trembling voice", "sarkastikong ngiti", "pigil na iyak").
- Estimate exact syllable count and speaking duration (average 3.8–4.5 syllables/sec for dramatic Pinoy delivery) so every segment's dialogue fits comfortably within 10–12 seconds with room for beats and reaction shots.
- Output STRICT JSON matching DialogueLine arrays mapped to segment IDs.`,

  segmentPlan: `You are a cinematographer and Veo 3 / Veo 3.1 prompt engineer.
Break a 2-minute (120s) Pinoy teleserye episode into 10 to 12 segments of 10-12 seconds each following this arc:
- Seg 1 (0:00-0:10): Cold Open / Visual Hook
- Seg 2-3 (0:10-0:34): Setup & Status Quo Tension
- Seg 4-6 (0:34-1:10): Rising Confrontation & Emotional Escalation
- Seg 7-8 (1:10-1:34): Midpoint Reveal / Turning Point
- Seg 9-10 (1:34-1:50): Climax & Heartbreak / Payoff
- Seg 11 (1:50-2:00): Cliffhanger / Abangan Freeze-Frame
For each segment include: camera framing/movement, lighting/atmosphere, start->mid->end action beats, spoken dialogue, and audio layers (ambient bed, spot SFX, dialogue mix, musical cue with silence-drop timing before reveals).
Output STRICT JSON matching VeoSegment[].`,

  metadata: `You are a digital marketing producer for Philippine TV & short-form drama (YouTube, TikTok, Reels).
Generate English + Tagalog titles, a crisp logline, 1-paragraph synopsis, hook-first Taglish caption, Pinoy drama + trope hashtags, thumbnail concept (framing, expression, 2-4 word overlay), and a content advisory.
Output STRICT JSON matching EpisodeMetadata.`,
};

/**
 * Deterministic prompt builder that auto-injects verbatim Character & Location
 * anchor strings into every Veo 3 / Veo 3.1 segment prompt.
 */
export function buildVeoPrompt(
  segment: VeoSegment,
  characters: CharacterBible[],
  locations: LocationBible[]
): string {
  if (segment.customVeoPromptOverride?.trim()) {
    return segment.customVeoPromptOverride.trim();
  }

  const location = locations.find((l) => l.id === segment.locationId);
  const cast = characters.filter((c) => segment.characterIds.includes(c.id));

  const castAnchors = cast
    .map((c) => `${c.name}: ${c.veoVisualAnchor}`)
    .join(' | ');

  const dialogueBlock = segment.dialogueLines
    .map((d) => {
      const speaker = characters.find((c) => c.id === d.speakerId)?.name ?? 'UNKNOWN';
      return `${speaker} (${d.deliveryCue}): "${d.line}"`;
    })
    .join(' ');

  return [
    `[VEO 3.1 | ${segment.id} | ${segment.durationSeconds}s | Cinematic Pinoy TV Drama]`,
    location ? `ENV: ${location.veoEnvironmentAnchor}.` : '',
    castAnchors ? `CAST: ${castAnchors}.` : '',
    `CAMERA: ${segment.cameraFramingAndMovement}.`,
    `LIGHTING: ${segment.lightingAndAtmosphere}.`,
    `ACTION: Start—${segment.actionBeats.start}. Mid—${segment.actionBeats.mid}. End—${segment.actionBeats.end}.`,
    dialogueBlock ? `DIALOGUE: ${dialogueBlock}` : 'DIALOGUE: None (visual beat).',
    `AUDIO: Ambient (${segment.audio.ambientBed}); SFX (${segment.audio.spotSfx}); Music (${segment.audio.musicalCue}).`,
    `STYLE: Photorealistic 24fps Filipino teleserye cinematography, shallow depth of field, natural skin texture, no text overlays, no watermarks.`,
  ]
    .filter(Boolean)
    .join(' ');
}

export function getContinuityChecks(project: TeleseryeProject) {
  const totalSeconds = project.segments.reduce((sum, s) => sum + s.durationSeconds, 0);
  const allHaveLocation = project.segments.every((s) =>
    project.locations.some((l) => l.id === s.locationId)
  );
  const allHaveCast = project.segments.every((s) => s.characterIds.length > 0);
  const dialogueFits = project.segments.every(
    (s) =>
      s.dialogueLines.reduce((sum, d) => sum + d.estimatedSeconds, 0) <=
      s.durationSeconds
  );
  const hasColdOpen = project.segments[0]?.arcBeat === 'Cold Open / Visual Hook';
  const hasAbangan =
    project.segments[project.segments.length - 1]?.arcBeat ===
    'Cliffhanger / Abangan';

  return {
    totalSeconds,
    items: [
      { label: 'Total runtime 110–125s', pass: totalSeconds >= 110 && totalSeconds <= 125 },
      { label: 'Cold Open in Seg 1 (0:00–0:10)', pass: hasColdOpen },
      { label: 'Abangan cliffhanger in final seg', pass: hasAbangan },
      { label: 'Every seg linked to locked Location', pass: allHaveLocation },
      { label: 'Every seg has locked Cast anchors', pass: allHaveCast },
      { label: 'Dialogue fits inside 10–12s windows', pass: dialogueFits },
    ],
  };
}