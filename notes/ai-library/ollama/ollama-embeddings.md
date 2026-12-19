# Local embeddings with Ollama

> Generate vectors for a local retrieval pipeline.

## In one line

Generate vectors for a local retrieval pipeline.

## How it works

### 1. Select

Choose an embedding model suited to the language and task.

### 2. Request

Send input text to the local embed endpoint.

### 3. Index

Store vectors with document IDs in a separate index.

### 4. Query

Embed queries with the same model and compare vectors.

## Worked scenario

Run a study assistant on a local machine. Confirm the model is installed, send a chat request and inspect the response before building a larger app.

For this lesson, trace the scenario through Select → Request → Index → Query. Identify the input and output of each stage.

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

## Watch out

Do not mix vectors from incompatible embedding models.

## Try it

Use the Local embeddings with Ollama workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Do not mix vectors from incompatible embedding models.

## Quick revision

- **Select:** Choose an embedding model suited to the language and task.
- **Request:** Send input text to the local embed endpoint.
- **Index:** Store vectors with document IDs in a separate index.
- **Query:** Embed queries with the same model and compare vectors.
- **Pitfall:** Do not mix vectors from incompatible embedding models.

## Interview questions

<details><summary>What happens at the Request stage in Local embeddings with Ollama?</summary>

Send input text to the local embed endpoint.

</details>

<details><summary>What happens at the Index stage in Local embeddings with Ollama?</summary>

Store vectors with document IDs in a separate index.

</details>

<details><summary>What happens at the Query stage in Local embeddings with Ollama?</summary>

Embed queries with the same model and compare vectors.

</details>

## Further reading

[Ollama CLI](https://docs.ollama.com/cli) · [Chat API](https://docs.ollama.com/api/chat) · [Embeddings API](https://docs.ollama.com/api/embed) · [Modelfile reference](https://docs.ollama.com/modelfile)
