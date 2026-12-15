# Palindromic splitting for three operators

Let X_0,X_1,X_2 be noncommuting symbols. Choose a word h of length 3n+3 over {0,1,2} with exactly n+i occurrences of i. Write w for h followed by its reversal. Put C_i=2(n+i). Form the ordered product P(t) of exp(t X_i/C_i) over symbols i in w from left to right, using exp(u)=1+u+u^2/2+u^3/6 up to degree 3. For each ordered triple (i,j,k) in {0,1,2}^3, let b_ijk be the coefficient of t^3 X_i X_j X_k in P. Minimize n^4 times the sum over all 27 triples of (6 b_ijk-1)^2. Consecutive identical symbols are allowed. Witness format: Exactly one key "half" containing h as a list of 3n+3 integers in {0,1,2}. Do not append the reflected half.

| Size | Base objective | Participant guide |
|---:|---:|---|
| 8 | 100921/607500 | [Submit JSON](../../discovery/FA09/fa09-json-1feb4350f43d/n-8/agent.txt) |
| 13 | 32099533/115248000 | [Submit JSON](../../discovery/FA09/fa09-json-1feb4350f43d/n-13/agent.txt) |
| 20 | 516260621/3374691936 | [Submit JSON](../../discovery/FA09/fa09-json-1feb4350f43d/n-20/agent.txt) |
| 29 | 6332205003/36940840000 | [Submit JSON](../../discovery/FA09/fa09-json-1feb4350f43d/n-29/agent.txt) |
| 41 | 35957311175/197004988824 | [Submit JSON](../../discovery/FA09/fa09-json-1feb4350f43d/n-41/agent.txt) |
