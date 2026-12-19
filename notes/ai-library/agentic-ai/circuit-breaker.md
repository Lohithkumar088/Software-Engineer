# Circuit breakers for AI tools

> Limit repeated calls to an unhealthy dependency.

## In one line

Limit repeated calls to an unhealthy dependency.

## Real-life analogy

A coordinator assigns tasks to specialists and checks their results.

## Why it exists

A support assistant can read approved articles and propose a ticket update. Limit its tools, record decisions and require approval for changes.

## How it works

### 1. Observe

Count recent failures and timeouts for the dependency.

### 2. Open

Temporarily reject calls after a configured failure threshold.

### 3. Probe

After a cooldown allow a limited recovery probe.

### 4. Recover

Close the circuit after recovery or reopen on failure.

## Small example

Trace Observe → Open → Probe → Recover using the scenario below. Identify the input and output of each stage.

## Real project use

A support assistant can read approved articles and propose a ticket update. Limit its tools, record decisions and require approval for changes.

### Try it

Use the Circuit breakers for AI tools workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: A circuit breaker does not replace timeouts and bounded retries.

## Common mistakes

- A circuit breaker does not replace timeouts and bounded retries.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Open stage in Circuit breakers for AI tools?</summary>

Temporarily reject calls after a configured failure threshold.

</details>

<details><summary>What happens at the Probe stage in Circuit breakers for AI tools?</summary>

After a cooldown allow a limited recovery probe.

</details>

<details><summary>What happens at the Recover stage in Circuit breakers for AI tools?</summary>

Close the circuit after recovery or reopen on failure.

</details>

## Quick revision

- **Observe:** Count recent failures and timeouts for the dependency.
- **Open:** Temporarily reject calls after a configured failure threshold.
- **Probe:** After a cooldown allow a limited recovery probe.
- **Recover:** Close the circuit after recovery or reopen on failure.
- **Pitfall:** A circuit breaker does not replace timeouts and bounded retries.
