# Shape Kiln

Feed two blazing kilns with circles, triangles and squares. Twin pieces fuse on contact.

## How to play

The top row shows the next pieces in order. Send each to a kiln. Two matching shapes fuse into the next shape. Make a single diamond in either kiln.

Use the on-screen buttons or their number keys. Undo takes back one decision. Restart resets the current stage. Finish all three stages for the final scene and choose Replay to begin again.

## Credits and AI disclosure

OpenAI Codex generated the game concept, JavaScript model, interface, original SVG drawings, writing and tests for Ayush Ojha. The browser interface uses a shared in-house layout and history controls. The game runs silently without external requests, analytics or third-party game assets.



## Development

Made for [AI Browser Game Jam 6](https://itch.io/jam/ai-jam-6). Serve the project folder with `python -m http.server` and open the local address. Run `node --test rules.test.mjs` from this folder. The browser check in `test/flow_shape_kiln.py` also covers touch, keyboard, undo, restart and replay.
