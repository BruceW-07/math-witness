# Circular crossings of the Johnson graph

Take all 3-subsets of {0,...,n-1}, numbered from 0 in lexicographic order of their increasing triples. Join two vertices when their triples share exactly two elements. Choose a cyclic order of the vertices and draw every edge as a chord of a circle. Minimize the number of unordered pairs of edges whose four distinct endpoints alternate in this order. Count each pair separately even if multiple chords meet at one point. Witness format: A JSON object with only "order", a permutation of the integer vertex IDs 0,...,binom(n,3)-1, listed around the circle.

| Size | Base objective | Participant guide |
|---:|---:|---|
| 8 | 12820 | [Submit JSON](../../discovery/DT02/dt02-json-3bdee39da837/n-8/agent.txt) |
| 10 | 105420 | [Submit JSON](../../discovery/DT02/dt02-json-3bdee39da837/n-10/agent.txt) |
| 12 | 541110 | [Submit JSON](../../discovery/DT02/dt02-json-3bdee39da837/n-12/agent.txt) |
| 14 | 2074869 | [Submit JSON](../../discovery/DT02/dt02-json-3bdee39da837/n-14/agent.txt) |
| 16 | 6511475 | [Submit JSON](../../discovery/DT02/dt02-json-3bdee39da837/n-16/agent.txt) |
