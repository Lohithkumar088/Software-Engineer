# Ollama HTTP API

> Send a local chat request and handle its response.

## In one line

Send a local chat request and handle its response.

## Real-life analogy

A local media player loads an installed file using a runtime on the same computer.

## Why it exists

Run a study assistant on a local machine. Confirm the model is installed, send a chat request and inspect the response before building a larger app.

## How it works

### 1. Start

Ensure the local Ollama service is running on the intended host.

### 2. Request

POST a model name and messages to the chat endpoint.

### 3. Read

Handle streamed JSON objects or request a single response with stream false.

### 4. Handle

Check errors and timeouts before displaying content.

## Small example

Start the local Ollama service and pull llama3.2 first. Uses only the Python standard library.

```python
import json
import urllib.request
payload = json.dumps({'model': 'llama3.2', 'messages': [{'role': 'user', 'content': 'Explain a vector in one sentence.'}], 'stream': False}).encode()
request = urllib.request.Request('http://localhost:11434/api/chat', data=payload, headers={'Content-Type': 'application/json'})
with urllib.request.urlopen(request, timeout=120) as response:
    print(json.load(response)['message']['content'])
```

## Real project use

Run a study assistant on a local machine. Confirm the model is installed, send a chat request and inspect the response before building a larger app.

### Try it

Use the Ollama HTTP API workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Do not expose the local service publicly without access controls.

## Common mistakes

- Do not expose the local service publicly without access controls.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Request stage in Ollama HTTP API?</summary>

POST a model name and messages to the chat endpoint.

</details>

<details><summary>What happens at the Read stage in Ollama HTTP API?</summary>

Handle streamed JSON objects or request a single response with stream false.

</details>

<details><summary>What happens at the Handle stage in Ollama HTTP API?</summary>

Check errors and timeouts before displaying content.

</details>

## Quick revision

- **Start:** Ensure the local Ollama service is running on the intended host.
- **Request:** POST a model name and messages to the chat endpoint.
- **Read:** Handle streamed JSON objects or request a single response with stream false.
- **Handle:** Check errors and timeouts before displaying content.
- **Pitfall:** Do not expose the local service publicly without access controls.

## Further reading

[Ollama CLI](https://docs.ollama.com/cli) · [Chat API](https://docs.ollama.com/api/chat) · [Embeddings API](https://docs.ollama.com/api/embed) · [Modelfile reference](https://docs.ollama.com/modelfile)
