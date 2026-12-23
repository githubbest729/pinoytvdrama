import { TeleseryeProject, VeoSegment } from '../types/teleserye';

function buildPromptText(project: TeleseryeProject, seg: VeoSegment): string {
  const loc = project.locations.find((l) => l.id === seg.locationId);
  const cast = seg.characterIds
    .map((id) => project.characters.find((c) => c.id === id))
    .filter(Boolean);

  const envLine = loc ? `ENV: ${loc.veoEnvironmentAnchor}.` : '';
  const castLine = cast.length
    ? `CAST: ${cast.map((c) => `${c!.name} (${c!.veoVisualAnchor})`).join(' | ')}.`
    : '';
  const dialogue = seg.dialogueLines
    .map((d) => {
      const spk = project.characters.find((c) => c.id === d.speakerId)?.name ?? 'Speaker';
      return `${spk} (${d.deliveryCue}): "${d.line}"`;
    })
    .join(' ');

  return [
    `[VEO 3.1 | ${seg.id} | ${seg.durationSeconds}s | Cinematic Pinoy TV Drama]`,
    envLine,
    castLine,
    `CAMERA: ${seg.cameraFramingAndMovement}.`,
    `ACTION: Start—${seg.actionBeats.start} Mid—${seg.actionBeats.mid} End—${seg.actionBeats.end}`,
    dialogue ? `DIALOGUE: ${dialogue}` : 'DIALOGUE: (Silent / visual beat)',
    `AUDIO: Bed—${seg.audio.ambientBed} | SFX—${seg.audio.spotSfx} | Music—${seg.audio.musicalCue}`,
  ]
    .filter(Boolean)
    .join('\n');
}

export function exportVeoBatchTxt(project: TeleseryeProject) {
  const lines = [
    `=== TELESERYE STUDIO PH · VEO 3 / 3.1 PROMPT PACK ===`,
    `Title: ${project.metadata.titleTagalog} (${project.metadata.titleEnglish})`,
    `Logline: ${project.metadata.logline}`,
    ``,
    ...project.segments.map((seg) => {
      return `--- ${seg.id} (${seg.timecode} | ${seg.durationSeconds}s | ${seg.arcBeat}) ---\n${buildPromptText(project, seg)}\n`;
    }),
  ];
  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${project.id}-veo-prompts.txt`;
  a.click();
  URL.revokeObjectURL(url);
}
