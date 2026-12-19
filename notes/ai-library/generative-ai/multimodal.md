# Multimodal generation

> Combine text with images or other supported inputs.

## In one line

Combine text with images or other supported inputs.

## How it works

### 1. Accept

Check the model's supported input types and size limits.

### 2. Encode

Use the model's modality encoder to create representations.

### 3. Generate

Condition the output on the combined context.

### 4. Verify

Check outputs against the source image or audio and evaluate errors.

## Worked scenario

A support application drafts a short answer from a product question. Check factual claims, output format and escalation behavior before showing the draft.

For this lesson, trace the scenario through Accept → Encode → Generate → Verify. Identify the input and output of each stage.

## Watch out

A model may miss small text or spatial details.

## Try it

Use the Multimodal generation workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: A model may miss small text or spatial details.

## Quick revision

- **Accept:** Check the model's supported input types and size limits.
- **Encode:** Use the model's modality encoder to create representations.
- **Generate:** Condition the output on the combined context.
- **Verify:** Check outputs against the source image or audio and evaluate errors.
- **Pitfall:** A model may miss small text or spatial details.

## Interview questions

<details><summary>What happens at the Encode stage in Multimodal generation?</summary>

Use the model's modality encoder to create representations.

</details>

<details><summary>What happens at the Generate stage in Multimodal generation?</summary>

Condition the output on the combined context.

</details>

<details><summary>What happens at the Verify stage in Multimodal generation?</summary>

Check outputs against the source image or audio and evaluate errors.

</details>
