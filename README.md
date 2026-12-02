# Research Panel

[Open the manuscript review workspace](https://manu-coder-space.github.io/research-panel/)

Research Panel is an independent, browser-based adaptation of the multi-agent simulation idea in [MiroFish](https://github.com/666ghj/MiroFish). Three simulated researchers critique a manuscript and a handling editor prepares a revision plan. The first round is blind to other reviews. In the second, each reviewer sees the initial critiques alongside the same manuscript. The editor receives the manuscript and both rounds.

## Try a review

Select **Try sample review** to explore a worked example without credentials. For a new review, paste the manuscript or upload a file, enter the research field, and supply a model ID and OpenAI-compatible API endpoint. Use **Run review**, then **Download Markdown** to save the report. One full review uses seven chat completions with the selected model. Model context must accommodate the manuscript and accumulated critiques. Multiple roles using the same model can share the same errors. Check cited passages, quotations and proposed revisions against the original paper.

Text-based PDFs are extracted in the browser. Selecting a PDF downloads an integrity-checked copy of Mozilla PDF.js 5.6.205 and its worker from jsDelivr. PDF bytes stay in the browser during extraction. Review the page order, equations and tables in the text box before starting a model review. Scans require OCR, and figures require a description.

## Model connection

Use the base URL from your provider (for example, an API ending in `/v1`) and its exact model ID. Your browser sends the manuscript, any API key, and the review context directly to that endpoint. Use an endpoint authorized to process the material. The GitHub repository hosts the application code. It does not receive your manuscript through the review form. The sample works without any model endpoint.

For local use, serve the repository with `python -m http.server 8000 --bind 127.0.0.1` and open `http://127.0.0.1:8000`. Configure the model server to allow that exact browser origin. When running from Pages the origin is `https://manu-coder-space.github.io`. If your provider blocks browser requests, the Python client below connects directly.

## Command line

Use Python 3.9+ and an OpenAI-compatible server. The default base URL is `http://localhost:11434/v1`. Set `REVIEW_API_KEY` in the environment if the server requires authentication.

```bash
python research_panel.py paper.txt --field "Planetary Raman spectroscopy" --model YOUR_MODEL --output review.md
```

For a text-based PDF, install `pypdf` and pass the PDF filename. Add transcribed tables and descriptions of important figures when working from text. For scanned pages, supply an OCR transcript. The client writes a new Markdown file containing the reviews, editorial assessment and indexed manuscript passages.
