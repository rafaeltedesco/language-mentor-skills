# language-mentor-skills

Chat-based language mentor skills for Claude. Classes happen in the chat with Claude as mentor: cold recall, a few new items, conversation, fluency, a short story, and progress saved in memory. Your level, goals and interests are asked at the first class.

| Skill | Purpose |
|---|---|
| `japanese-mentor` | Japanese classes, conversation first, with short JLPT doses, optional audio drills, and spaced practice for kana and kanji in a journal page |
| `english-mentor` | English classes, with CEFR level tracking |

## Install

Zip a skill folder (`zip -r japanese-mentor.zip japanese-mentor`) and upload it in Claude's skill settings. Then say "start Japanese class" or "start English class". Memory needs to be on so progress is kept.

Optional: Suno for reward songs, and Python, ffmpeg and network access for the Japanese audio drills (see `japanese-mentor/scripts/jp_audio.py`).

These are the successors of the `*-lesson-with-song` skills in [language-song-skills](https://github.com/rafaeltedesco/language-song-skills). Contributions are welcome.
