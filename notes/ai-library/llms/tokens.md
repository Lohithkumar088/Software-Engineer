# Tokenization and context

> Trace text into token IDs and understand context limits.

## In one line

Trace text into token IDs and understand context limits.

## Real-life analogy

A text writer repeatedly chooses the next piece of text using the context so far.

## Why it exists

A model answers a question about a short passage. Track prompt tokens, generated tokens, cache use and the effect of a longer context.

## How it works

### 1. Text

Start with a prompt containing ordinary and unusual words.

### 2. Tokenize

The tokenizer splits text into vocabulary units and maps them to IDs.

### 3. Budget

Count input and generated tokens against the context window.

### 4. Decode

Convert generated token IDs back into text.

## Small example

This character counter is only a toy budget illustration, not a model tokenizer.

```python
text = 'Vector search helps.'
print('Characters:', len(text))
print('Words:', len(text.split()))
# Use the selected model's tokenizer for real token counts.
```

## Real project use

A model answers a question about a short passage. Track prompt tokens, generated tokens, cache use and the effect of a longer context.

### Try it

Use the Tokenization and context workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: A token is not always a word and tokenizers differ by model.

## Common mistakes

- A token is not always a word and tokenizers differ by model.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Tokenize stage in Tokenization and context?</summary>

The tokenizer splits text into vocabulary units and maps them to IDs.

</details>

<details><summary>What happens at the Budget stage in Tokenization and context?</summary>

Count input and generated tokens against the context window.

</details>

<details><summary>What happens at the Decode stage in Tokenization and context?</summary>

Convert generated token IDs back into text.

</details>

## Quick revision

- **Text:** Start with a prompt containing ordinary and unusual words.
- **Tokenize:** The tokenizer splits text into vocabulary units and maps them to IDs.
- **Budget:** Count input and generated tokens against the context window.
- **Decode:** Convert generated token IDs back into text.
- **Pitfall:** A token is not always a word and tokenizers differ by model.
