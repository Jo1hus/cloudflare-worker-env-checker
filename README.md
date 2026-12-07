# Cloudflare Worker Env Checker

Check that local .dev.vars declarations match a Cloudflare Worker environment template.

## Quick start

Open the GitHub Pages demo from the repository link, or serve the folder locally:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000 in a modern browser. Paste input or open a UTF-8 file of up to 5 MiB. Select **Compare variables** to get a downloadable result. **Try example** loads a sample.

## Input and behavior

Paste the template keys and a local .dev.vars file. The result reports missing, extra, and duplicate variable names without echoing values. The accepted input uses one assignment per line. Multiline dotenv syntax is outside the supported format.

All processing runs in your browser. The tool does not send input data to an API.

## Development

Run `node --test` from the project folder with Node.js 22 or later. See `tool.mjs` for the processing logic and `browser.mjs` for the browser interface.

[Cloudflare Workers environment variables](https://developers.cloudflare.com/workers/local-development/environment-variables/)

## License

MIT. See [LICENSE](LICENSE).
