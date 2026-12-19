# Tracing AI workflows

> Follow a request across retrieval, model and tool calls.

## In one line

Follow a request across retrieval, model and tool calls.

## How it works

### 1. Start

Assign a trace ID to the incoming request.

### 2. Span

Record timing and status for each retrieval and model call.

### 3. Link

Propagate trace context across asynchronous work.

### 4. Review

Inspect bottlenecks and errors with sensitive fields redacted.

## Worked scenario

A support assistant can read approved articles and propose a ticket update. Limit its tools, record decisions and require approval for changes.

For this lesson, trace the scenario through Start → Span → Link → Review. Identify the input and output of each stage.

## Watch out

Full prompt logging can expose private information.

## Try it

Use the Tracing AI workflows workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: Full prompt logging can expose private information.

## Quick revision

- **Start:** Assign a trace ID to the incoming request.
- **Span:** Record timing and status for each retrieval and model call.
- **Link:** Propagate trace context across asynchronous work.
- **Review:** Inspect bottlenecks and errors with sensitive fields redacted.
- **Pitfall:** Full prompt logging can expose private information.

## Interview questions

<details><summary>What happens at the Span stage in Tracing AI workflows?</summary>

Record timing and status for each retrieval and model call.

</details>

<details><summary>What happens at the Link stage in Tracing AI workflows?</summary>

Propagate trace context across asynchronous work.

</details>

<details><summary>What happens at the Review stage in Tracing AI workflows?</summary>

Inspect bottlenecks and errors with sensitive fields redacted.

</details>
