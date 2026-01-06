/* Random note picker plugin for "The Archive" app

License: CC-BY-4.0
Author: JW

*/

"use strict";

const notesAmount = input.notes.all.length;
const randomNoteIdx = Math.floor(Math.random() * notesAmount);
const randomNote = input.notes.all[randomNoteIdx];

output.display.content = `Randomly picked note: [[${randomNote.filename}]]\n\n<!-- NOTE PREVIEW: -->\n\n${randomNote.content}`;
