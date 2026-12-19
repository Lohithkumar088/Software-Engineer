# Space Complexity

> **Level:** Beginner · Count the extra memory used by an algorithm, including temporary structures and recursive calls.

## In one line

Space complexity describes how memory use grows with input size; auxiliary space counts the extra working memory beyond the input.

## Real-life analogy

Sorting a stack of papers in place needs little extra desk space. Making a second sorted stack needs room for every paper. Both approaches may take similar time but use different amounts of space.

## Why it exists

An algorithm that is fast on small inputs may exhaust memory on large ones. Decide whether you are counting input, output and temporary storage, and state the convention.

## How it works

Follow the memory accounting steps in the diagram.

1. **Define input:** Let n be the number of elements.
2. **Count variables:** A fixed number of counters uses O(1) auxiliary space.
3. **Count structures:** A new array of n elements uses O(n) extra space.
4. **Count calls:** Recursive calls occupy stack frames; peak depth matters.
5. **Report peak:** State the maximum live extra memory and describe output separately.

## Small example

Summing an array uses one accumulator and an index. It takes O(n) time and O(1) auxiliary space, excluding the input array.

```java
static long sum(int[] a) {
    long total = 0;
    for (int value : a) total += value;
    return total;
}
```

Copying the array takes O(n) time and O(n) extra space because the new array holds n elements.

```java
static int[] copy(int[] a) {
    int[] result = new int[a.length];
    for (int i = 0; i < a.length; i++) result[i] = a[i];
    return result;
}
```

## Hands-on: compare memory

| Approach | Time | Auxiliary space |
|---|---|---|
| Scan for a maximum | O(n) | O(1) |
| Copy n elements | O(n) | O(n) for the returned array |
| Store an n by n grid | O(n²) to fill | O(n²) |
| Recursive tree traversal | O(n) | O(h) stack, for height h |

For a balanced tree h is O(log n); for a chain h is O(n). If output storage is excluded from auxiliary space, the copy example uses O(1) working space plus O(n) output space. Always say which convention you use.

## Real project use

When processing a large file, streaming one record at a time can avoid loading the entire file into memory. Buffers and accumulated results still count toward peak memory.

## Common mistakes

- Ignoring the call stack in recursive solutions.
- Counting all calls as simultaneous; count the maximum live stack depth.
- Assuming in-place means no memory at all: a fixed number of variables still uses O(1) space.
- Forgetting the output or a hash map when explaining memory tradeoffs.

## Interview corner

<details><summary>Is recursive binary search O(1) space?</summary>
An iterative version uses O(1) auxiliary space. A typical recursive version uses O(log n) stack space because it has logarithmically many active calls.
</details>

<details><summary>Why use a hash map if it needs more memory?</summary>
For Two Sum, a hash map can reduce expected time from O(n²) to O(n), using O(n) extra space. The tradeoff depends on input size and memory limits.
</details>

## Quick revision

- Count peak live memory, including collections and stack frames.
- Distinguish input, auxiliary memory and returned output.
- State both time and space, plus the assumptions behind each.
