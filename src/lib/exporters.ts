import { TeleseryeProject } from '../types/teleserye';
import { buildVeoPrompt } from './prompts';

export function formatProjectAsTxt(project: TeleseryeProject): string {
  const header = [
    '====================================================================',
    'TELESERYE STUDIO PH · VEO 3 / 3.1 BATCH PROMPT PACK',
    '====================================================================',
    `Project ID: ${project.id}`,
    `Title: ${project.metadata.titleTagalog} (${project.metadata.titleEnglish})`,
    `Theme: ${project.metadata.theme} | Holiday Hook: ${project.metadata.holidayHook}`,
    `Tropes: ${project.metadata.secondaryTropes.join(', ')}`,
    `Logline: ${project.metadata.logline}`,
    `Runtime: ${project.metadata.targetRuntimeSeconds}s (${project.segments.length} segments)`,
    '',
    '--- LOCKED CHARACTER BIBLES ---',
    ...project.characters.map(
      (c) => `[${c.role}] ${c.name} (${c.age}): ${c.veoVisualAnchor}`
    ),
    '',
    '--- LOCKED LOCATION BIBLES ---',
    ...project.locations.map((l) => `[${l.name}] ${l.veoEnvironmentAnchor}`),
    '',
    '--- 2-MINUTE VEO 3 / 3.1 SEGMENT PROMPTS ---',
  ];

  const body = project.segments.map((seg) => {
    return `\n### ${seg.id} | ${seg.timecode} (${seg.durationSeconds}s) | ${seg.arcBeat}\n${buildVeoPrompt(
      project,
      seg
    )}`;
  });

  return [...header, ...body].join('\n');
}

export function exportVeoBatchTxt(project: TeleseryeProject): void {
  const content = formatProjectAsTxt(project);
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${project.id}-veo-prompts.txt`;
  link.click();
  URL.revokeObjectURL(url);
}

export function exportProjectJson(project: TeleseryeProject): void {
  const blob = new Blob([JSON.stringify(project, null, 2)], {
    type: 'application/json;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${project.id}-project.json`;
  link.click();
  URL.revokeObjectURL(url);
}
