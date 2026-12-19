# Transformer architecture

> Follow embeddings through a transformer block.

## In one line

Follow embeddings through a transformer block.

## How it works

### 1. Embed

Map tokens to vectors and include positional information.

### 2. Attend

Use multihead attention to mix information across allowed positions.

### 3. Feed forward

Apply the positionwise network with residual connections and normalization.

### 4. Predict

Project the final representation to vocabulary logits for next token training.

## Deeper explanation

A decoder block combines masked self attention with a positionwise feed forward network. Residual paths and normalization help training. The final projection produces logits over the vocabulary.

## Practice check

For a sequence of four tokens, the third decoder position can attend to positions 1, 2 and 3 but not 4.

## Worked scenario

An image classifier distinguishes bicycles from cars. Trace pixel tensors through learned filters and compare predictions with labels on unseen images.

For this lesson, trace the scenario through Embed → Attend → Feed forward → Predict. Identify the input and output of each stage.

## Watch out

Decoder masks prevent access to future tokens during training.

## Try it

Use the Transformer architecture workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Decoder masks prevent access to future tokens during training.

## Quick revision

- **Embed:** Map tokens to vectors and include positional information.
- **Attend:** Use multihead attention to mix information across allowed positions.
- **Feed forward:** Apply the positionwise network with residual connections and normalization.
- **Predict:** Project the final representation to vocabulary logits for next token training.
- **Pitfall:** Decoder masks prevent access to future tokens during training.

## Interview questions

<details><summary>What happens at the Attend stage in Transformer architecture?</summary>

Use multihead attention to mix information across allowed positions.

</details>

<details><summary>What happens at the Feed forward stage in Transformer architecture?</summary>

Apply the positionwise network with residual connections and normalization.

</details>

<details><summary>What happens at the Predict stage in Transformer architecture?</summary>

Project the final representation to vocabulary logits for next token training.

</details>
