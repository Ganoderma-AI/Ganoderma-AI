# Audio files for Ganoderma AI

Upload administrator-prepared MP3 files into this folder.

Then add the matching relative path to the corresponding item in `../knowledge.json`, for example:

```json
"audio": "audio/dac-diem-linh-chi.mp3"
```

The chatbot only plays MP3 files explicitly linked from `knowledge.json`. It does not synthesize speech for answers without an audio file.
