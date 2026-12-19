# Model Context Protocol

> Understand the roles in a tool integration protocol.

## In one line

Understand the roles in a tool integration protocol.

## Real-life analogy

A coordinator assigns tasks to specialists and checks their results.

## Why it exists

A support assistant can read approved articles and propose a ticket update. Limit its tools, record decisions and require approval for changes.

## How it works

### 1. Connect

A host establishes a client connection to an MCP server.

### 2. Discover

The client lists available tools or resources.

### 3. Call

The host authorizes a selected tool call and passes validated arguments.

### 4. Result

The server returns structured results for the host to inspect.

## Small example

Trace Connect → Discover → Call → Result using the scenario below. Identify the input and output of each stage.

## Real project use

A support assistant can read approved articles and propose a ticket update. Limit its tools, record decisions and require approval for changes.

### Try it

Use the Model Context Protocol workflow above to sketch a small example. Write down the input and the expected output at each stage. Then explain how this pitfall would change the result: A protocol connection does not automatically make a server trustworthy.

## Common mistakes

- A protocol connection does not automatically make a server trustworthy.
- Skipping the input assumptions makes the result hard to interpret.
- Checking only a successful example can hide failure cases.

## Interview corner

<details><summary>What happens at the Discover stage in Model Context Protocol?</summary>

The client lists available tools or resources.

</details>

<details><summary>What happens at the Call stage in Model Context Protocol?</summary>

The host authorizes a selected tool call and passes validated arguments.

</details>

<details><summary>What happens at the Result stage in Model Context Protocol?</summary>

The server returns structured results for the host to inspect.

</details>

## Quick revision

- **Connect:** A host establishes a client connection to an MCP server.
- **Discover:** The client lists available tools or resources.
- **Call:** The host authorizes a selected tool call and passes validated arguments.
- **Result:** The server returns structured results for the host to inspect.
- **Pitfall:** A protocol connection does not automatically make a server trustworthy.
