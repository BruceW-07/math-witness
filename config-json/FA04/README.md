# Quantized half-band minimax filter

Choose integers c_0,...,c_(n-1) in [-2048,2048] with sum 1024. Define T_0(x)=1, T_1(x)=x and T_j(x)=2x T_(j-1)(x)-T_(j-2)(x) for j>=2. Form the odd response H(x)=sum over i=0,...,n-1 of c_i T_(2i+1)(x). Minimize the maximum of |H(j/(8n))-1024| over integers n<=j<=8n. Witness format: Exactly one key "coefficients" containing the n integers in increasing order of the term index i.

| Size | Base objective | Participant guide |
|---:|---:|---|
| 9 | 1996356308695/34359738368 | [Submit JSON](../../discovery/FA04/fa04-json-47cc2545a276/n-9/agent.txt) |
| 12 | 26944239837095/1099511627776 | [Submit JSON](../../discovery/FA04/fa04-json-47cc2545a276/n-12/agent.txt) |
| 16 | 37580499499363074317/4611686018427387904 | [Submit JSON](../../discovery/FA04/fa04-json-47cc2545a276/n-16/agent.txt) |
| 22 | 232520420404543240076528855763050359369956122435810948033188042281255683/93216991980027729711145709507835274340280901660027615786132589372243968 | [Submit JSON](../../discovery/FA04/fa04-json-47cc2545a276/n-22/agent.txt) |
| 29 | 3331270338556080117182814211925545662018517786316437865415030876048289118727345215384124286429/1590887651595155348418950317382040107306199135074583031682600171851477515787480933397904228352 | [Submit JSON](../../discovery/FA04/fa04-json-47cc2545a276/n-29/agent.txt) |
