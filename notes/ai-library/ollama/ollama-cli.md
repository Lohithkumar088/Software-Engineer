# Ollama CLI workflow

> Use the command line to manage local models.

## In one line

Use the command line to manage local models.

## Real-life analogy

A local media player loads an installed file using a runtime on the same computer.

## Why it exists

Run a study assistant on a local machine. Confirm the model is installed, send a chat request and inspect the response before building a larger app.

## How it works

### 1. List

Use ollama list to inspect installed models.

### 2. Pull

Use ollama pull with a chosen model tag to download it.

### 3. Run

Use ollama run with that tag to start a conversation.

### 4. Manage

Use ollama show for details and ollama rm to remove a model.

## Small example

Install Ollama first. This example downloads a local model; check available disk space.

```bash
ollama pull llama3.2
ollama list
ollama run llama3.2
```

## Real project use

Run a study assistant on a local machine. Confirm the model is installed, send a chat request and inspect the response before building a larger app.

### Try it

Use the Ollama CLI workflow workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Check the model name and tag before removing it.

## Common mistakes

- Check the model name and tag before removing it.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Pull stage in Ollama CLI workflow?</summary>

Use ollama pull with a chosen model tag to download it.

</details>

<details><summary>What happens at the Run stage in Ollama CLI workflow?</summary>

Use ollama run with that tag to start a conversation.

</details>

<details><summary>What happens at the Manage stage in Ollama CLI workflow?</summary>

Use ollama show for details and ollama rm to remove a model.

</details>

## Quick revision

- **List:** Use ollama list to inspect installed models.
- **Pull:** Use ollama pull with a chosen model tag to download it.
- **Run:** Use ollama run with that tag to start a conversation.
- **Manage:** Use ollama show for details and ollama rm to remove a model.
- **Pitfall:** Check the model name and tag before removing it.

## Further reading

[Ollama CLI](https://docs.ollama.com/cli) · [Chat API](https://docs.ollama.com/api/chat) · [Embeddings API](https://docs.ollama.com/api/embed) · [Modelfile reference](https://docs.ollama.com/modelfile)
