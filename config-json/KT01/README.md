# Knot determinants of seven-strand braids

Write a word of length n on generators 1 through 6 of a seven-strand braid, with positive crossings for odd indices and negative for even indices. Apply each index i in order as an adjacent swap of positions i and i+1 on [1,...,7]. Require the resulting permutation to be a single seven-cycle, so the closure is a knot. Independently start B at the 7 by 7 identity. For each letter i replace rows u,v at positions i,i+1 simultaneously by (2u−v,u) if i is odd and (v,2v−u) otherwise. Delete row 7 and column 7 of I−B. Maximize the absolute determinant of this 6 by 6 integer matrix. Witness format: Exactly {"word":[...]}, n integers in 1 through 6. Positions use one-based indices.

| Size | Base objective | Participant guide |
|---:|---:|---|
| 18 | 8281 | [Submit JSON](../../discovery/KT01/kt01-json-eab039755c0f/n-18/agent.txt) |
| 24 | 292469 | [Submit JSON](../../discovery/KT01/kt01-json-eab039755c0f/n-24/agent.txt) |
| 32 | 31143913 | [Submit JSON](../../discovery/KT01/kt01-json-eab039755c0f/n-32/agent.txt) |
| 42 | 9558774113 | [Submit JSON](../../discovery/KT01/kt01-json-eab039755c0f/n-42/agent.txt) |
| 54 | 8829760372745 | [Submit JSON](../../discovery/KT01/kt01-json-eab039755c0f/n-54/agent.txt) |
