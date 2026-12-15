# Two-token mixing by fair lazy swaps

There are n positions 0 through n−1 and two indistinguishable tokens occupying two different positions. Fix a sequence of exactly m=2n+1 unordered pairs of distinct positions. At each step, independently swap the contents of that pair or do nothing with equal probability. For unordered two-element sets A and B, let C(A,B) be the number of the 2^m coin strings that take A to B. Minimize the sum of C(A,B)^2 over all ordered choices of initial set A and final set B. Include every possible initial set. Witness format: Exactly {"pairs":[[i,j],...]}, m pairs in execution order. Use integer indices 0<=i<j<n. The same pair may recur.

| Size | Base objective | Participant guide |
|---:|---:|---|
| 6 | 67603200 | [Submit JSON](../../discovery/MK01/mk01-json-de5250c816c9/n-6/agent.txt) |
| 7 | 1086914560 | [Submit JSON](../../discovery/MK01/mk01-json-de5250c816c9/n-7/agent.txt) |
| 9 | 284004712448 | [Submit JSON](../../discovery/MK01/mk01-json-de5250c816c9/n-9/agent.txt) |
| 11 | 75858786123776 | [Submit JSON](../../discovery/MK01/mk01-json-de5250c816c9/n-11/agent.txt) |
| 13 | 20387419480129536 | [Submit JSON](../../discovery/MK01/mk01-json-de5250c816c9/n-13/agent.txt) |
