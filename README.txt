Run locally: run  python -m http.server  in this folder, then open http://localhost:8000
Double-clicking index.html will not load the questions.
Fix a mistake: find the ID in data/questions.json. "answer" starts at 0 (0=A, -1=unknown).
After checking a question, set "verified": true.
