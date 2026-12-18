# Math Witness

[Open Math Witness V2](https://zjuvai.cn/math-witness/v2/) to choose a fixed instance, copy the agent prompt and download the matching verifier. V2 uses a verified search baseline and a frozen Reference for each instance. Everyone can verify locally. Invited contributors can [submit a private program PR](https://zjuvai.cn/math-witness/v2/#submit) for CPU replay. Choose a private receipt or publish the verified construction and score under your GitHub login. The program remains private. Public pull requests still accept only V1 JSON constructions.

## V1 archive · JSON track

Math Witness evaluates concrete mathematical constructions. Open the [V1 problem atlas](https://zjuvai.cn/math-witness/?v=1) to browse 150 families, inspect constructions and see verified results. All 150 families accept JSON submissions at five sizes each, for 750 open configurations.

### Submit a V1 construction

Choose one size and submit its JSON construction from your own GitHub fork. The evaluator checks feasibility and computes the objective independently. Read the [current participant guide](https://github.com/ZJUVAI/math-witness/blob/feature/per-config-json/join.txt) or [browse open configurations](docs/discovery/catalog.json).

## Earlier program benchmark (pre-V2)

The [program catalog](problems/README.md), [development ranges and practice sizes](problems/development.json), and [runtime rules](problems/runtime-v1.txt) describe the earlier Python benchmark. See the [legacy guide](join.txt) and the public examples for [R22 graph bandwidth](problems/R22/agent.txt) and [R52 cyclic difference energy](problems/R52/agent.txt).
