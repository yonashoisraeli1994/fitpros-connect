# FitPros CONNECT

Interactive prototype of the CONNECT messaging feature for FitPros (Digital Product Design course, University of Haifa).

## Run
Open `index.html` in a browser – no build step.

## Files
- `index.html` – shell + Propi SVG
- `styles.css` – all styles (stage 1920×1080)
- `app.js` – data, state, rendering and interactions
- `assets/avatars.jpg` – avatar sprite

## What to try
- **New message** – opens on its first step, choosing who gets it: two tabs, Classes and Clients. *Done* in the bar under the list moves on to writing the message; clicking the To field goes back. The small week calendar and the big one share one language: the same class card (time, people, a check when chosen), today as a filled number, and the same *selected · Clear · Done* bar. Moving a week slides it sideways. The big calendar collapses from its top-right corner.
- **Templates** – category tabs sit on the left of the message; the **T** in the message bar closes and opens them. Rest the pointer on a category to see its messages, rest it on a message to preview it inside the message box, click to use it. The plus at the bottom opens the full window to write a new template and file it under a category.
- **Client details** – they sit inside the chat, between the header and the conversation, only for the chat in use, on a surface of their own (fine pen lines drawn top to bottom). Their lower edge is the same line as the header of the chat beside them. Roll the wheel over them (or use the arrows on their scroll rail) to open the rest and to close it again. The inbox always stays on the right. The (i) button in the header hides them.
- **Message actions** – hover a message in a chat: react, reply, forward (to tomorrow's classes), add to tasks, set a reminder, mark as unread. The paperclip attaches a program, exercise, class or form.
- **Notifications** – the bell lists who needs the coach first and lets them answer in place; everything quiet is bundled into one digest.
- **Colours** – click the palette button and pick a pair. Click the chosen pair again to swap its two colours (black-white becomes white-black, black-green becomes a calm green screen with black accents).
- **Propi** – speaks about what is going on (new message, who needs you, holiday greeting) and celebrates when things are sent. He keeps away from a conversation in use and settles down while you type. Click him: he stops, turns to you and answers.

Live demo events (a message arriving, the holiday nudge) start on their own. Add `?quiet=1` to the address to switch them off.

## Working together
Create a branch per change, push it, open a Pull Request into `main`.
