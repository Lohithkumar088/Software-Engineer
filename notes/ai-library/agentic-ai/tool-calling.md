# Tool calling

> Connect model requests to validated application actions.

## In one line

Connect model requests to validated application actions.

## Real-life analogy

A coordinator assigns tasks to specialists and checks their results.

## Why it exists

A support assistant can read approved articles and propose a ticket update. Limit its tools, record decisions and require approval for changes.

## How it works

### 1. Describe

Provide a typed schema for each available tool.

### 2. Request

The model proposes a tool and arguments.

### 3. Validate

Check arguments and authorization before execution.

### 4. Return

Send the tool result back for the next model step.

## Small example

Trace Describe → Request → Validate → Return using the scenario below. Identify the input and output of each stage.

## Real project use

A support assistant can read approved articles and propose a ticket update. Limit its tools, record decisions and require approval for changes.

### Try it

Use the Tool calling workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Never execute arbitrary model generated commands without review.

## Common mistakes

- Never execute arbitrary model generated commands without review.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Request stage in Tool calling?</summary>

The model proposes a tool and arguments.

</details>

<details><summary>What happens at the Validate stage in Tool calling?</summary>

Check arguments and authorization before execution.

</details>

<details><summary>What happens at the Return stage in Tool calling?</summary>

Send the tool result back for the next model step.

</details>

## Quick revision

- **Describe:** Provide a typed schema for each available tool.
- **Request:** The model proposes a tool and arguments.
- **Validate:** Check arguments and authorization before execution.
- **Return:** Send the tool result back for the next model step.
- **Pitfall:** Never execute arbitrary model generated commands without review.
