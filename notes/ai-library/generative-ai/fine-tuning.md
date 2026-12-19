# Fine tuning and LoRA

> Adapt behavior using task examples and compare with prompting.

## In one line

Adapt behavior using task examples and compare with prompting.

## Real-life analogy

A draft assistant proposes text that an editor checks before publication.

## Why it exists

A support application drafts a short answer from a product question. Check factual claims, output format and escalation behavior before showing the draft.

## How it works

### 1. Prepare

Create representative input output pairs and split by source.

### 2. Adapt

Train on examples, optionally updating low rank adapter weights.

### 3. Evaluate

Compare against the base model and a prompt baseline.

### 4. Deploy

Version the adapter and test compatibility with its base model.

### Deeper explanation

LoRA freezes base weights and learns low rank updates to selected matrices. The adapter adds trainable parameters much smaller than a full matrix when rank is low. Results depend on data quality and task fit.

**Practice check:** A 1024 by 1024 matrix has 1,048,576 weights. Two rank 8 factors contain 16,384 trainable values.

## Small example

Trace Prepare → Adapt → Evaluate → Deploy using the scenario below. Identify the input and output of each stage.

## Real project use

A support application drafts a short answer from a product question. Check factual claims, output format and escalation behavior before showing the draft.

### Try it

Use the Fine tuning and LoRA workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Fine tuning is not a substitute for retrieving frequently changing facts.

## Common mistakes

- Fine tuning is not a substitute for retrieving frequently changing facts.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Adapt stage in Fine tuning and LoRA?</summary>

Train on examples, optionally updating low rank adapter weights.

</details>

<details><summary>What happens at the Evaluate stage in Fine tuning and LoRA?</summary>

Compare against the base model and a prompt baseline.

</details>

<details><summary>What happens at the Deploy stage in Fine tuning and LoRA?</summary>

Version the adapter and test compatibility with its base model.

</details>

## Quick revision

- **Prepare:** Create representative input output pairs and split by source.
- **Adapt:** Train on examples, optionally updating low rank adapter weights.
- **Evaluate:** Compare against the base model and a prompt baseline.
- **Deploy:** Version the adapter and test compatibility with its base model.
- **Pitfall:** Fine tuning is not a substitute for retrieving frequently changing facts.
