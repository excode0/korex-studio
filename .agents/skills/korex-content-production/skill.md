---
name: excode-content-production
description: End-to-end Excode content workflow from topic brief and research through story, narration, visual/audio direction, production data, and Remotion handoff. Use when developing a new content item or rebuilding an existing one.
---

# Excode Content Production

## Mission
Turn a topic into a complete, factually responsible, engaging Excode story that can be produced through the existing Next.js + Remotion pipeline.

This skill coordinates the other Excode skills:
- `excode-narrative-standard` governs narration and editorial voice.
- `excode-fact-check` governs research, claims, sources, and uncertainty.

Do not duplicate their rules. Apply them.

## Project identity
Excode's selected visual direction:
- Main style: hybrid.
- Illustration approach: hybrid.
- Motion: cinematic.
- Consistency: balanced.
- Editorial identity: dramatic storytelling, with tone adjusted to the subject.

Visuals should explain or deepen the narration. Avoid generic slideshow production, chaotic captions, decorative motion without meaning, and fake footage-like reconstructions.

Use authentic footage, photographs, documents, and archival material when the story requires them and they are available. Use SVG, data visualization, maps, diagrams, or custom illustration when they communicate a mechanism or concept better. If authentic footage is unavailable, use an explicit placeholder or clearly labeled illustration. Never imply that a reconstruction is real footage.

## Phase 0 — Project discovery
Before editing files:
1. Inspect the existing repository structure.
2. Identify the content schema, content registry, media manifest, asset conventions, audio pipeline, Remotion compositions, and render scripts.
3. Identify the canonical content location and current naming conventions.
4. Read existing project documentation and relevant skills.
5. Preserve working architecture and avoid duplicate systems.

Do not assume paths, framework versions, frame rates, or component names. Confirm them from the project.

## Phase 1 — Content brief
Create a brief containing:
- Working title.
- Category.
- One-sentence premise.
- Central narrative question.
- Editorial angle.
- Intended audience.
- Platform and aspect ratio.
- Target duration.
- Tone and emotional range.
- Required source quality.
- Content sensitivities and publication risks.

If essential information is missing, make conservative assumptions and document them. Ask the user only when a missing decision materially changes the result.

## Phase 2 — Research and story architecture
Use `excode-fact-check` before committing to material claims.

Produce:
- Source register.
- Claim ledger.
- Timeline or concept map.
- Known facts and uncertainties.
- Narrative question.
- Chosen structure.
- Turning point.
- Intended ending.

Do not write a dramatic script before understanding what the sources actually establish.

## Phase 3 — Narration
Use `excode-narrative-standard`.

Write the complete narration as spoken Bahasa Indonesia. Keep:
- `narration`: exact words spoken.
- `editorial_notes`: attribution, caveats, and research notes.
- `visual_direction`: what appears on screen.
- `audio_direction`: music, ambience, and SFX.

Never mix these fields.

Create alternative hooks only when useful. Select one strongest hook and explain briefly why it is the best editorial choice.

## Phase 4 — Script edit
Run these passes:
1. Story logic: does each section advance the central story?
2. Naturalness: does it sound like spoken Indonesian?
3. Clarity: can viewers understand it on first listen?
4. Rhythm: are sentence lengths and pauses varied?
5. Retention: are questions and revelations meaningful?
6. Accuracy: does every material claim have support?
7. Compression: remove repetition and unnecessary context.
8. Voice-over: check pronunciation and breathability.

Do not shorten merely to hit an arbitrary word count.

## Phase 5 — Storyboard and visual direction
Create a scene plan aligned to narration segments.

For each scene specify:
- Scene ID and narration segment.
- Story function.
- Main visual subject.
- Asset type.
- Asset provenance and source.
- Composition and framing.
- Camera movement.
- Motion behavior.
- On-screen text.
- Transition in and out.
- Sound design.
- Fallback if the asset is unavailable.

Recommended asset types:
- `REAL_FOOTAGE`
- `REAL_PHOTO`
- `ARCHIVAL_DOCUMENT`
- `COURT_DOCUMENT`
- `NEWS_CLIP`
- `CONTEXTUAL_IMAGE`
- `CUSTOM_ILLUSTRATION`
- `SVG_MOTION`
- `DATA_VISUALIZATION`
- `MAP`
- `TYPOGRAPHY`
- `PLACEHOLDER`

Asset rules:
- Do not invent footage, screenshots, documents, or photographs.
- Record source and rights/licensing information.
- Do not use a generic stock image as if it depicts the actual event.
- Mark illustrative reconstructions clearly where necessary.
- Prefer real-world visual context when it materially improves understanding.
- Use diagrams or SVG when they explain a mechanism more clearly than stock footage.
- Keep a placeholder for important unavailable assets rather than silently substituting a misleading visual.

## Phase 6 — Audio direction
Voice-over is the primary audio element.

For each scene, define:
- Music mood and intensity.
- Ambience.
- SFX cue and narrative purpose.
- Entry and exit timing.
- Relative mix level.
- Ducking behavior under narration.
- Silence or reduced-audio moments where useful.

Use SFX only when they support an action, transition, revelation, or environment. Do not add a boom to every title, a whoosh to every cut, or constant suspense music.

Keep audio asset filenames and licensing metadata in the media manifest.

## Phase 7 — Timing and captions
- Confirm the project's actual FPS from configuration.
- If voice-over audio exists, derive scene timing from the actual audio and align narration chunks to it.
- If audio is not yet available, mark timing as estimated. Do not present estimates as final.
- Do not use arbitrary equal-duration chunks.
- Caption segmentation must follow natural speech units and semantic emphasis.
- Avoid one-word-per-frame or overly fragmented captions.
- Keep captions readable, correctly punctuated, and synchronized.
- Do not let captions compete with important evidence or visual information.

## Phase 8 — Production data and Remotion handoff
Adapt to the existing canonical schema. Do not create a parallel content system.

The data model should keep three conceptual layers:

### Story
- Title and metadata.
- Chapters and scenes.
- Narration.
- Claims and source references.
- Editorial notes.

### Direction
- Visual asset type and source.
- Composition and camera.
- Motion and transitions.
- Typography.
- Music, ambience, and SFX.

### Execution
- Frame timing.
- Audio paths.
- Asset paths.
- Component references.
- Render configuration.
- QA status.

A conceptual scene record may contain:
```json
{
  "id": "scene-01",
  "narration": {
    "text": "Exact spoken narration.",
    "segmentId": "narration-01"
  },
  "story": {
    "purpose": "hook",
    "claims": ["claim-001"]
  },
  "visual": {
    "assetType": "REAL_PHOTO",
    "asset": "assets/example.jpg",
    "sourceId": "source-001",
    "composition": "close-up",
    "camera": "slow-push-in",
    "motion": "subtle-parallax",
    "fallback": "PLACEHOLDER"
  },
  "audio": {
    "ambience": null,
    "musicMood": "restrained-tension",
    "sfx": []
  },
  "execution": {
    "startFrame": null,
    "durationFrames": null,
    "timingStatus": "pending-voiceover"
  }
}
```

This is illustrative, not a mandate to replace the project's current schema. Map the concepts into existing types and validators.

## Phase 9 — Implementation and QA
Before modifying code:
- Inspect the current composition and reusable components.
- Reuse existing design-system tokens and utilities.
- Avoid unnecessary dependencies.
- Do not change unrelated files.
- Do not overwrite user assets.
- Never expose or rewrite environment secrets.

Validate:
- TypeScript and lint.
- Schema validation.
- Asset existence and media paths.
- Audio loading and duration.
- Scene timing and transitions.
- Caption synchronization.
- Composition dimensions and FPS.
- Render output and playback.

Render a representative preview before a full render when practical. Inspect actual frames and listen to the audio. Do not claim a render succeeded unless the command and output confirm it.

## Phase 10 — Delivery report
Report:
1. Files created and modified.
2. Final narration and editorial decisions.
3. Sources and unresolved claims.
4. Assets acquired, missing, or replaced by placeholders.
5. Timing source and audio status.
6. Commands executed and their actual results.
7. Preview/render location if verified.
8. Known limitations and next required actions.

## Acceptance criteria
A content item is ready for production only when:
- Its central story is clear.
- Narration follows Excode's narrative standard.
- Material claims are sourced and attributed.
- Uncertainty is visible.
- Visuals support the actual narration.
- Illustrations cannot be mistaken for authentic evidence.
- Audio supports rather than overwhelms the voice-over.
- Timing is correctly labeled as final or estimated.
- The existing project pipeline accepts the content.
- QA results are documented.
