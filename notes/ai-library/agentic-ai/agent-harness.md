# Agent harnesses and loops

> Build a controlled execution loop around a model.

## In one line

Build a controlled execution loop around a model.

## How it works

### 1. Configure

Set instructions, tools, context and budgets in the harness.

### 2. Act

Ask the model for a next action and validate it.

### 3. Observe

Record results and decide whether another step is needed.

### 4. Finish

Stop on completion, failure or budget exhaustion.

## Worked scenario

A support assistant can read approved articles and propose a ticket update. Limit its tools, record decisions and require approval for changes.

For this lesson, trace the scenario through Configure → Act → Observe → Finish. Identify the input and output of each stage.

## Small example

A bounded loop with a simple deterministic action as a stand in for a model.

```python
pending = ['draft', 'review']
for step in range(4):
    if not pending:
        break
    print('Action:', pending.pop(0))
else:
    print('Step budget reached')
```

## Watch out

Repeated actions can create loops and unexpected costs.

## Try it

Use the Agent harnesses and loops workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Repeated actions can create loops and unexpected costs.

## Quick revision

- **Configure:** Set instructions, tools, context and budgets in the harness.
- **Act:** Ask the model for a next action and validate it.
- **Observe:** Record results and decide whether another step is needed.
- **Finish:** Stop on completion, failure or budget exhaustion.
- **Pitfall:** Repeated actions can create loops and unexpected costs.

## Interview questions

<details><summary>What happens at the Act stage in Agent harnesses and loops?</summary>

Ask the model for a next action and validate it.

</details>

<details><summary>What happens at the Observe stage in Agent harnesses and loops?</summary>

Record results and decide whether another step is needed.

</details>

<details><summary>What happens at the Finish stage in Agent harnesses and loops?</summary>

Stop on completion, failure or budget exhaustion.

</details>
