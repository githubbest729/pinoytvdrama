import { TeleseryeProject, VeoSegment } from '../types/teleserye';

export function buildVeoPrompt(project: TeleseryeProject, seg: VeoSegment): string {
  const loc = project.locations.find((l) => l.id === seg.locationId);
  const cast = seg.characterIds
    .map((id) => project.characters.find((c) => c.id === id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const envLine = loc ? `ENV: ${loc.veoEnvironmentAnchor}.` : '';
  const castLine = cast.length
    ? `CAST: ${cast.map((c) => `${c.name} (${c.veoVisualAnchor})`).join(' | ')}.`
    : '';
  const dialogue = seg.dialogueLines
    .map((d) => {
      const spk = project.characters.find((c) => c.id === d.speakerId)?.name ?? 'Speaker';
      return `${spk} (${d.deliveryCue}): "${d.line}"`;
    })
    .join(' ');

  return [
    `[VEO 3.1 | ${seg.id} | ${seg.durationSeconds}s | ${seg.timecode} | Cinematic Pinoy TV Drama]`,
    envLine,
    castLine,
    `CAMERA: ${seg.cameraFramingAndMovement}.`,
    `ACTION: Start—${seg.actionBeats.start} Mid—${seg.actionBeats.mid} End—${seg.actionBeats.end}`,
    dialogue ? `DIALOGUE: ${dialogue}` : 'DIALOGUE: (Silent / visual beat)',
    `AUDIO: Bed—${seg.audio.ambientBed} | SFX—${seg.audio.spotSfx} | Music—${seg.audio.musicalCue}`,
    `CONTINUITY: Keep locked wardrobe, lighting palette, and Filipino drama cinematography identical to previous beat.`,
  ]
    .filter(Boolean)
    .join('\n');
}
