# Model quantization

> Reduce weight precision and measure quality tradeoffs.

## In one line

Reduce weight precision and measure quality tradeoffs.

## Real-life analogy

A text writer repeatedly chooses the next piece of text using the context so far.

## Why it exists

A model answers a question about a short passage. Track prompt tokens, generated tokens, cache use and the effect of a longer context.

## How it works

### 1. Start

Choose a base model and a representative evaluation set.

### 2. Quantize

Represent weights with fewer bits using a suitable method.

### 3. Run

Load the quantized artifact on supported hardware.

### 4. Compare

Measure memory, speed and task quality against the original.

### Deeper explanation

A rough weight estimate is parameters times bits per weight divided by eight. Metadata, activations and KV cache add overhead. Quantization methods may use mixed precision and different kernels.

**Practice check:** Seven billion weights at four bits require about 3.5 decimal GB before overhead; at sixteen bits they require about 14 GB.

## Small example

Trace Start → Quantize → Run → Compare using the scenario below. Identify the input and output of each stage.

## Real project use

A model answers a question about a short passage. Track prompt tokens, generated tokens, cache use and the effect of a longer context.

### Try it

Use the Model quantization workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Lower precision can reduce accuracy and not every device runs it faster.

## Common mistakes

- Lower precision can reduce accuracy and not every device runs it faster.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Quantize stage in Model quantization?</summary>

Represent weights with fewer bits using a suitable method.

</details>

<details><summary>What happens at the Run stage in Model quantization?</summary>

Load the quantized artifact on supported hardware.

</details>

<details><summary>What happens at the Compare stage in Model quantization?</summary>

Measure memory, speed and task quality against the original.

</details>

## Quick revision

- **Start:** Choose a base model and a representative evaluation set.
- **Quantize:** Represent weights with fewer bits using a suitable method.
- **Run:** Load the quantized artifact on supported hardware.
- **Compare:** Measure memory, speed and task quality against the original.
- **Pitfall:** Lower precision can reduce accuracy and not every device runs it faster.
