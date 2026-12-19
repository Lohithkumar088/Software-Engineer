# Hybrid search

> Combine keyword matching with semantic retrieval.

## In one line

Combine keyword matching with semantic retrieval.

## Real-life analogy

A librarian finds relevant pages before a researcher writes a sourced answer.

## Why it exists

A policy assistant answers questions from employee handbooks. Keep document IDs and permissions with each passage and check whether cited passages support the answer.

## How it works

### 1. Lexical

Use a lexical method such as BM25 to find exact terms.

### 2. Vector

Find semantically similar passages with vector search.

### 3. Fuse

Combine ranked lists using reciprocal rank fusion.

### 4. Review

Compare retrieval on names, IDs and paraphrases.

### Deeper explanation

Reciprocal rank fusion adds 1/(c+rank) for each list containing a document. It combines ranks without assuming lexical and vector scores share a scale.

**Practice check:** With c=60, a document ranked first in both lists scores 2/61. A document ranked second in one list scores 1/62.

## Small example

Fuse two ranked lists by reciprocal rank fusion.

```python
rankings = [['doc1', 'doc2', 'doc3'], ['doc3', 'doc1', 'doc4']]
scores = {}
for ranking in rankings:
    for rank, doc in enumerate(ranking, 1):
        scores[doc] = scores.get(doc, 0) + 1 / (60 + rank)
print(sorted(scores, key=scores.get, reverse=True))
```

## Real project use

A policy assistant answers questions from employee handbooks. Keep document IDs and permissions with each passage and check whether cited passages support the answer.

### Try it

Use the Hybrid search workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Similarity scores from different methods are not directly comparable.

## Common mistakes

- Similarity scores from different methods are not directly comparable.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Vector stage in Hybrid search?</summary>

Find semantically similar passages with vector search.

</details>

<details><summary>What happens at the Fuse stage in Hybrid search?</summary>

Combine ranked lists using reciprocal rank fusion.

</details>

<details><summary>What happens at the Review stage in Hybrid search?</summary>

Compare retrieval on names, IDs and paraphrases.

</details>

## Quick revision

- **Lexical:** Use a lexical method such as BM25 to find exact terms.
- **Vector:** Find semantically similar passages with vector search.
- **Fuse:** Combine ranked lists using reciprocal rank fusion.
- **Review:** Compare retrieval on names, IDs and paraphrases.
- **Pitfall:** Similarity scores from different methods are not directly comparable.
