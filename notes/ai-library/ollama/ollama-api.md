# Ollama HTTP API

> Send a local chat request and handle its response.

## In one line

Send a local chat request and handle its response.

## How it works

### 1. Start

Ensure the local Ollama service is running on the intended host.

### 2. Request

POST a model name and messages to the chat endpoint.

### 3. Read

Handle streamed JSON objects or request a single response with stream false.

### 4. Handle

Check errors and timeouts before displaying content.

## Worked scenario

Run a study assistant on a local machine. Confirm the model is installed, send a chat request and inspect the response before building a larger app.

For this lesson, trace the scenario through Start → Request → Read → Handle. Identify the input and output of each stage.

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

## Watch out

Do not expose the local service publicly without access controls.

## Try it

Use the Ollama HTTP API workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Do not expose the local service publicly without access controls.

## Quick revision

- **Start:** Ensure the local Ollama service is running on the intended host.
- **Request:** POST a model name and messages to the chat endpoint.
- **Read:** Handle streamed JSON objects or request a single response with stream false.
- **Handle:** Check errors and timeouts before displaying content.
- **Pitfall:** Do not expose the local service publicly without access controls.

## Interview questions

<details><summary>What happens at the Request stage in Ollama HTTP API?</summary>

POST a model name and messages to the chat endpoint.

</details>

<details><summary>What happens at the Read stage in Ollama HTTP API?</summary>

Handle streamed JSON objects or request a single response with stream false.

</details>

<details><summary>What happens at the Handle stage in Ollama HTTP API?</summary>

Check errors and timeouts before displaying content.

</details>

## Further reading

[Ollama CLI](https://docs.ollama.com/cli) · [Chat API](https://docs.ollama.com/api/chat) · [Embeddings API](https://docs.ollama.com/api/embed) · [Modelfile reference](https://docs.ollama.com/modelfile)
