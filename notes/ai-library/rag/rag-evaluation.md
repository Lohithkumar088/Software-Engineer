# RAG evaluation

> Separate retrieval quality from answer quality.

## In one line

Separate retrieval quality from answer quality.

## Real-life analogy

A librarian finds relevant pages before a researcher writes a sourced answer.

## Why it exists

A policy assistant answers questions from employee handbooks. Keep document IDs and permissions with each passage and check whether cited passages support the answer.

## How it works

### 1. Dataset

Collect questions with relevant passages and expected answers.

### 2. Retrieve

Measure recall at K and ranking quality on the labeled set.

### 3. Answer

Assess answer correctness and faithfulness to evidence.

### 4. Diagnose

Inspect failures to identify parsing, retrieval or generation issues.

### Deeper explanation

Recall at K is the number of relevant documents retrieved in the first K results divided by the number of relevant documents. Evaluate answer faithfulness separately against the retrieved evidence.

**Practice check:** If two relevant documents exist and the top three contain one, recall at 3 is 0.5.

## Small example

Compute recall at K for a labeled retrieval example.

```python
relevant = {'policy-2', 'policy-4'}
retrieved = ['policy-1', 'policy-4', 'policy-2']
k = 2
print(len(set(retrieved[:k]) & relevant) / len(relevant))
```

## Real project use

A policy assistant answers questions from employee handbooks. Keep document IDs and permissions with each passage and check whether cited passages support the answer.

### Try it

Use the RAG evaluation workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: A single end to end score can hide retrieval failures.

## Common mistakes

- A single end to end score can hide retrieval failures.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Retrieve stage in RAG evaluation?</summary>

Measure recall at K and ranking quality on the labeled set.

</details>

<details><summary>What happens at the Answer stage in RAG evaluation?</summary>

Assess answer correctness and faithfulness to evidence.

</details>

<details><summary>What happens at the Diagnose stage in RAG evaluation?</summary>

Inspect failures to identify parsing, retrieval or generation issues.

</details>

## Quick revision

- **Dataset:** Collect questions with relevant passages and expected answers.
- **Retrieve:** Measure recall at K and ranking quality on the labeled set.
- **Answer:** Assess answer correctness and faithfulness to evidence.
- **Diagnose:** Inspect failures to identify parsing, retrieval or generation issues.
- **Pitfall:** A single end to end score can hide retrieval failures.
