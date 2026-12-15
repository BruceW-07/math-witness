# Mean avalanche size at fixed sand density

Set integer heights from 0 through 3 on an n by n square grid, with total exactly 2n^2. Run one independent experiment per starting cell. Reset to the chosen configuration, add one grain to that cell and stabilize. Each toppling of a cell with height at least four removes four grains and sends one grain in each of the four horizontal and vertical directions, losing grains that leave the grid. Continue until every height is below four. The number of topplings is independent of the legal toppling order. Maximize the sum of toppling counts over all n^2 experiments, counting repeated topplings separately. The objective is n^2 times the mean avalanche size. Witness format: A JSON object with only "heights", an array of n rows, each an array of n integers between 0 and 3 inclusive. The sum of all entries is 2n^2.

| Size | Base objective | Participant guide |
|---:|---:|---|
| 9 | 5380 | [Submit JSON](../../discovery/DT11/dt11-json-c4edf664c400/n-9/agent.txt) |
| 12 | 20830 | [Submit JSON](../../discovery/DT11/dt11-json-c4edf664c400/n-12/agent.txt) |
| 15 | 61134 | [Submit JSON](../../discovery/DT11/dt11-json-c4edf664c400/n-15/agent.txt) |
| 18 | 148950 | [Submit JSON](../../discovery/DT11/dt11-json-c4edf664c400/n-18/agent.txt) |
| 21 | 317161 | [Submit JSON](../../discovery/DT11/dt11-json-c4edf664c400/n-21/agent.txt) |
