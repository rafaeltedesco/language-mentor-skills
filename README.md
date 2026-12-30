# language-mentor-skills

Chat-based language mentor skills for Claude. Classes happen in the chat with Claude as mentor: cold recall, a few new items, conversation, fluency, a short story, and progress saved in memory. Your level, goals and interests are asked at the first class.

| Skill | Purpose |
|---|---|
| `japanese-mentor` | Japanese classes, conversation first, with short JLPT doses, optional audio drills, and a journal page: picture-scene read aloud, listening with replies, casual and family words, a grammar step with a new pattern a day and its own recall, daily new sentences using only taught words and grammar, penalty-free review with a Refresh bucket for missed Mastered words, Defend, Boost and Close to Mastered challenges, and spaced practice for kana and kanji |
| `study-coach` | Says what to study next, checks it was finished and pushes back on skipping |
| `english-mentor` | General or Business English classes, with CEFR level tracking and an optional word journal page (review all seen words, "I don't remember", awards) |

The same mentoring method, applied to engineering:

| Skill | Purpose |
|---|---|
| `electronics-mentor` | Electronics, Arduino and robotics projects: lessons before building (Ohm's law, series, parallel, voltage divider), simulate first, then build on the real board, with diagrams for each new idea |
| `system-design-mentor` | Architecture, data modeling and trade-offs through cases, without over-engineering |
| `pitch-mentor` | Selling a technical solution: fast reading, concise explanations, objections and presentations, with a Pitch Journal page |
| `engineering-mentor` | Skills for forward deployed, product and AI engineers: client discovery, AI evaluation, decisions, interviews and meetings |

## Study Hub
`study-hub/` is a home page that opens every journal and calls out what is still pending today.

## Install

Zip a skill folder (`zip -r japanese-mentor.zip japanese-mentor`) and upload it in Claude's skill settings. Then say "start Japanese class", "start English class", "start electronics lesson", "start system design" or "start my engineering session". Memory needs to be on so progress is kept.

Optional: Suno for reward songs, and Python, ffmpeg and network access for the Japanese audio drills (see `japanese-mentor/scripts/jp_audio.py`).

These are the successors of the `*-lesson-with-song` skills in [language-song-skills](https://github.com/rafaeltedesco/language-song-skills). Contributions are welcome.
