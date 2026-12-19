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
- **New message** – the To field has two tabs, Classes and Clients. The small week calendar and the big one share the same look and the same selection.
- **Templates** – every category holds several messages. Rest the pointer on one to preview it inside the message box, click to use it, or open the full library (Browse all).
- **Message actions** – hover a message in a chat: react, reply, forward (to tomorrow's classes), add to tasks, set a reminder, mark as unread. The paperclip attaches a program, exercise, class or form.
- **Notifications** – the bell lists who needs the coach first and lets them answer in place; everything quiet is bundled into one digest.
- **Propi** – speaks about what is going on (new message, who needs you, holiday greeting), runs over when a message arrives and celebrates when things are sent. Click him for more.

Live demo events (a message arriving, the holiday nudge) start on their own. Add `?quiet=1` to the address to switch them off.

## Working together
Create a branch per change, push it, open a Pull Request into `main`.
