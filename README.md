# Shape Kiln

Feed two blazing kilns with circles, triangles and squares. Twin pieces fuse on contact.

[Open Shape Kiln](https://winterlabs.srv1165436.hstgr.cloud/shape-kiln/) · [Watch the 18-second film](https://winterlabs.srv1165436.hstgr.cloud/shape-kiln/watch.html) · [Read the project notes](projects/shape-kiln/README.md)

[![Shape Kiln film poster](projects/shape-kiln/poster.jpg)](https://winterlabs.srv1165436.hstgr.cloud/shape-kiln/watch.html)

Built for [AI Browser Game Jam 6](https://itch.io/jam/ai-jam-6). OpenAI Codex developed the project and tests at Ayush Ojha’s request. See the [full credits and limitations](projects/shape-kiln/README.md) for the methods, data and tools used.

## Run locally

Use Node.js 22 or newer and Python 3.12 from the repository root. The browser build uses Node's built-in modules.

```sh
npm test
npm run build
npm start
```

Open [the local app](http://127.0.0.1:8090/shape-kiln/). The server binds to loopback. The film streams from Winter Labs.

## Browser checks

In a Python virtual environment, run these commands after the build. The test starts its own server for desktop and mobile checks.

```sh
python -m pip install -r test/requirements.txt
python -m playwright install chromium
python test/flows.py shape-kiln
```

To test the hosted app and film playback, run `python test/flows.py shape-kiln --url https://winterlabs.srv1165436.hstgr.cloud --video`.

## Source and film

The [application source](projects/shape-kiln/) matches the [deployed project snapshot](https://github.com/ayushozha/winter-labs-2026/tree/13cacecd8fa3fef98d2916a39995440928a303d0/projects/shape-kiln/) byte for byte. The per-project build and test runner are adapted for this repository.

The [Motion Studio composition](https://github.com/ayushozha/winter-labs-2026/tree/13cacecd8fa3fef98d2916a39995440928a303d0/motion/shape-kiln) includes the creative brief and render checks. [Download the MP4](https://winterlabs.srv1165436.hstgr.cloud/films/shape-kiln.mp4). The film’s SHA-256 digest is `ebe1af170a01e40f94b0400c2c5ada76e37912a8478f8a6909007a3ee18bf2eb`.
