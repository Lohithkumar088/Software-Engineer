# Time Complexity and Big O

> **Level:** Beginner · Learn to estimate how an algorithm's work grows as the input grows.

## In one line

Time complexity describes how the number of operations grows with input size, usually written using Big O.

## Real-life analogy

Looking for a name in an unsorted attendance sheet may require checking every name. In a sorted sheet, you can repeatedly discard half the remaining names. The second approach grows much more slowly.

## Why it exists

Two programs can give the same answer but behave very differently on a million items. Complexity helps compare their growth without relying on a particular computer or clock time. Define what **n** represents before analyzing the code.

## How it works

Follow the diagram from the input to the final growth estimate.

1. **Define input:** Let n be the number of elements in the array.
2. **Count work:** Count the operations in the loop or recursive calls.
3. **Find growth:** Keep the term that grows fastest as n increases.
4. **Compare:** State the bound and whether it describes the worst, average or best case.

## Small example

This linear search checks at most n items. The worst case is O(n); the best case is O(1) if the first item matches.

```java
static int linearSearch(int[] a, int target) {
    for (int i = 0; i < a.length; i++) {
        if (a[i] == target) return i;
    }
    return -1;
}
```

| Growth | Typical example | When n doubles |
|---|---|---|
| O(1) | Read an array element by index | Similar work |
| O(log n) | Binary search on a sorted array | About one more comparison |
| O(n) | Scan an array | About twice the work |
| O(n log n) | Merge sort | Slightly more than twice |
| O(n²) | Compare every pair | About four times the work |
| O(2ⁿ) | Enumerate all subsets | About twice as many subsets |

## Hands-on: count operations

For n = 4, a full scan checks 4 elements. Two independent loops of length 4 perform 16 iterations. A loop that halves its remaining range takes logarithmically many iterations.

```java
static int countHalvings(int n) {
    int count = 0;
    while (n > 1) {
        n /= 2;
        count++;
    }
    return count;
}
```

## Real project use

For a search endpoint, a full scan grows linearly with the number of records. A binary search can reduce comparisons on an already sorted array; maintaining that ordering also has a cost. Measure actual latency separately.

## Common mistakes

- Adding sequential loops gives O(n) + O(n) = O(n), not O(n²).
- Nested loops are not always quadratic: count how often the inner loop actually runs.
- Big O is an asymptotic upper bound. Theta describes a tight bound; Omega describes a lower bound. Specify the case being analyzed.
- Hash map operations are usually expected O(1), not guaranteed constant time in every implementation or input.

## Interview corner

<details><summary>Why drop constants and lower order terms?</summary>
For large n, n² dominates 3n + 10. The tight growth class is Θ(n²), and O(n²) is also a valid upper bound. Constants still matter for real performance.
</details>

<details><summary>What makes binary search logarithmic?</summary>
Each comparison removes about half the remaining search range. On a sorted array, after k halvings the range is roughly n / 2ᵏ.
</details>

## Quick revision

- Define n, count repeated work, then identify the dominant term.
- State the case and assumptions, including sorting or expected hash performance.
- Compare time with auxiliary space before choosing an approach.
