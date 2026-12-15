# Linear circuits for quadratic-residue transforms

Let n be the stated prime and Q the set of nonzero quadratic residues modulo n. Start with independent formal binary variables x_0,...,x_{n−1} as signals numbered 0 through n−1. Each gate creates the XOR of any two existing signals, which remain available. For every i in [0,n−1] some signal must equal the XOR of x_{(i+j) mod n} over j in Q, identically for all inputs. Minimize the gate count. Use at most n(n−3)/2 gates. Witness format: Exactly {"gates":[[a_0,b_0],...]} where gate t has integer input indices in [0,n+t−1] and creates signal n+t. Inputs may coincide. No output labels are needed, since every signal is checked.

| Size | Base objective | Participant guide |
|---:|---:|---|
| 19 | 65 | [Submit JSON](../../discovery/AL11/al11-json-cb9121739167/n-19/agent.txt) |
| 43 | 280 | [Submit JSON](../../discovery/AL11/al11-json-cb9121739167/n-43/agent.txt) |
| 59 | 502 | [Submit JSON](../../discovery/AL11/al11-json-cb9121739167/n-59/agent.txt) |
| 83 | 790 | [Submit JSON](../../discovery/AL11/al11-json-cb9121739167/n-83/agent.txt) |
| 107 | 1279 | [Submit JSON](../../discovery/AL11/al11-json-cb9121739167/n-107/agent.txt) |
