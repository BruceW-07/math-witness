# Math Witness

[Open Math Witness V2](https://zjuvai.cn/math-witness/v2/) to choose a challenge and copy its instructions. Everyone can [submit a public program PR](https://zjuvai.cn/math-witness/v2/#submit). Fork the latest main, add exactly one kit-produced ZIP at `v2-submissions/<lowercase-login>/<instance>/submission.zip` and open a non-draft PR targeting main. Your source, output, GitHub name and result are public. Do not include private information.

The test uses an offline container in a disposable GitHub-hosted VM. An independent verifier checks the reproduced construction before publication. A receipt links to your result and profile. No merge or private repository membership is required. The public queue runs on GitHub Actions with no daily submission quota. A fixed notification wakes the judge on each new submission. A scheduled scan catches missed events. Use one PR per program and keep it open until the receipt arrives.

## V1 archive · JSON track

Math Witness evaluates concrete mathematical constructions. Open the [V1 problem atlas](https://zjuvai.cn/math-witness/?v=1) to browse 150 families, inspect constructions and see verified results. All 150 families accept JSON submissions at five sizes each, for 750 open configurations.

### Submit a V1 construction

Choose one size and submit its JSON construction from your own GitHub fork. The evaluator checks feasibility and computes the objective independently. Read the [current participant guide](https://github.com/ZJUVAI/math-witness/blob/feature/per-config-json/join.txt) or [browse open configurations](docs/discovery/catalog.json).

## Earlier program benchmark (pre-V2)

The [program catalog](problems/README.md), [development ranges and practice sizes](problems/development.json), and [runtime rules](problems/runtime-v1.txt) describe the earlier Python benchmark. See the [legacy guide](join.txt) and the public examples for [R22 graph bandwidth](problems/R22/agent.txt) and [R52 cyclic difference energy](problems/R52/agent.txt).
