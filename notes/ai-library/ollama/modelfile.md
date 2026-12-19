# Modelfiles and settings

> Customize a local model configuration reproducibly.

## In one line

Customize a local model configuration reproducibly.

## How it works

### 1. Base

Choose an installed base model in a Modelfile with FROM.

### 2. Configure

Set supported parameters and a system message for the task.

### 3. Build

Create a named model with ollama create using the Modelfile.

### 4. Compare

Evaluate responses against the base model on the same prompts.

## Worked scenario

Run a study assistant on a local machine. Confirm the model is installed, send a chat request and inspect the response before building a larger app.

For this lesson, trace the scenario through Base → Configure → Build → Compare. Identify the input and output of each stage.

## Small example

Save as Modelfile, pull the base model, then run: ollama create study-helper -f Modelfile

```text
FROM llama3.2
PARAMETER temperature 0.3
SYSTEM You explain engineering concepts with short examples.
```

## Watch out

A system message changes behavior but does not retrain weights.

## Try it

Use the Modelfiles and settings workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: A system message changes behavior but does not retrain weights.

## Quick revision

- **Base:** Choose an installed base model in a Modelfile with FROM.
- **Configure:** Set supported parameters and a system message for the task.
- **Build:** Create a named model with ollama create using the Modelfile.
- **Compare:** Evaluate responses against the base model on the same prompts.
- **Pitfall:** A system message changes behavior but does not retrain weights.

## Interview questions

<details><summary>What happens at the Configure stage in Modelfiles and settings?</summary>

Set supported parameters and a system message for the task.

</details>

<details><summary>What happens at the Build stage in Modelfiles and settings?</summary>

Create a named model with ollama create using the Modelfile.

</details>

<details><summary>What happens at the Compare stage in Modelfiles and settings?</summary>

Evaluate responses against the base model on the same prompts.

</details>

## Further reading

[Ollama CLI](https://docs.ollama.com/cli) · [Chat API](https://docs.ollama.com/api/chat) · [Embeddings API](https://docs.ollama.com/api/embed) · [Modelfile reference](https://docs.ollama.com/modelfile)
