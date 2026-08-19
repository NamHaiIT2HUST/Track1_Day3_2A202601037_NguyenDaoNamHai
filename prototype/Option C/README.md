# Option C AI Prototype

Interactive local prototype for `AI suggests, learner decides`.

## Run

Set the Gemini key in the server environment, then start Node:

```powershell
$env:GEMINI_API_KEY = '<your Gemini API key>'
node server.js
```

Open `http://localhost:8787`.

Optional:

```powershell
$env:GEMINI_MODEL = 'gemini-3.6-flash'
$env:PORT = '8787'
```

## What is implemented

- Two ambiguous slides from the Day02 teacher PDF are used as learning context.
- A small proactive chip appears without blocking the slide.
- Learner can `Review`, `Not now`, or `Don't suggest again`.
- Review opens a side drawer and calls Gemini through the backend.
- Behavior-signal mode can be toggled to test surveillance sensitivity.
- The frontend never receives the API key.

## Security note

Do not paste the API key into `public/app.js` or any browser-side file. The backend reads `GEMINI_API_KEY` from the process environment only.


