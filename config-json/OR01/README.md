# Balancing two lags of a round robin

Schedule n teams numbered 0 through n−1 in a single round robin. Every team plays once per round and meets every other team exactly once. Read the n−1 rounds cyclically. For t in {1,2}, let C_t(i,j) count pairs (team u, round r) for which u faces i in round r and j in round r+t modulo n−1. Minimize the sum of C_t(i,j)^2 over t=1,2 and all ordered pairs i,j. Keep the two lag counts separate. Witness format: Exactly {"rounds":[...]}, n−1 arrays each of length n. Entry u of row r is team u's opponent in round r. All indices and opponent labels start at 0. Each row is a fixed-point-free involution.

| Size | Base objective | Participant guide |
|---:|---:|---|
| 18 | 808 | [Submit JSON](../../discovery/OR01/or01-json-60e2419a61be/n-18/agent.txt) |
| 22 | 1008 | [Submit JSON](../../discovery/OR01/or01-json-60e2419a61be/n-22/agent.txt) |
| 28 | 1728 | [Submit JSON](../../discovery/OR01/or01-json-60e2419a61be/n-28/agent.txt) |
| 40 | 3642 | [Submit JSON](../../discovery/OR01/or01-json-60e2419a61be/n-40/agent.txt) |
| 52 | 6202 | [Submit JSON](../../discovery/OR01/or01-json-60e2419a61be/n-52/agent.txt) |
