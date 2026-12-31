## Journal standard (same in every practice journal)
- **Today (home):** lean. The companion, one goal with its percentage, a Start / Continue button above the steps, one mentor line, and today's steps picked from saved evidence, in this order: recall, a new concept, then practice that applies it (a lab, project or case). Steps unlock one at a time, each finished step opens the next one directly, and the day is done only when the practice is done. Nothing else.
- **Navigation:** bottom tabs, always starting with Today, then Practice and Progress (an optional coursebook tab sits right after Today); add Roadmap when the subject has a topic order.
- **Roadmap:** topics in the order each depends on the one before; per phase, the problems, trade-offs, practice and proof.
- **Practice:** labs, challenges and free exploration. **Progress:** companion stages, skills and history. Extra modes (such as interviews) get one tab.
- **Learn before apply:** explain the concept, review it with spaced repetition, then use it in a lab. No trial and error without the why.
- **Companion:** an original character that grows with XP from saved evidence and never shrinks; every stage is pictured, five small rewards sit inside each stage, and a new stage plays an evolution scene (respect reduced motion).
- **Worn items never cover the face:** head items sit above the head, badges on the chest, gadgets beside the body. Check every stage with its rewards on before publishing.
- Keep progress keys and ids when editing, so saved results still load.
- **Save all the work:** progress, unfinished answers, open sessions and anything the learner built go to the account database, not only the browser. Test it: clear local storage, reload, and the work is still there.
- **Never reject a good answer:** a blank shows the meaning wanted; a first answer that misses it gets a hint and a free retry. Typed sentences are AI-reviewed, so other correct wording counts.
- **Accept equivalent forms:** a text match must allow every natural way of writing the answer (for example Japanese suru verbs with or without the particle o). Test the check with those variants before shipping.
- **Fix it before moving on:** after a correction the learner retypes the right answer (or picks it), and the item keeps coming back in later cards until it is done unaided.
- **Mistake log:** every miss in a practice journal is saved (database collection `mistakes`, one document per day: what was shown, what the learner answered). Read it at the start of a class, then adjust the study plan and the journal to close the gaps.
- **Keep what the learner writes:** every accepted sentence, from every sentence-building activity (build sentences, use your words, boost, retelling, story answers, role play, replies and whole-sentence cards), is saved (collection `written`, one document per day). New exercises read it, with recent mistakes, and go one small step beyond the learner's current level: a few more words or one more connector, never a copy of an earlier sentence.
- **Ask with words the learner has mastered:** question prompts move into the target language as soon as every word in them is mastered, preferably naming the category (for a colour, ask what colour it is; for a counted set, how many). Pictures must look like what they ask about: a colour is a paint splash, not a square block.
- **Clear questions, no hidden requirements:** every question, cue and task is a complete, plain sentence that is understood at first read, never a compressed clause. Whatever is needed to pass is shown before the answer: a practice word by its meaning, and any length or form rule in full. A correct answer without the practice word is accepted, with one optional nudge to try it, and is never marked wrong for that. Read new and generated questions against this rule before saving them.
- **A picture stands alone only when it can mean one thing:** concrete, unique pictures (a dog, a train, a colour) may be asked without text. Feelings, adjectives, verbs, time and abstract words, and any picture shared by two words, also show the meaning.
- **Produce, don't just pick:** recall the word, use it in an own sentence, add a detail, then meet it again after 1, 3 and 7 days with no cue naming it.

## Shared shop
`shop.js` draws the shop (buy, use, sell). `journey-shop.js` connects it to `journey.js` for journals that use the shared companion. A journal passes `Shop.init` its data, save function, coin balance and base character art.

- **Shop (same everywhere):** characters with evolutions (30 coins), pets (15), scenes (20) and a defense potion (5). Anything can be sold back for half the price; selling the item in use goes back to the default. A potion saves progress once when a wrong answer would set it back.
- In `shop.js`, `spend` receives a negative number on a sale.

## Learn the song (language journals)
`learn-song.js` adds the song study section. Call `LearnSong.init` with a storage prefix, the Suno playlist name, a test for which lyric lines to study, and the prompt that asks for line meanings. The page needs the `db`, `sample` and `mcp` capabilities (Suno `playlists-list`, `playlists-list-clips`, `audio-retrieve`).

## Study Hub
`../study-hub/index.html` is one home for all the journals: picture cards that open each journal directly, plus today's daily tasks (pending, or a medal when done). Replace the `YOUR_..._JOURNAL_ID` links with your own and declare the `db` capability. Add a "← Study Hub" link at the top of each journal.
- **A correct longer answer passes:** typed sentences are reviewed beyond exact match; a grammatical answer with a small extra detail is accepted and the recommended answer is shown.
- **Keyboard for every choice:** every multiple-choice question, on every screen, shows a number on each option and accepts that number key. Do it in one shared place so new exercise types get it too.
- **Model answers match the prompt:** review each card so the answer says exactly what the prompt asks (not a narrower or different word), and the prompt has one reading.
