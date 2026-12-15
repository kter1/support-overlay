# docs

Generated and source artifacts for repository documentation.

- `architecture.mmd`: Mermaid source for the architecture diagram. The README
  and `ARCHITECTURE.md` embed the same diagram as a Mermaid block, which GitHub
  renders directly, so no image needs to be committed.
- `media/`: the demo recording, GIF, and workspace screenshot. See
  `PORTFOLIO_DEMO.md` to re-record.
- `ZENDESK_APP.md`, `DEMO.md`, `PORTFOLIO_DEMO.md`: guides.

Export the diagram as a PNG (for slides or anywhere Mermaid does not render):

```bash
./docs/generate-diagrams.sh
```

When embedding images in Markdown, include useful alt text.
