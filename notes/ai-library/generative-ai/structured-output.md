# Structured outputs

> Turn model responses into validated application data.

## In one line

Turn model responses into validated application data.

## How it works

### 1. Schema

Define required fields and acceptable values.

### 2. Request

Ask the model for output matching the schema using supported features.

### 3. Validate

Parse and validate the result in application code.

### 4. Handle

Retry within limits or return a clear failure.

## Worked scenario

A support application drafts a short answer from a product question. Check factual claims, output format and escalation behavior before showing the draft.

For this lesson, trace the scenario through Schema → Request → Validate → Handle. Identify the input and output of each stage.

## Small example

Parse a small JSON response and validate a field before using it.

```python
import json
raw = '{"priority": "high"}'
obj = json.loads(raw)
if obj.get('priority') not in {'low', 'medium', 'high'}:
    raise ValueError('Invalid priority')
print(obj['priority'])
```

## Watch out

Valid JSON can still contain incorrect field values.

## Try it

Use the Structured outputs workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Valid JSON can still contain incorrect field values.

## Quick revision

- **Schema:** Define required fields and acceptable values.
- **Request:** Ask the model for output matching the schema using supported features.
- **Validate:** Parse and validate the result in application code.
- **Handle:** Retry within limits or return a clear failure.
- **Pitfall:** Valid JSON can still contain incorrect field values.

## Interview questions

<details><summary>What happens at the Request stage in Structured outputs?</summary>

Ask the model for output matching the schema using supported features.

</details>

<details><summary>What happens at the Validate stage in Structured outputs?</summary>

Parse and validate the result in application code.

</details>

<details><summary>What happens at the Handle stage in Structured outputs?</summary>

Retry within limits or return a clear failure.

</details>
