# Preference domains from wiring diagrams

Start with the list [0,1,...,n−1]. Perform exactly n(n−1)/2 swaps of adjacent entries to obtain the reverse list. Collect the set F of all unordered prefix sets from all lists visited, including the initial and final lists and all prefix lengths from 0 through n. Maximize the number of permutations of 0,...,n−1 whose every prefix set belongs to F. Count each permutation once. Equivalently count paths from the empty set to the full set adding one element at a time inside F. Witness format: Exactly {"swaps":[...]}, an array of n(n−1)/2 integers. Each i from 0 to n−2 swaps positions i and i+1, numbered from zero.

| Size | Base objective | Participant guide |
|---:|---:|---|
| 13 | 10840 | [Submit JSON](../../discovery/SC01/sc01-json-50d9977f6a6b/n-13/agent.txt) |
| 21 | 4443896 | [Submit JSON](../../discovery/SC01/sc01-json-50d9977f6a6b/n-21/agent.txt) |
| 31 | 6800042704 | [Submit JSON](../../discovery/SC01/sc01-json-50d9977f6a6b/n-31/agent.txt) |
| 42 | 23304776766014 | [Submit JSON](../../discovery/SC01/sc01-json-50d9977f6a6b/n-42/agent.txt) |
| 53 | 72368446097188396 | [Submit JSON](../../discovery/SC01/sc01-json-50d9977f6a6b/n-53/agent.txt) |
