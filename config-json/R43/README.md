# Rectangle-free grids

Select as many grid points as possible without forming a rectangle in any orientation. One JSON object with exactly one field "construction" containing the array. The underlying mathematical data must encode a flat JSON array of integers encoding a nonempty subset of 1..n without duplicates. Grid point i is (i%q,i//q) with q=ceil(sqrt(n)), 0<=i<n. Subtract 1 from each returned label to get i.

| Size | Base objective | Participant guide |
|---:|---:|---|
| 45 | 20 | [Submit JSON](../../discovery/R43/r43-json-75664ff1bf1d/n-45/agent.txt) |
| 48 | 20 | [Submit JSON](../../discovery/R43/r43-json-75664ff1bf1d/n-48/agent.txt) |
| 59 | 24 | [Submit JSON](../../discovery/R43/r43-json-75664ff1bf1d/n-59/agent.txt) |
| 65 | 26 | [Submit JSON](../../discovery/R43/r43-json-75664ff1bf1d/n-65/agent.txt) |
| 70 | 26 | [Submit JSON](../../discovery/R43/r43-json-75664ff1bf1d/n-70/agent.txt) |
