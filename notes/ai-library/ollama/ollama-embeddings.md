# Local embeddings with Ollama

> Generate vectors for a local retrieval pipeline.

## In one line

Generate vectors for a local retrieval pipeline.

## Real-life analogy

A local media player loads an installed file using a runtime on the same computer.

## Why it exists

Run a study assistant on a local machine. Confirm the model is installed, send a chat request and inspect the response before building a larger app.

## How it works

### 1. Select

Choose an embedding model suited to the language and task.

### 2. Request

Send input text to the local embed endpoint.

### 3. Index

Store vectors with document IDs in a separate index.

### 4. Query

Embed queries with the same model and compare vectors.

## Small example

Pull an embedding model first, for example with ollama pull nomic-embed-text.

```python
import json
import urllib.request
data = json.dumps({'model': 'nomic-embed-text', 'input': ['Vector search']}).encode()
req = urllib.request.Request('http://localhost:11434/api/embed', data=data, headers={'Content-Type': 'application/json'})
with urllib.request.urlopen(req, timeout=120) as response:
    print(len(json.load(response)['embeddings'][0]))
```

## Real project use

Run a study assistant on a local machine. Confirm the model is installed, send a chat request and inspect the response before building a larger app.

### Try it

Use the Local embeddings with Ollama workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Do not mix vectors from incompatible embedding models.

## Common mistakes

- Do not mix vectors from incompatible embedding models.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Request stage in Local embeddings with Ollama?</summary>

Send input text to the local embed endpoint.

</details>

<details><summary>What happens at the Index stage in Local embeddings with Ollama?</summary>

Store vectors with document IDs in a separate index.

</details>

<details><summary>What happens at the Query stage in Local embeddings with Ollama?</summary>

Embed queries with the same model and compare vectors.

</details>

## Quick revision

- **Select:** Choose an embedding model suited to the language and task.
- **Request:** Send input text to the local embed endpoint.
- **Index:** Store vectors with document IDs in a separate index.
- **Query:** Embed queries with the same model and compare vectors.
- **Pitfall:** Do not mix vectors from incompatible embedding models.

## Further reading

[Ollama CLI](https://docs.ollama.com/cli) · [Chat API](https://docs.ollama.com/api/chat) · [Embeddings API](https://docs.ollama.com/api/embed) · [Modelfile reference](https://docs.ollama.com/modelfile)
