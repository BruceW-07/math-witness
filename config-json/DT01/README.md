# Torsion in simplicial 2-trees

Start with all edges of the complete graph on vertices 0,...,n-1. Choose exactly (n-1)(n-2)/2 distinct triangular faces. Form the square integer matrix B with one column per triangle [i,j,k], i<j<k. Its column is e(j,k) - e(i,k) + e(i,j), where e(u,v) is the unit vector of row (u,v) for 1 <= u < v < n and e(0,v)=0. Require det(B) nonzero. Maximize |det(B)|, the order of the finite first integral homology group. Witness format: A JSON object with only "triangles", an array of exactly (n-1)(n-2)/2 distinct length-three arrays of strictly increasing integer vertex labels in 0,...,n-1.

| Size | Base objective | Participant guide |
|---:|---:|---|
| 12 | 291 | [Submit JSON](../../discovery/DT01/dt01-json-381be6a71a3c/n-12/agent.txt) |
| 14 | 4360 | [Submit JSON](../../discovery/DT01/dt01-json-381be6a71a3c/n-14/agent.txt) |
| 16 | 113664 | [Submit JSON](../../discovery/DT01/dt01-json-381be6a71a3c/n-16/agent.txt) |
| 18 | 11314080 | [Submit JSON](../../discovery/DT01/dt01-json-381be6a71a3c/n-18/agent.txt) |
| 20 | 725713119 | [Submit JSON](../../discovery/DT01/dt01-json-381be6a71a3c/n-20/agent.txt) |
