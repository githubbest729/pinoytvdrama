import React, { useEffect, useMemo, useState } from 'react';
import {
  ArcBeat,
  CharacterBible,
  LanguageDial,
  LocationBible,
  RegionalFlavor,
  TeleseryeProject,
  Trope,
  VeoSegment,
  WizardStep,
} from './types/teleserye';
import { buildVeoPrompt, estimateSyllables, getContinuityChecks } from './lib/prompts';
import {
  exportMarkdownScript,
  exportProjectJson,
  exportShotListCsv,
  exportVeoBatchTxt,
} from './lib/exporters';
import { SAMPLE_PROJECT } from './lib/sampleEpisode';

const STORAGE_KEY = 'teleserye_studio_ph_v2';

const ALL_TROPES: Trope[] = [
  'OFW Sacrifice',
  'Breadwinner Guilt',
  'Secret Heir / Ampon',
  'Barangay Gossip',
  'Rich vs. Poor Romance',
  'Utang na Loob',
  'Barkada Betrayal',
];

const ARC_BEATS: ArcBeat[] = [
  'Cold Open / Visual Hook',
  'Setup & Status Quo Tension',
  'Rising Confrontation',
  'Midpoint Reveal / Turning Point',
  'Climax & Heartbreak',
  'Cliffhanger / Abangan',
];

const STEPS: { id: WizardStep; label: string; short: string }[] = [
  { id: 'concept', label: '1. Concept & Hook', short: 'Concept' },
  { id: 'bibles', label: '2. Bibles', short: 'Bibles' },
  { id: 'script', label: '3. Script & Dialogue', short: 'Script' },
  { id: 'segments', label: '4. Veo Segments', short: 'Segments' },
  { id: 'audio_meta', label: '5. SFX & Metadata', short: 'Audio/Meta' },
  { id: 'export', label: '6. Export', short: 'Export' },
];

export default function App() {
  const [project, setProject] = useState<TeleseryeProject>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as TeleseryeProject) : SAMPLE_PROJECT;
    } catch {
      return SAMPLE_PROJECT;
    }
  });

  const [step, setStep] = useState<WizardStep>('concept');
  const [selectedSegId, setSelectedSegId] = useState<string>(project.segments[0]?.id ?? '');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ ...project, updatedAt: new Date().toISOString() })
      );
    } catch {
      // ignore storage quota issues
    }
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

  const copyText = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 1600);
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as TeleseryeProject;
        if (parsed.concept && Array.isArray(parsed.segments) && Array.isArray(parsed.characters)) {
          setProject(parsed);
          setSelectedSegId(parsed.segments[0]?.id ?? '');
        } else {
          alert('JSON file is missing required TeleseryeProject fields.');
        }
      } catch {
        alert('Could not parse JSON file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleResetSample = () => {
    if (window.confirm('Reset workspace to the default "Huling Padala" 2-minute sample?')) {
      setProject(SAMPLE_PROJECT);
      setSelectedSegId(SAMPLE_PROJECT.segments[0].id);
    }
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

  const updateDialogueLine = (segId: string, lineId: string, line: string, deliveryCue: string) => {
    const syllables = estimateSyllables(line);
    const estimatedSeconds = Number((syllables / 4.0).toFixed(1));
    setProject((p) => ({
      ...p,
      segments: p.segments.map((s) => {
        if (s.id !== segId) return s;
        return {
          ...s,
          dialogueLines: s.dialogueLines.map((d) =>
            d.id === lineId
              ? { ...d, line, deliveryCue, syllableEstimate: syllables, estimatedSeconds }
              : d
          ),
        };
      }),
    }));
  };

  const toggleCastInSegment = (segId: string, charId: string) => {
    setProject((p) => ({
      ...p,
      segments: p.segments.map((s) => {
        if (s.id !== segId) return s;
        const exists = s.characterIds.includes(charId);
        return {
          ...s,
          characterIds: exists
            ? s.characterIds.filter((id) => id !== charId)
            : [...s.characterIds, charId],
        };
      }),
    }));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-amber-400">
            Teleserye Studio PH
          </h1>
          <p className="text-xs text-slate-400">
            2-Minute Pinoy TV Drama Generator · Veo 3 / Veo 3.1 (10–12s Segments)
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="px-2.5 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300">
            Runtime: <strong className="text-amber-400">{continuity.totalSeconds}s</strong> / 120s
          </span>
          <span className="px-2.5 py-1 rounded-full bg-slate-800 border border-slate-700 text-emerald-400">
            Checks: {continuity.passedCount}/{continuity.totalCount}
          </span>
          <label className="cursor-pointer px-3 py-1.5 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 transition">
            Import JSON
            <input type="file" accept=".json" onChange={handleImportJson} className="hidden" />
          </label>
          <button
            onClick={handleResetSample}
            className="px-3 py-1.5 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 transition"
          >
            Reset Sample
          </button>
        </div>
      </header>

      {/* Wizard Navigation */}
      <nav className="border-b border-slate-800 bg-slate-900/40 px-4 sm:px-6 py-2 flex gap-2 overflow-x-auto">
        {STEPS.map((s) => (
          <button
            key={s.id}
            onClick={() => setStep(s.id)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition ${
              step === s.id
                ? 'bg-amber-500 text-slate-950 font-semibold'
                : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800'
            }`}
          >
            <span className="hidden sm:inline">{s.label}</span>
            <span className="sm:hidden">{s.short}</span>
          </button>
        ))}
      </nav>

      {/* Main Split Workspace */}
      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 p-4 sm:p-6 max-w-7xl w-full mx-auto">
        {/* Left Editor Panel */}
        <section className="lg:col-span-7 space-y-6">
          {/* STEP 1: CONCEPT & HOOK */}
          {step === 'concept' && (
            <div className="space-y-4 bg-slate-900 border border-slate-800 rounded-xl p-5">
              <h2 className="text-lg font-semibold text-amber-300">Concept & Hook</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Working Title</label>
                  <input
                    value={project.concept.workingTitle}
                    onChange={(e) =>
                      setProject((p) => ({
                        ...p,
                        concept: { ...p.concept, workingTitle: e.target.value },
                      }))
                    }
                    className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm focus:border-amber-400 outline-none"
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
                    className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm focus:border-amber-400 outline-none"
                  >
                    <option value="pure_tagalog">Pure Tagalog (Teleserye Classic)</option>
                    <option value="natural_taglish">Natural Taglish (Urban / BPO / Gen Z)</option>
                    <option value="regional_taglish">Regional-Flavor Taglish</option>
                  </select>
                </div>
              </div>

              {project.concept.languageDial === 'regional_taglish' && (
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Regional Flavor</label>
                  <select
                    value={project.concept.regionalFlavor}
                    onChange={(e) =>
                      setProject((p) => ({
                        ...p,
                        concept: {
                          ...p.concept,
                          regionalFlavor: e.target.value as RegionalFlavor,
                        },
                      }))
                    }
                    className="w-full sm:w-1/2 rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm"
                  >
                    <option value="None">None</option>
                    <option value="Bisaya">Bisaya</option>
                    <option value="Ilocano">Ilocano</option>
                    <option value="Bikolano">Bikolano</option>
                  </select>
                </div>
              )}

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
                <label className="block text-xs text-slate-400 mb-1">Setting Texture</label>
                <input
                  value={project.concept.settingTexture}
                  onChange={(e) =>
                    setProject((p) => ({
                      ...p,
                      concept: { ...p.concept, settingTexture: e.target.value },
                    }))
                  }
                  className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm focus:border-amber-400 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  Cold Open Hook (First 3 Seconds)
                </label>
                <textarea
                  rows={2}
                  value={project.concept.coldOpenHook}
                  onChange={(e) =>
                    setProject((p) => ({
                      ...p,
                      concept: { ...p.concept, coldOpenHook: e.target.value },
                    }))
                  }
                  className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm focus:border-amber-400 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  Cliffhanger / Abangan Sting (Final 10–12s)
                </label>
                <textarea
                  rows={2}
                  value={project.concept.abanganCliffhanger}
                  onChange={(e) =>
                    setProject((p) => ({
                      ...p,
                      concept: { ...p.concept, abanganCliffhanger: e.target.value },
                    }))
                  }
                  className="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm focus:border-amber-400 outline-none"
                />
              </div>
            </div>
          )}

          {/* STEP 2: BIBLES */}
          {step === 'bibles' && (
            <div className="space-y-6">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
                <h2 className="text-lg font-semibold text-amber-300">Locked Character Bibles</h2>
                {project.characters.map((c) => (
                  <div
                    key={c.id}
                    className="p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-3"
                  >
                    <div className="flex flex-wrap justify-between items-center gap-2">
                      <strong className="text-sm text-amber-200">
                        {c.name} ({c.age}) · {c.role}
                      </strong>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">
                          Silhouette & Face
                        </label>
                        <input
                          value={c.signatureSilhouetteAndFace}
                          onChange={(e) =>
                            updateCharacter(c.id, { signatureSilhouetteAndFace: e.target.value })
                          }
                          className="w-full rounded bg-slate-900 border border-slate-700 px-2.5 py-1.5 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">Wardrobe Lock</label>
                        <input
                          value={c.wardrobeLock}
                          onChange={(e) => updateCharacter(c.id, { wardrobeLock: e.target.value })}
                          className="w-full rounded bg-slate-900 border border-slate-700 px-2.5 py-1.5 text-xs"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs text-emerald-400 mb-1">
                        Veo Visual Anchor (injected verbatim into every segment prompt)
                      </label>
                      <textarea
                        rows={2}
                        value={c.veoVisualAnchor}
                        onChange={(e) => updateCharacter(c.id, { veoVisualAnchor: e.target.value })}
                        className="w-full rounded bg-slate-900 border border-emerald-800/70 px-2.5 py-1.5 text-xs font-mono text-emerald-200"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
                <h2 className="text-lg font-semibold text-amber-300">Locked Location Bibles</h2>
                {project.locations.map((l) => (
                  <div
                    key={l.id}
                    className="p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-3"
                  >
                    <strong className="text-sm text-amber-200">{l.name}</strong>
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">
                          Time of Day & Weather
                        </label>
                        <input
                          value={l.timeOfDayAndWeather}
                          onChange={(e) =>
                            updateLocation(l.id, { timeOfDayAndWeather: e.target.value })
                          }
                          className="w-full rounded bg-slate-900 border border-slate-700 px-2.5 py-1.5 text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-slate-400 mb-1">
                          Lighting & Palette
                        </label>
                        <input
                          value={l.lightingAndColorPalette}
                          onChange={(e) =>
                            updateLocation(l.id, { lightingAndColorPalette: e.target.value })
                          }
                          className="w-full rounded bg-slate-900 border border-slate-700 px-2.5 py-1.5 text-xs"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs text-emerald-400 mb-1">
                        Veo Environment Anchor (injected verbatim into every segment prompt)
                      </label>
                      <textarea
                        rows={2}
                        value={l.veoEnvironmentAnchor}
                        onChange={(e) =>
                          updateLocation(l.id, { veoEnvironmentAnchor: e.target.value })
                        }
                        className="w-full rounded bg-slate-900 border border-emerald-800/70 px-2.5 py-1.5 text-xs font-mono text-emerald-200"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: SCRIPT & DIALOGUE */}
          {step === 'script' && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
              <h2 className="text-lg font-semibold text-amber-300">
                Script & Dialogue (Tagalog / Taglish)
              </h2>
              <div className="space-y-3">
                {project.segments.map((seg) => (
                  <div
                    key={seg.id}
                    onClick={() => setSelectedSegId(seg.id)}
                    className={`p-4 rounded-lg border cursor-pointer transition space-y-2 ${
                      selectedSegId === seg.id
                        ? 'bg-slate-800/80 border-amber-400'
                        : 'bg-slate-950 border-slate-800 hover:border-slate-600'
                    }`}
                  >
                    <div className="flex justify-between text-xs text-slate-400">
                      <span className="font-semibold text-amber-300">
                        {seg.id} · {seg.arcBeat}
                      </span>
                      <span>
                        {seg.timecode} ({seg.durationSeconds}s)
                      </span>
                    </div>

                    {seg.dialogueLines.length === 0 ? (
                      <p className="text-xs italic text-slate-500">
                        Visual beat only (no spoken dialogue).
                      </p>
                    ) : (
                      seg.dialogueLines.map((dl) => {
                        const speaker =
                          project.characters.find((c) => c.id === dl.speakerId)?.name ?? 'UNKNOWN';
                        const fits = dl.estimatedSeconds <= seg.durationSeconds;
                        return (
                          <div
                            key={dl.id}
                            className="pt-2 border-t border-slate-800/80 space-y-2"
                          >
                            <div className="flex justify-between text-xs">
                              <span className="font-semibold text-slate-200">{speaker}</span>
                              <span className={fits ? 'text-emerald-400' : 'text-red-400'}>
                                {dl.syllableEstimate} syl · ~{dl.estimatedSeconds}s
                              </span>
                            </div>
                            <input
                              value={dl.deliveryCue}
                              onChange={(e) =>
                                updateDialogueLine(seg.id, dl.id, dl.line, e.target.value)
                              }
                              className="w-full rounded bg-slate-900 border border-slate-700 px-2.5 py-1 text-xs italic text-amber-300"
                              placeholder="Delivery cue"
                            />
                            <textarea
                              rows={2}
                              value={dl.line}
                              onChange={(e) =>
                                updateDialogueLine(seg.id, dl.id, e.target.value, dl.deliveryCue)
                              }
                              className="w-full rounded bg-slate-900 border border-slate-700 px-2.5 py-1.5 text-sm text-white"
                            />
                          </div>
                        );
                      })
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 4: VEO SEGMENTS */}
          {step === 'segments' && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
              <h2 className="text-lg font-semibold text-amber-300">
                2-Minute Veo 3 / 3.1 Segment Plan ({project.segments.length} Segments)
              </h2>
              <div className="space-y-3">
                {project.segments.map((seg) => (
                  <div
                    key={seg.id}
                    onClick={() => setSelectedSegId(seg.id)}
                    className={`p-4 rounded-lg border cursor-pointer transition space-y-3 ${
                      selectedSegId === seg.id
                        ? 'bg-slate-800/80 border-amber-400'
                        : 'bg-slate-950 border-slate-800 hover:border-slate-600'
                    }`}
                  >
                    <div className="flex flex-wrap justify-between items-center gap-2">
                      <span className="font-bold text-sm text-amber-300">
                        {seg.id} · {seg.timecode} ({seg.durationSeconds}s)
                      </span>
                      <select
                        value={seg.arcBeat}
                        onChange={(e) =>
                          updateSegment(seg.id, { arcBeat: e.target.value as ArcBeat })
                        }
                        className="rounded bg-slate-900 border border-slate-700 px-2 py-1 text-xs text-slate-200"
                      >
                        {ARC_BEATS.map((beat) => (
                          <option key={beat} value={beat}>
                            {beat}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {project.characters.map((c) => {
                        const included = seg.characterIds.includes(c.id);
                        return (
                          <button
                            key={c.id}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleCastInSegment(seg.id, c.id);
                            }}
                            className={`px-2 py-0.5 rounded text-[11px] border ${
                              included
                                ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300'
                                : 'bg-slate-900 border-slate-700 text-slate-500'
                            }`}
                          >
                            {c.name}
                          </button>
                        );
                      })}
                    </div>

                    <div className="grid sm:grid-cols-2 gap-2 text-xs">
                      <input
                        value={seg.cameraFramingAndMovement}
                        onChange={(e) =>
                          updateSegment(seg.id, { cameraFramingAndMovement: e.target.value })
                        }
                        className="rounded bg-slate-900 border border-slate-700 px-2.5 py-1.5"
                        placeholder="Camera framing & movement"
                      />
                      <input
                        value={seg.lightingAndAtmosphere}
                        onChange={(e) =>
                          updateSegment(seg.id, { lightingAndAtmosphere: e.target.value })
                        }
                        className="rounded bg-slate-900 border border-slate-700 px-2.5 py-1.5"
                        placeholder="Lighting & atmosphere"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 5: SFX, AUDIO & METADATA */}
          {step === 'audio_meta' && (
            <div className="space-y-6">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-3">
                <h2 className="text-lg font-semibold text-amber-300">
                  SFX, Music & Audio Layers
                </h2>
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
                          <td className="py-2 pr-3 font-mono text-amber-300 whitespace-nowrap">
                            {s.id}
                          </td>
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
                <h2 className="text-lg font-semibold text-amber-300">
                  Metadata & Publishing Package
                </h2>
                <p className="text-sm">
                  <strong>Titles:</strong> {project.metadata.titleTagalog} /{' '}
                  {project.metadata.titleEnglish}
                </p>
                <p className="text-sm text-slate-300">
                  <strong>Logline:</strong> {project.metadata.logline}
                </p>
                <p className="text-sm text-slate-300">
                  <strong>Synopsis:</strong> {project.metadata.synopsis}
                </p>
                <p className="text-sm text-slate-200">
                  <strong>Social Caption:</strong> {project.metadata.socialCaption}
                </p>
                <p className="text-xs text-amber-300">{project.metadata.hashtags.join(' ')}</p>
                <div className="p-3 rounded bg-slate-950 border border-slate-800 text-xs space-y-1">
                  <div>
                    <strong>Thumbnail Framing:</strong> {project.metadata.thumbnailConcept.framing}
                  </div>
                  <div>
                    <strong>Expression:</strong> {project.metadata.thumbnailConcept.expression}
                  </div>
                  <div>
                    <strong>Overlay Text:</strong>{' '}
                    <span className="text-amber-400 font-bold">
                      “{project.metadata.thumbnailConcept.overlayText}”
                    </span>
                  </div>
                </div>
                <p className="text-xs text-slate-400">
                  <strong>Content Advisory:</strong> {project.metadata.contentAdvisory}
                </p>
              </div>
            </div>
          )}

          {/* STEP 6: EXPORT */}
          {step === 'export' && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-4">
              <h2 className="text-lg font-semibold text-amber-300">
                Export Production Package
              </h2>
              <p className="text-xs text-slate-400">
                All exports auto-inject locked Character and Location Veo anchors verbatim into
                every segment prompt.
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                <button
                  onClick={() => exportProjectJson(project)}
                  className="p-4 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-left transition"
                >
                  <div className="font-semibold text-sm text-amber-300">JSON Project (.json)</div>
                  <div className="text-xs text-slate-400">
                    Full re-importable bibles, segments, audio & metadata
                  </div>
                </button>
                <button
                  onClick={() => exportMarkdownScript(project)}
                  className="p-4 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-left transition"
                >
                  <div className="font-semibold text-sm text-amber-300">
                    Markdown Script (.md)
                  </div>
                  <div className="text-xs text-slate-400">
                    Human-readable production & review sheet
                  </div>
                </button>
                <button
                  onClick={() => exportVeoBatchTxt(project)}
                  className="p-4 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-left transition"
                >
                  <div className="font-semibold text-sm text-emerald-400">
                    Veo Batch Prompt Pack (.txt)
                  </div>
                  <div className="text-xs text-slate-400">
                    One clean copy-ready prompt per segment
                  </div>
                </button>
                <button
                  onClick={() => exportShotListCsv(project)}
                  className="p-4 rounded-lg bg-slate-950 hover:bg-slate-800 border border-slate-700 text-left transition"
                >
                  <div className="font-semibold text-sm text-amber-300">CSV Shot List (.csv)</div>
                  <div className="text-xs text-slate-400">
                    Spreadsheet of timecode, camera, dialogue, SFX & prompts
                  </div>
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Right Side-by-Side Live Preview */}
        <aside className="lg:col-span-5 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 lg:sticky lg:top-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold text-amber-400">
                  Live Veo 3.1 Preview · {activeSegment?.id}
                </h3>
                <p className="text-[11px] text-slate-400">
                  {activeSegment?.timecode} · {activeSegment?.arcBeat}
                </p>
              </div>
              <button
                onClick={() => copyText(activeVeoPrompt, 'preview')}
                className="text-xs px-3 py-1.5 rounded bg-amber-500 text-slate-950 font-semibold hover:bg-amber-400 transition"
              >
                {copiedKey === 'preview' ? 'Copied!' : 'Copy Prompt'}
              </button>
            </div>

            <pre className="p-3 rounded-lg bg-slate-950 border border-slate-800 text-xs text-emerald-300 font-mono whitespace-pre-wrap leading-relaxed max-h-80 overflow-y-auto">
              {activeVeoPrompt}
            </pre>

            <div className="border-t border-slate-800 pt-4 space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Continuity Checklist ({continuity.passedCount}/{continuity.totalCount})
              </h4>
              <ul className="space-y-1.5 text-xs">
                {continuity.items.map((item) => (
                  <li key={item.label} className="flex items-start justify-between gap-2">
                    <span className="flex items-center gap-2">
                      <span className={item.pass ? 'text-emerald-400' : 'text-amber-400'}>
                        {item.pass ? '✓' : '!'}
                      </span>
                      <span className={item.pass ? 'text-slate-300' : 'text-amber-200'}>
                        {item.label}
                      </span>
                    </span>
                    <span className="text-[10px] text-slate-500 text-right">{item.detail}</span>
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