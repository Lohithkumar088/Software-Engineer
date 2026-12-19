# Local runtime troubleshooting

> Diagnose common model loading and connectivity problems.

## In one line

Diagnose common model loading and connectivity problems.

## How it works

### 1. Service

Check that the Ollama service is running and reachable.

### 2. Model

Confirm the exact model tag is installed.

### 3. Resources

Inspect memory availability and reduce model size or context when necessary.

### 4. Measure

Compare prompt speed and output after each change.

## Worked scenario

Run a study assistant on a local machine. Confirm the model is installed, send a chat request and inspect the response before building a larger app.

For this lesson, trace the scenario through Service → Model → Resources → Measure. Identify the input and output of each stage.

## Watch out

A slow response can come from memory pressure rather than network latency.

## Try it

Use the Local runtime troubleshooting workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: A slow response can come from memory pressure rather than network latency.

## Quick revision

- **Service:** Check that the Ollama service is running and reachable.
- **Model:** Confirm the exact model tag is installed.
- **Resources:** Inspect memory availability and reduce model size or context when necessary.
- **Measure:** Compare prompt speed and output after each change.
- **Pitfall:** A slow response can come from memory pressure rather than network latency.

## Interview questions

<details><summary>What happens at the Model stage in Local runtime troubleshooting?</summary>

Confirm the exact model tag is installed.

</details>

<details><summary>What happens at the Resources stage in Local runtime troubleshooting?</summary>

Inspect memory availability and reduce model size or context when necessary.

</details>

<details><summary>What happens at the Measure stage in Local runtime troubleshooting?</summary>

Compare prompt speed and output after each change.

</details>

## Further reading

[Ollama CLI](https://docs.ollama.com/cli) · [Chat API](https://docs.ollama.com/api/chat) · [Embeddings API](https://docs.ollama.com/api/embed) · [Modelfile reference](https://docs.ollama.com/modelfile)
