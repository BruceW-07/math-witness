# Sorting with a comparator deficit

Construct a fixed sequence of compare-exchange gates on n wires numbered 0 through n−1. Gate (i,j), i<j, puts the smaller value on i and the larger on j. The allowed lengths for n=9,11,13,15,17 are exactly 22,30,38,47,56 respectively. Maximize the number of the 2^n binary input vectors whose final values are in nondecreasing order from wire 0 to wire n−1. Each input counts once. Witness format: Exactly {"pairs":[[i,j],...]}, one ordered list of the required length. Indices are integers with 0<=i<j<n. Repetitions are allowed.

| Size | Base objective | Participant guide |
|---:|---:|---|
| 9 | 504 | [Submit JSON](../../discovery/CN01/cn01-json-a0da7d49943e/n-9/agent.txt) |
| 11 | 2020 | [Submit JSON](../../discovery/CN01/cn01-json-a0da7d49943e/n-11/agent.txt) |
| 13 | 8028 | [Submit JSON](../../discovery/CN01/cn01-json-a0da7d49943e/n-13/agent.txt) |
| 15 | 32153 | [Submit JSON](../../discovery/CN01/cn01-json-a0da7d49943e/n-15/agent.txt) |
| 17 | 127648 | [Submit JSON](../../discovery/CN01/cn01-json-a0da7d49943e/n-17/agent.txt) |
