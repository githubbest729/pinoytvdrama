import React, { useEffect, useMemo, useState } from 'react';
import {
  TeleseryeProject,
  WizardStep,
  Trope,
  LanguageDial,
  CharacterBible,
  LocationBible,
  VeoSegment,
} from './types/teleserye';
import { buildVeoPrompt, getContinuityChecks } from './lib/prompts';

const STORAGE_KEY = 'teleserye_studio_ph_v1';

const ALL_TROPES: Trope[] = [
  'OFW Sacrifice',
  'Breadwinner Guilt',
  'Secret Heir / Ampon',
  'Barangay Gossip',
  'Rich vs. Poor Romance',
  'Utang na Loob',
  'Barkada Betrayal',
];

const STEPS: { id: WizardStep; label: string; short: string }[] = [
  { id: 'concept', label: '1. Concept & Hook', short: 'Concept' },
  { id: 'bibles', label: '2. Bibles', short: 'Bibles' },
  { id: 'script', label: '3. Script & Dialogue', short: 'Script' },
  { id: 'segments', label: '4. Veo Segments', short: 'Segments' },
  { id: 'audio_meta', label: '5. SFX & Metadata', short: 'Audio/Meta' },
  { id: 'export', label: '6. Export', short: 'Export' },
];

const INITIAL_PROJECT: TeleseryeProject = {
  id: 'ep-001',
  updatedAt: new Date().toISOString(),
  concept: {
    workingTitle: 'Huling Padala',
    selectedTropes: ['OFW Sacrifice', 'Breadwinner Guilt'],
    languageDial: 'natural_taglish',
    regionalFlavor: 'None',
    settingTexture: 'Ancestral house terrace overlooking a rainy Pasig street at dusk',
    coldOpenHook: 'A crumpled remittance receipt drops into a puddle beside a newly bought luxury car key.',
    abanganCliffhanger: 'Marites discovers her brother secretly sold the family house — and the buyer is her estranged ex.',
  },
  characters: [
    {
      id: 'char-marites',
      name: 'Marites',
      age: 34,
      role: 'Protagonist',
      signatureSilhouetteAndFace: 'Morena skin, tired eyes with faint dark circles, sleek low ponytail, silver cross necklace',
      wardrobeLock: 'Faded navy denim jacket over crisp white cotton shirt, dark jeans, carrying a worn brown leather tote',
      emotionalArc: 'Exhausted breadwinner -> betrayed realization -> quiet steel resolve',
      speechMannerisms: 'Gentle at first, uses "naman" and "lang", drops to a razor-sharp whisper when hurt',
      veoVisualAnchor: '34yo Filipina woman, morena skin, low ponytail, faded navy denim jacket over white shirt, silver cross necklace, brown leather tote',
    },
    {
      id: 'char-paolo',
      name: 'Paolo',
      age: 29,
      role: 'Antagonist',
      signatureSilhouetteAndFace: 'Fair-to-medium Filipino skin, styled fade haircut, sharp jawline, silver wristwatch',
      wardrobeLock: 'Crisp burgundy polo shirt tucked into beige chinos, shiny leather loafers',
      emotionalArc: 'Defensive arrogance -> cornered panic -> cold justification',
      speechMannerisms: 'Deflects with Taglish excuses, says "Ate, listen" and avoids eye contact',
      veoVisualAnchor: '29yo Filipino man, fade haircut, burgundy polo shirt, beige chinos, silver wristwatch, defensive posture',
    },
  ],
  locations: [
    {
      id: 'loc-terrace',
      name: 'Ancestral House Terrace',
      timeOfDayAndWeather: 'Dusk, steady tropical monsoon rain',
      lightingAndColorPalette: 'Warm tungsten porch bulb vs. cool blue rainy evening shadows',
      keyPropsAndExtras: 'Rattan chairs, rusty corrugated yero awning, potted calamansi, distant tricycle headlights',
      soundscapeBed: 'Heavy rain drumming on yero roof, distant tricycle engine, electric fan hum inside',
      veoEnvironmentAnchor: 'Old Filipino ancestral house terrace at rainy dusk, warm tungsten porch bulb against blue twilight, rattan chairs, wet tiles, yero roof awning',
    },
  ],
  segments: [
    {
      id: 'SEG-01',
      order: 1,
      arcBeat: 'Cold Open / Visual Hook',
      timecode: '0:00–0:10',
      durationSeconds: 10,
      locationId: 'loc-terrace',
      characterIds: ['char-marites', 'char-paolo'],
      cameraFramingAndMovement: 'Extreme close-up of wet remittance receipt hitting concrete, rapid tilt up to handheld two-shot',
      lightingAndAtmosphere: 'High-contrast tungsten rim light piercing heavy blue rain',
      actionBeats: {
        start: 'A damp remittance receipt falls into a rainwater puddle.',
        mid: 'A shiny silver car key lands right beside it.',
        end: 'Marites stares at Paolo in disbelief; rain runs off the yero awning.',
      },
      dialogueLines: [
        {
          id: 'dl-1',
          speakerId: 'char-marites',
          deliveryCue: 'pigil na iyak, trembling whisper',
          line: 'Pitong taon akong nagpadala, Paolo... ito lang pala?',
          syllableEstimate: 17,
          estimatedSeconds: 4.5,
        },
      ],
      audio: {
        ambientBed: 'Heavy rain on yero roof, distant tricycle',
        spotSfx: 'Paper slap on wet tile, metallic key clink',
        dialogueMixNotes: 'Intimate close-mic whisper cutting through rain bed',
        musicalCue: 'Sudden silence drop on key landing -> sharp low cello sting',
      },
    },
    {
      id: 'SEG-02',
      order: 2,
      arcBeat: 'Setup & Status Quo Tension',
      timecode: '0:10–0:22',
      durationSeconds: 12,
      locationId: 'loc-terrace',
      characterIds: ['char-paolo', 'char-marites'],
      cameraFramingAndMovement: 'Over-the-shoulder from Marites onto Paolo, slow tense push-in',
      lightingAndAtmosphere: 'Humid tungsten glare, rain mist drifting across lens',
      actionBeats: {
        start: 'Paolo glances toward the gate, jaw tightening.',
        mid: 'He steps backward under the porch bulb, hiding his keys.',
        end: 'He exhales sharply, trying to sound reasonable.',
      },
      dialogueLines: [
        {
          id: 'dl-2',
          speakerId: 'char-paolo',
          deliveryCue: 'defensive, quick Taglish',
          line: 'Ate, listen naman. Investment lang ‘to para sa atin eh!',
          syllableEstimate: 18,
          estimatedSeconds: 4.5,
        },
      ],
      audio: {
        ambientBed: 'Steady monsoon rain, muted TV inside house',
        spotSfx: 'Gate latch creak, hurried shoe scuff on wet tile',
        dialogueMixNotes: 'Clear mid-range projection over ambient rain',
        musicalCue: 'Subtle tense piano pulse enters underneath',
      },
    },
    {
      id: 'SEG-11',
      order: 11,
      arcBeat: 'Cliffhanger / Abangan',
      timecode: '1:50–2:00',
      durationSeconds: 10,
      locationId: 'loc-terrace',
      characterIds: ['char-marites', 'char-paolo'],
      cameraFramingAndMovement: 'Dramatic whip-pan to Marites’ eyes, slow zoom freeze-frame on reaction',
      lightingAndAtmosphere: 'Harsh porch backlight, rain streaks glowing amber',
      actionBeats: {
        start: 'Marites flips open the deed of sale hidden in Paolo’s bag.',
        mid: 'Her finger freezes on the buyer’s signature.',
        end: 'Tears spill as she looks straight past Paolo into the dark street.',
      },
      dialogueLines: [
        {
          id: 'dl-11',
          speakerId: 'char-marites',
          deliveryCue: 'hollow whisper, shocked disbelief',
          line: 'Bakit pangalan niya ang nakapirma dito?!',
          syllableEstimate: 14,
          estimatedSeconds: 3.5,
        },
      ],
      audio: {
        ambientBed: 'Rain fades slightly into dramatic low rumble',
        spotSfx: 'Paper tearing snap, distant thunder roll',
        dialogueMixNotes: 'Echo tail on final syllable',
        musicalCue: 'Total silence drop -> classic Abangan orchestral brass sting & freeze',
      },
    },
  ],
  metadata: {
    titleEnglish: 'The Last Remittance',
    titleTagalog: 'Huling Padala',
    logline: 'After seven years working abroad, an OFW returns home to discover her brother sold their ancestral house—to the man who broke her heart.',
    synopsis: 'Marites comes home early expecting a warm family reunion, only to uncover a brand-new car key and a secret deed of sale on their ancestral terrace. Confronted by her breadwinner sacrifices, her brother Paolo scrambles to defend his betrayal until Marites sees the buyer’s signature.',
    socialCaption: '7 years kang nagpakahirap abroad, tapos ito ang sasalubong sa’yo pag-uwi? 😱 Abangan ang part 2! #PinoyDrama #OFW',
    hashtags: ['#TeleseryePH', '#PinoyDrama', '#OFWStory', '#Breadwinner', '#TaglishDrama', '#Abangan'],
    thumbnailConcept: {
      framing: 'Split tight close-up: Marites holding wet deed of sale vs. Paolo smirking nervously',
      expression: 'Raw betrayal and glistening tears vs. guilty defiance',
      overlayText: 'BINENTA ANG BAHAY?!',
    },
    contentAdvisory: 'PG-13 — Intense family confrontation and emotional distress.',
  },
};

function downloadFile(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export default function App() {
  const [project, setProject] = useState<TeleseryeProject>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as TeleseryeProject) : INITIAL_PROJECT;
    } catch {
      return INITIAL_PROJECT;
    }
  });
  const [step, setStep] = useState<WizardStep>('concept');
  const [selectedSegId, setSelectedSegId] = useState<string>(project.segments[0]?.id ?? '');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...project, updatedAt: new Date().toISOString() }));
  }, [project]);

  const activeSegment = useMemo(
    () => project.segments.find((s) => s.id === selectedSegId) ?? project.segments[0],
    [project.segments, selectedSegId]
  );

  const continuity = useMemo(() => getContinuityChecks(project), [project]);

  const activeVeoPrompt = useMemo(() => {
    if (!activeSegment) return '';
    return buildVeoPrompt(activeSegment, project.characters, project.locations);
  }, [activeSegment, project.characters, project.locations]);

  const copyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as TeleseryeProject;
        if (parsed.concept && Array.isArray(parsed.segments)) {
          setProject(parsed);
          setSelectedSegId(parsed.segments[0]?.id ?? '');
        }
      } catch {
        alert('Invalid Teleserye Studio JSON file.');
      }
    };
    reader.readAsText(file);
  };

  const exportMarkdown = () => {
    const lines = [
      `# ${project.metadata.titleTagalog} (${project.metadata.titleEnglish})`,
      `**Logline:** ${project.metadata.logline}`,
      `**Language Dial:** ${project.concept.languageDial} | **Runtime:** ${continuity.totalSeconds}s`,
      '',
      '## Character Bibles',
      ...project.characters.map(
        (c) => `- **${c.name} (${c.age}, ${c.role}):** ${c.veoVisualAnchor}`
      ),
      '',
      '## Location Bibles',
      ...project.locations.map((l) => `- **${l.name}:** ${l.veoEnvironmentAnchor}`),
      '',
      '## Veo 3 / 3.1 Segment Breakdown',
      ...project.segments.map((s) => {
        const prompt = buildVeoPrompt(s, project.characters, project.locations);
        return [
          `### ${s.id} (${s.timecode} · ${s.durationSeconds}s) — ${s.arcBeat}`,
          `- **Camera:** ${s.cameraFramingAndMovement}`,
          `- **Audio:** Ambient: ${s.audio.ambientBed} | SFX: ${s.audio.spotSfx} | Music: ${s.audio.musicalCue}`,
          `- **Veo Prompt:** \`${prompt}\``,
          '',
        ].join('\n');
      }),
    ];
    downloadFile(`${project.concept.workingTitle.replace(/\s+/g, '_')}_Script.md`, lines.join('\n'), 'text/markdown');
  };

  const exportVeoBatch = () => {
    const content = project.segments
      .map((s) => `${s.id} (${s.timecode} | ${s.durationSeconds}s)\n${buildVeoPrompt(s, project.characters, project.locations)}`)
      .join('\n\n---\n\n');
    downloadFile(`${project.concept.workingTitle.replace(/\s+/g, '_')}_Veo_Batch.txt`, content, 'text/plain');
  };

  const exportCsv = () => {
    const esc = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
    const header = ['Segment ID', 'Timecode', 'Duration (s)', 'Location', 'Characters', 'Camera', 'Dialogue', 'SFX', 'Veo Prompt'].join(',');
    const rows = project.segments.map((s) => {
      const loc = project.locations.find((l) => l.id === s.locationId)?.name ?? '';
      const chars = s.characterIds
        .map((id) => project.characters.find((c) => c.id === id)?.name ?? '')
        .join('; ');
      const dialogue = s.dialogueLines.map((d) => d.line).join(' / ');
      const prompt = buildVeoPrompt(s, project.characters, project.locations);
      return [s.id, s.timecode, s.durationSeconds, loc, chars, s.cameraFramingAndMovement, dialogue, s.audio.spotSfx, prompt].map(esc).join(',');
    });
    downloadFile(`${project.concept.workingTitle.replace(/\s+/g, '_')}_ShotList.csv`, [header, ...rows].join('\n'), 'text/csv');
  };

  const updateCharacter = (id: string, patch: Partial<CharacterBible>) => {
    setProject((p) => ({
      ...p,
      characters: p.characters.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    }));
  };

  const updateLocation = (id: string, patch: Partial<LocationBible>) => {
    setProject((p) => ({
      ...p,
      locations: p.locations.map((l) => (l.id === id ? { ...l, ...patch } : l)),
    }));
  };

  const updateSegment = (id: string, patch: Partial<VeoSegment>) => {
    setProject((p) => ({
      ...p,
      segments: p.segments.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-amber-400">
            Teleserye Studio PH
          </h1>
          <p className="text-xs text-slate-400">
            2-Minute Pinoy TV Drama Generator · Veo 3 / 3.1 (10–12s Segments)
          </p>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <span className="px-2.5 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300">
            Est. Runtime: <strong className="text-amber-400">{continuity.totalSeconds}s</strong> / 120s
          </span>
          <label className="cursor-pointer px-3 py-1.5 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 transition">
            Import JSON
            <input type="file" accept=".json" onChange={handleImportJson} className="hidden" />
          </label>
        </div>
      </header>

      {/* Wizard Nav */}
      <nav className="border-b border-slate-800 bg-slate-900/40 px-6 py-2 flex gap-2 overflow-x-auto">
        {STEPS.map((s) => (
          <button
            key={s.id}
            onClick={() => setStep(s.id)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition ${
              step === s.id
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
            }`}
          >
            <span className="hidden sm:inline">{s.label}</span>
            <span className="sm:hidden">{s.short}</span>
          </button>
        ))}
      </nav>

      {/* Main Split Workspace */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 max-w-7xl w-full mx-auto">
        {/* Left Editor Panel */}
        <section className="lg:col-span-7 space-y-6">
          {step === 'concept' && (
            <div className="space-y-4 bg-slate-900 border border-slate-800 rounded-xl p-5">
              <h2 className="text-lg font-semibold text-amber-300">Concept & Hook</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Working Title</label>
                  <input
                    value={project.concept.workingTitle}
                    onChange={(e) =>
                      setProject((p) => ({ ...p, concept: { ...p.concept, workingTitle: e.target.value } }))
                    }
                    className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Language Dial</label>
                  <select
                    value={project.concept.languageDial}
                    onChange={(e) =>
                      setProject((p) => ({
                        ...p,
                        concept: { ...p.concept, languageDial: e.target.value as LanguageDial },
                      }))
                    }
                    className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm"
                  >
                    <option value="pure_tagalog">Pure Tagalog (Teleserye Classic)</option>
                    <option value="natural_taglish">Natural Taglish (Urban / BPO / Gen Z)</option>
                    <option value="regional_taglish">Regional-Flavor Taglish (Bisaya/Ilocano)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-2">Pinoy Drama Tropes</label>
                <div className="flex flex-wrap gap-2">
                  {ALL_TROPES.map((trope) => {
                    const active = project.concept.selectedTropes.includes(trope);
                    return (
                      <button
                        key={trope}
                        onClick={() =>
                          setProject((p) => ({
                            ...p,
                            concept: {
                              ...p.concept,
                              selectedTropes: active
                                ? p.concept.selectedTropes.filter((t) => t !== trope)
                                : [...p.concept.selectedTropes, trope],
                            },
                          }))
                        }
                        className={`px-3 py-1 rounded-full text-xs border transition ${
                          active
                            ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                            : 'bg-slate-950 border-slate-700 text-slate-400 hover:border-slate-500'
                        }`}
                      >
                        {trope}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">Cold Open Hook (First 3 Seconds)</label>
                <textarea
                  rows={2}
                  value={project.concept.coldOpenHook}
                  onChange={(e) =>
                    setProject((p) => ({ ...p, concept: { ...p.concept, coldOpenHook: e.target.value } }))
                  }
                  className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">Cliffhanger / Abangan Sting (Final 10–12s)</label>
                <textarea
                  rows={2}
                  value={project.concept.abanganCliffhanger}
                  onChange={(e) =>
                    setProject((p) => ({ ...p, concept: { ...p.concept, abanganCliffhanger: e.target.value } }))
                  }
                  className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm"
                />
              </div>
            </div>
          )}

          {step === 'bibles' && (
            <div className="space-y-6">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
                <h2 className="text-lg font-semibold text-amber-300">Locked Character Bibles</h2>
                {project.characters.map((c) => (
                  <div key={c.id} className="p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-3">
                    <div className="flex justify-between items-center">
                      <strong className="text-sm text-amber-200">
                        {c.name} ({c.age}) · {c.role}
                      </strong>
                    </div>
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Wardrobe Lock</label>
                      <input
                        value={c.wardrobeLock}
                        onChange={(e) => updateCharacter(c.id, { wardrobeLock: e.target.value })}
                        className="w-full rounded bg-slate-900 border border-slate-700 px-2.5 py-1.5 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-emerald-400 mb-1">
                        Veo Visual Anchor (auto-injected verbatim)
                      </label>
                      <textarea
                        rows={2}
                        value={c.veoVisualAnchor}
                        onChange={(e) => updateCharacter(c.id, { veoVisualAnchor: e.target.value })}
                        className="w-full rounded bg-slate-900 border border-emerald-800/70 px-2.5 py-1.5 text-xs font-mono"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
                <h2 className="text-lg font-semibold text-amber-300">Locked Location Bibles</h2>
                {project.locations.map((l) => (
                  <div key={l.id} className="p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-3">
                    <strong className="text-sm text-amber-200">{l.name}</strong>
                    <div>
                      <label className="block text-xs text-emerald-400 mb-1">
                        Veo Environment Anchor (auto-injected verbatim)
                      </label>
                      <textarea
                        rows={2}
                        value={l.veoEnvironmentAnchor}
                        onChange={(e) => updateLocation(l.id, { veoEnvironmentAnchor: e.target.value })}
                        className="w-full rounded bg-slate-900 border border-emerald-800/70 px-2.5 py-1.5 text-xs font-mono"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 'script' && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
              <h2 className="text-lg font-semibold text-amber-300">Script & Dialogue (Tagalog / Taglish)</h2>
              {project.segments.map((seg) => (
                <div key={seg.id} className="p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-2">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span className="font-semibold text-amber-300">{seg.id} · {seg.arcBeat}</span>
                    <span>{seg.timecode} ({seg.durationSeconds}s)</span>
                  </div>
                  {seg.dialogueLines.map((dl) => {
                    const speaker = project.characters.find((c) => c.id === dl.speakerId)?.name ?? 'UNKNOWN';
                    return (
                      <div key={dl.id} className="pt-2 border-t border-slate-800/60 space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="font-medium text-slate-200">{speaker}</span>
                          <span className="text-slate-400">
                            {dl.syllableEstimate} syl · ~{dl.estimatedSeconds}s
                          </span>
                        </div>
                        <p className="text-xs italic text-amber-400/90">({dl.deliveryCue})</p>
                        <p className="text-sm text-white">“{dl.line}”</p>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          )}

          {step === 'segments' && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
              <h2 className="text-lg font-semibold text-amber-300">2-Min Veo 3 / 3.1 Segment Plan</h2>
              <div className="space-y-3">
                {project.segments.map((seg) => (
                  <div
                    key={seg.id}
                    onClick={() => setSelectedSegId(seg.id)}
                    className={`p-4 rounded-lg border cursor-pointer transition space-y-2 ${
                      selectedSegId === seg.id
                        ? 'bg-slate-800/90 border-amber-400'
                        : 'bg-slate-950 border-slate-800 hover:border-slate-600'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-sm text-amber-300">
                        {seg.id} · {seg.timecode} ({seg.durationSeconds}s)
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded bg-slate-900 text-slate-300">
                        {seg.arcBeat}
                      </span>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-2 text-xs">
                      <input
                        value={seg.cameraFramingAndMovement}
                        onChange={(e) => updateSegment(seg.id, { cameraFramingAndMovement: e.target.value })}
                        className="rounded bg-slate-900 border border-slate-700 px-2 py-1"
                        placeholder="Camera framing"
                      />
                      <input
                        value={seg.lightingAndAtmosphere}
                        onChange={(e) => updateSegment(seg.id, { lightingAndAtmosphere: e.target.value })}
                        className="rounded bg-slate-900 border border-slate-700 px-2 py-1"
                        placeholder="Lighting & atmosphere"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 'audio_meta' && (
            <div className="space-y-6">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
                <h2 className="text-lg font-semibold text-amber-300">SFX, Music & Audio Layers</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-700 text-slate-400">
                        <th className="py-2 pr-3">Seg</th>
                        <th className="py-2 pr-3">Ambient Bed</th>
                        <th className="py-2 pr-3">Spot SFX</th>
                        <th className="py-2">Musical Cue</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {project.segments.map((s) => (
                        <tr key={s.id}>
                          <td className="py-2 pr-3 font-mono text-amber-300">{s.id}</td>
                          <td className="py-2 pr-3 text-slate-300">{s.audio.ambientBed}</td>
                          <td className="py-2 pr-3 text-slate-300">{s.audio.spotSfx}</td>
                          <td className="py-2 text-emerald-300">{s.audio.musicalCue}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
                <h2 className="text-lg font-semibold text-amber-300">Publishing Metadata</h2>
                <p className="text-sm"><strong>Titles:</strong> {project.metadata.titleTagalog} / {project.metadata.titleEnglish}</p>
                <p className="text-sm text-slate-300"><strong>Logline:</strong> {project.metadata.logline}</p>
                <p className="text-sm text-slate-300"><strong>Caption:</strong> {project.metadata.socialCaption}</p>
                <p className="text-xs text-amber-300">{project.metadata.hashtags.join(' ')}</p>
                <div className="p-3 rounded bg-slate-950 border border-slate-800 text-xs">
                  <strong>Thumbnail Concept:</strong> {project.metadata.thumbnailConcept.framing} — Overlay:{' '}
                  <span className="text-amber-400 font-bold">“{project.metadata.thumbnailConcept.overlayText}”</span>
                </div>
              </div>
            </div>
          )}

          {step === 'export' && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
              <h2 className="text-lg font-semibold text-amber-300">Export Production Package</h2>
              <p className="text-xs text-slate-400">
                All exports auto-inject locked Character and Location Veo anchors verbatim.
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                <button
                  onClick={() =>
                    downloadFile(
                      `${project.concept.workingTitle.replace(/\s+/g, '_')}_Project.json`,
                      JSON.stringify(project, null, 2),
                      'application/json'
                    )
                  }
                  className="p-4 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-left transition"
                >
                  <div className="font-semibold text-sm text-amber-300">JSON Project</div>
                  <div className="text-xs text-slate-400">Full re-importable bibles, segments & metadata</div>
                </button>
                <button
                  onClick={exportMarkdown}
                  className="p-4 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-left transition"
                >
                  <div className="font-semibold text-sm text-amber-300">Markdown Script (.md)</div>
                  <div className="text-xs text-slate-400">Human-readable shoot & review sheet</div>
                </button>
                <button
                  onClick={exportVeoBatch}
                  className="p-4 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-left transition"
                >
                  <div className="font-semibold text-sm text-emerald-400">Veo Batch Prompt Pack (.txt)</div>
                  <div className="text-xs text-slate-400">Clean one-prompt-per-segment file</div>
                </button>
                <button
                  onClick={exportCsv}
                  className="p-4 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-left transition"
                >
                  <div className="font-semibold text-sm text-amber-300">CSV Shot List (.csv)</div>
                  <div className="text-xs text-slate-400">Timecode, camera, dialogue, SFX & prompts</div>
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Right Side-by-Side Live Preview */}
        <aside className="lg:col-span-5 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 sticky top-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-amber-400">
                Live Veo 3.1 Preview · {activeSegment?.id}
              </h3>
              <button
                onClick={() => copyText(activeVeoPrompt, 'preview')}
                className="text-xs px-2.5 py-1 rounded bg-amber-500 text-slate-950 font-medium hover:bg-amber-400 transition"
              >
                {copiedId === 'preview' ? 'Copied!' : 'Copy Prompt'}
              </button>
            </div>

            <pre className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-emerald-300 font-mono whitespace-pre-wrap leading-relaxed max-h-72 overflow-y-auto">
              {activeVeoPrompt}
            </pre>

            <div className="border-t border-slate-800 pt-4 space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Continuity Checklist
              </h4>
              <ul className="space-y-1.5 text-xs">
                {continuity.items.map((item) => (
                  <li key={item.label} className="flex items-center gap-2">
                    <span className={item.pass ? 'text-emerald-400' : 'text-amber-400'}>
                      {item.pass ? '✓' : '!'}
                    </span>
                    <span className={item.pass ? 'text-slate-300' : 'text-amber-200'}>
                      {item.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}