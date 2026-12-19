# Decoding strategies

> Compare greedy decoding, sampling and speculative decoding.

## In one line

Compare greedy decoding, sampling and speculative decoding.

## How it works

### 1. Score

Compute next token logits for the current context.

### 2. Choose

Greedy decoding selects the highest score while sampling draws from a distribution.

### 3. Draft

A speculative decoder proposes tokens with a smaller draft model.

### 4. Verify

The target model verifies proposals using a compatible acceptance rule.

## Worked scenario

A model answers a question about a short passage. Track prompt tokens, generated tokens, cache use and the effect of a longer context.

For this lesson, trace the scenario through Score → Choose → Draft → Verify. Identify the input and output of each stage.

## Watch out

Speculation only helps when enough draft tokens are accepted.

## Try it

Use the Decoding strategies workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Speculation only helps when enough draft tokens are accepted.

## Quick revision

- **Score:** Compute next token logits for the current context.
- **Choose:** Greedy decoding selects the highest score while sampling draws from a distribution.
- **Draft:** A speculative decoder proposes tokens with a smaller draft model.
- **Verify:** The target model verifies proposals using a compatible acceptance rule.
- **Pitfall:** Speculation only helps when enough draft tokens are accepted.

## Interview questions

<details><summary>What happens at the Choose stage in Decoding strategies?</summary>

Greedy decoding selects the highest score while sampling draws from a distribution.

</details>

<details><summary>What happens at the Draft stage in Decoding strategies?</summary>

A speculative decoder proposes tokens with a smaller draft model.

</details>

<details><summary>What happens at the Verify stage in Decoding strategies?</summary>

The target model verifies proposals using a compatible acceptance rule.

</details>
