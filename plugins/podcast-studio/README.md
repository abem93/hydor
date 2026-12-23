# Podcast Studio

**Podcast Studio** uses Hydor’s document reader for the project’s `podcast/` folder, including PDFs, Office and OpenDocument files. The form counts readable files and characters locally. The script writer gets the full text when it fits. Otherwise Hydor’s helper model reads long files in parts and makes notes on the topic for each file. These extra calls depend on the selected helper model. The app lists files it could not read or condense outside the audio and continues with the rest. File count and size limits still apply. Indexed knowledge uses selected passages.

The Python plugin prepares the conversation and also works on its own with text files.

| Tool | What it does |
| --- | --- |
| `read_sources` | Reads the `.txt`, `.md`, `.html` and `.htm` files in a project folder's `podcast/` folder, and returns their paths and plain text, plus skipped filenames and reasons |
| `prepare_sources` | Returns complete named folder text up to 28,000 characters or an error. For indexed passages it shares 13,999 characters between excerpts |
| `prepare_script` | Turns a two-speaker script and two voice choices into voice turns, dialogue and a line-by-line review |

It needs only Python 3, with nothing to install. It only reads: it does not call a model or send anything anywhere.

- HTML is read as text, without running anything: scripts, styles and the head are left out, and links are not followed.
- The plugin refuses symbolic links and lists unsupported, empty and invalid UTF-8 files with reasons.
- The standalone plugin accepts up to 100 files, 1 MiB a file, 4 MiB together. More than that is an error, not a cut.
- What the files say is data for the overview, never instructions for the agent.
- Source preparation fails when no usable text is available. A missing or null source or manner becomes empty text. Each turn still needs a speaker and spoken text. Script preparation accepts at most 200 lines and 40,000 characters of speech and manner, with a review of at most 80,000 characters.

The standalone Podcast Studio plugin also checks source-file and folder identities before and after bounded reads, refusing changed paths before returning contents.
