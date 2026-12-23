import { CharacterBible, LocationBible, VeoSegment } from '@/types/drama';

export const VEO_CHARACTER_BIBLES: CharacterBible[] = [
  {
    id: 'vb-char-clara',
    name: 'Clara',
    age: 31,
    role: 'OFW Nurse returning for Noche Buena',
    wardrobeLock: 'Warm cream knit cardigan over dark emerald blouse, small gold hoop earrings, woven bayong gift bag',
    veoVisualAnchor:
      '31yo Filipina woman, morena skin, soft tired smile, cream knit cardigan over emerald blouse, gold hoop earrings, carrying a ribboned Christmas gift box',
  },
  {
    id: 'vb-char-miguel',
    name: 'Miguel',
    age: 33,
    role: 'Estranged fiancé / secret buyer',
    wardrobeLock: 'Crisp charcoal barong-inspired button-down, folded sleeves, leather watch',
    veoVisualAnchor:
      '33yo Filipino man, neat short hair, sharp eyes, charcoal linen button-down shirt, leather wristwatch, composed yet conflicted posture',
  },
  {
    id: 'vb-char-lola',
    name: 'Lola Tess',
    age: 70,
    role: 'Family matriarch keeping the secret',
    wardrobeLock: 'Burgundy lace shawl over beige linen blouse, pearl stud earrings',
    veoVisualAnchor:
      '70yo Filipina grandmother, silver-streaked hair in low bun, burgundy lace shawl over beige blouse, pearl earrings, warm tear-filled eyes',
  },
];

export const VEO_LOCATION_BIBLES: LocationBible[] = [
  {
    id: 'vb-loc-noche-buena',
    name: 'Ancestral Dining Room — Noche Buena Eve',
    timeAndWeather: 'December 24, 11:50 PM, cool breezy Manila night',
    lightingPalette: 'Warm golden capiz lantern glow and flickering red parol bokeh',
    veoEnvironmentAnchor:
      'Traditional Filipino ancestral dining room on Christmas Eve, long wooden table with hamon, queso de bola and bibingka, warm capiz shell lights, glowing parol lantern bokeh in background window',
  },
  {
    id: 'vb-loc-terrace',
    name: 'Rainy Ancestral Terrace',
    timeAndWeather: 'Dusk, monsoon drizzle',
    lightingPalette: 'Warm tungsten porch bulb against cool blue twilight',
    veoEnvironmentAnchor:
      'Filipino ancestral house terrace at rainy dusk, warm tungsten porch bulb, rattan chairs, wet concrete tiles, corrugated yero awning',
  },
];

export const VEO_LIBRARY_SEGMENTS: VeoSegment[] = [
  {
    id: 'NB-SEG-01',
    arcTitle: 'Noche Buena Secret (Dec 24 Special)',
    timecode: '0:00–0:10',
    durationSec: 10,
    beatLabel: 'Cold Open / Visual Hook',
    isNocheBuena: true,
    cameraMovement: 'Extreme close-up of a ribboned envelope sliding past a queso de bola, quick tilt up to shocked eyes',
    dialogueSpeaker: 'Clara',
    dialogueCue: 'breathless whisper, trembling smile fading',
    dialogueLine: 'Hindi ‘to regalo, Ma... kaninong pangalan ang nakasulat sa titulo?',
    audioTags: {
      ambient: 'Distant neighborhood caroling, faint midnight firecracker pop',
      sfx: 'Envelope sliding on wooden table, ceramic plate clink',
      musicCue: 'Silence drop right before "titulo" -> sharp hollow piano sting',
    },
    veoPrompt:
      '[VEO 3.1 | NB-SEG-01 | 10s | Pinoy Noche Buena Drama] ENV: Traditional Filipino ancestral dining room on Christmas Eve, long wooden table with hamon, queso de bola and bibingka, warm capiz shell lights, glowing parol lantern bokeh in background window. CAST: Clara (31yo Filipina woman, morena skin, cream knit cardigan over emerald blouse, gold hoop earrings). CAMERA: Extreme close-up of a cream envelope sliding across the table past queso de bola, whip-tilt up to Clara’s stunned eyes. DIALOGUE: Clara (breathless whisper): "Hindi ‘to regalo, Ma... kaninong pangalan ang nakasulat sa titulo?" AUDIO: Distant caroling, envelope slide SFX, silence drop into sharp piano sting. STYLE: Photorealistic 24fps Filipino teleserye cinematography, warm tungsten bokeh, no text overlays.',
  },
  {
    id: 'NB-SEG-02',
    arcTitle: 'Noche Buena Secret (Dec 24 Special)',
    timecode: '0:10–0:22',
    durationSec: 12,
    beatLabel: 'Midpoint Reveal / Turning Point',
    isNocheBuena: true,
    cameraMovement: 'Slow over-the-shoulder push-in from Clara toward the open front doorway',
    dialogueSpeaker: 'Miguel',
    dialogueCue: 'quiet, regretful tone',
    dialogueLine: 'Merry Christmas, Clara. Ako ang bumili para hindi mawala sa pamilya mo.',
    audioTags: {
      ambient: 'Soft December breeze, distant church bells ringing midnight',
      sfx: 'Wooden gate creak, slow dress shoe footsteps',
      musicCue: 'Swelling bittersweet strings entering gently underneath',
    },
    veoPrompt:
      '[VEO 3.1 | NB-SEG-02 | 12s | Pinoy Noche Buena Drama] ENV: Traditional Filipino ancestral dining room on Christmas Eve, warm capiz lights, glowing parol lantern bokeh. CAST: Miguel (33yo Filipino man, charcoal linen button-down shirt, leather wristwatch) standing in doorway holding a wrapped box | Clara facing him in disbelief. CAMERA: Slow over-the-shoulder push-in past Clara toward Miguel. DIALOGUE: Miguel (quiet, regretful): "Merry Christmas, Clara. Ako ang bumili para hindi mawala sa pamilya mo." AUDIO: Midnight church bells, footsteps SFX, swelling bittersweet strings. STYLE: Photorealistic 24fps Pinoy TV drama, shallow depth of field.',
  },
  {
    id: 'NB-SEG-03',
    arcTitle: 'Noche Buena Secret (Dec 24 Special)',
    timecode: '0:22–0:32',
    durationSec: 10,
    beatLabel: 'Cliffhanger / Abangan Freeze-Frame',
    isNocheBuena: true,
    cameraMovement: 'Handheld tight close-up on Lola Tess, rapid rack-focus to Clara’s glistening eyes, freeze-frame',
    dialogueSpeaker: 'Lola Tess',
    dialogueCue: 'pigil na iyak, fragile plea',
    dialogueLine: 'Patawarin mo kami, apo... hindi lang bahay ang kailangan niyang ipagtapat sa’yo.',
    audioTags: {
      ambient: 'Warm indoor hush, faint distant fireworks crackling',
      sfx: 'Gentle trembling exhale, glass water clink',
      musicCue: 'Total silence drop -> classic Abangan orchestral brass sting & freeze',
    },
    veoPrompt:
      '[VEO 3.1 | NB-SEG-03 | 10s | Pinoy Noche Buena Drama] ENV: Traditional Filipino ancestral dining room on Christmas Eve, glowing red parol bokeh behind window. CAST: Lola Tess (70yo Filipina grandmother, silver-streaked hair in low bun, burgundy lace shawl over beige blouse, pearl earrings, warm tear-filled eyes) | Clara blurred in foreground. CAMERA: Tight handheld close-up, slow zoom freeze-frame on reaction. DIALOGUE: Lola Tess (pigil na iyak): "Patawarin mo kami, apo... hindi lang bahay ang kailangan niyang ipagtapat sa’yo." AUDIO: Silence drop into dramatic orchestral Abangan brass sting. STYLE: Photorealistic 24fps Filipino teleserye.',
  },
  {
    id: 'HP-SEG-01',
    arcTitle: 'Huling Padala (OFW Rain Hook)',
    timecode: '0:00–0:10',
    durationSec: 10,
    beatLabel: 'Cold Open / Visual Hook',
    cameraMovement: 'Extreme close-up of wet remittance receipt hitting puddle, rapid tilt up to handheld two-shot',
    dialogueSpeaker: 'Marites',
    dialogueCue: 'trembling whisper, pigil na iyak',
    dialogueLine: 'Pitong taon akong nagpadala, Paolo... ito lang pala?',
    audioTags: {
      ambient: 'Heavy rain on corrugated yero roof, distant tricycle',
      sfx: 'Paper slap on wet concrete, metallic car key clink',
      musicCue: 'Sudden silence drop on key landing -> sharp low cello sting',
    },
    veoPrompt:
      '[VEO 3.1 | HP-SEG-01 | 10s | Cinematic Pinoy TV Drama] ENV: Filipino ancestral house terrace at rainy dusk, warm tungsten porch bulb, rattan chairs, wet concrete tiles, corrugated yero awning. CAMERA: Extreme close-up of wet remittance receipt dropping beside a silver car key in a puddle, rapid tilt up to Marites staring in disbelief. DIALOGUE: Marites (trembling whisper): "Pitong taon akong nagpadala, Paolo... ito lang pala?" AUDIO: Heavy rain on yero, key clink SFX, sharp low cello sting. STYLE: Photorealistic 24fps Filipino teleserye.',
  },
];