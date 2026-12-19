# Decoding strategies

> Compare greedy decoding, sampling and speculative decoding.

## In one line

Compare greedy decoding, sampling and speculative decoding.

## Real-life analogy

A text writer repeatedly chooses the next piece of text using the context so far.

## Why it exists

A model answers a question about a short passage. Track prompt tokens, generated tokens, cache use and the effect of a longer context.

## How it works

### 1. Score

Compute next token logits for the current context.

### 2. Choose

Greedy decoding selects the highest score while sampling draws from a distribution.

### 3. Draft

A speculative decoder proposes tokens with a smaller draft model.

### 4. Verify

The target model verifies proposals using a compatible acceptance rule.

## Small example

Trace Score → Choose → Draft → Verify using the scenario below. Identify the input and output of each stage.

## Real project use

A model answers a question about a short passage. Track prompt tokens, generated tokens, cache use and the effect of a longer context.

### Try it

Use the Decoding strategies workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Speculation only helps when enough draft tokens are accepted.

## Common mistakes

- Speculation only helps when enough draft tokens are accepted.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Choose stage in Decoding strategies?</summary>

Greedy decoding selects the highest score while sampling draws from a distribution.

</details>

<details><summary>What happens at the Draft stage in Decoding strategies?</summary>

A speculative decoder proposes tokens with a smaller draft model.

</details>

<details><summary>What happens at the Verify stage in Decoding strategies?</summary>

The target model verifies proposals using a compatible acceptance rule.

</details>

## Quick revision

- **Score:** Compute next token logits for the current context.
- **Choose:** Greedy decoding selects the highest score while sampling draws from a distribution.
- **Draft:** A speculative decoder proposes tokens with a smaller draft model.
- **Verify:** The target model verifies proposals using a compatible acceptance rule.
- **Pitfall:** Speculation only helps when enough draft tokens are accepted.
