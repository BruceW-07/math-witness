# Diameter of the noncrossing partition lattice

A partition of positions 0,...,n-1 is encoded by block labels in position order, starting at 0 and numbering blocks consecutively by first appearance. Retain exactly those words with no four positions i<j<k<l carrying a,b,a,b respectively for any two unequal labels a,b. Sort the retained words lexicographically, assigning IDs from 0. Choose two permutations of all IDs. In each order, whenever two distinct partitions P,Q satisfy that each block of P is contained in some block of Q, P must appear before Q. Maximize the number of unordered pairs of IDs whose relative order differs between the two permutations. Witness format: A JSON object with only "orders", an array of two integer arrays. Each must list all IDs from 0 to binom(2n,n)/(n+1)-1 exactly once, in the chosen order from first to last.

| Size | Base objective | Participant guide |
|---:|---:|---|
| 6 | 5157 | [Submit JSON](../../discovery/DT07/dt07-json-b8b2dbb58893/n-6/agent.txt) |
| 7 | 57697 | [Submit JSON](../../discovery/DT07/dt07-json-b8b2dbb58893/n-7/agent.txt) |
| 8 | 663093 | [Submit JSON](../../discovery/DT07/dt07-json-b8b2dbb58893/n-8/agent.txt) |
| 9 | 7888179 | [Submit JSON](../../discovery/DT07/dt07-json-b8b2dbb58893/n-9/agent.txt) |
| 10 | 95339333 | [Submit JSON](../../discovery/DT07/dt07-json-b8b2dbb58893/n-10/agent.txt) |
