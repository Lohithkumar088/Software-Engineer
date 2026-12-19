# Local RAG with Ollama

> Connect local generation to a document index.

## In one line

Connect local generation to a document index.

## How it works

### 1. Prepare

Chunk documents and generate local embeddings.

### 2. Retrieve

Search the index for passages relevant to the question.

### 3. Generate

Send selected passages and the question to a local chat model.

### 4. Check

Verify citations and handle questions without evidence.

## Worked scenario

Run a study assistant on a local machine. Confirm the model is installed, send a chat request and inspect the response before building a larger app.

For this lesson, trace the scenario through Prepare → Retrieve → Generate → Check. Identify the input and output of each stage.

## Watch out

Local inference does not remove the need for access control.

## Try it

Use the Local RAG with Ollama workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Local inference does not remove the need for access control.

## Quick revision

- **Prepare:** Chunk documents and generate local embeddings.
- **Retrieve:** Search the index for passages relevant to the question.
- **Generate:** Send selected passages and the question to a local chat model.
- **Check:** Verify citations and handle questions without evidence.
- **Pitfall:** Local inference does not remove the need for access control.

## Interview questions

<details><summary>What happens at the Retrieve stage in Local RAG with Ollama?</summary>

Search the index for passages relevant to the question.

</details>

<details><summary>What happens at the Generate stage in Local RAG with Ollama?</summary>

Send selected passages and the question to a local chat model.

</details>

<details><summary>What happens at the Check stage in Local RAG with Ollama?</summary>

Verify citations and handle questions without evidence.

</details>

## Further reading

[Ollama CLI](https://docs.ollama.com/cli) · [Chat API](https://docs.ollama.com/api/chat) · [Embeddings API](https://docs.ollama.com/api/embed) · [Modelfile reference](https://docs.ollama.com/modelfile)
