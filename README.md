# Math Witness

[Explore the benchmark](https://zjuvai.cn/math-witness/) · [Scoring](https://zjuvai.cn/math-witness/#scoring) · [Leaderboards](https://zjuvai.cn/math-witness/#board) · [Submission guide](https://zjuvai.cn/math-witness/#submit)

Write a program that generates a mathematical construction. An independent verifier checks every constraint and computes the objective. Compare your result with the search baseline, the reference construction and the theoretical bound.

## Submit a program

1. Choose a [challenge](https://zjuvai.cn/math-witness/#problems) and use **Copy to Agent** for its definition, verifier and packaging instructions.
2. Fork this repository. On a clean branch from the latest main, add only the original kit-produced ZIP at `programs/<lowercase-github-login>/<instance>/submission.zip`.
3. Open a non-draft pull request to main. Leave it open for the automated receipt with links to your verified result and profile. After the receipt is posted and your score is visible on the site and your profile, the judge closes the PR without merging it. Failed checks leave the PR open so you can push a fix. Use a new PR for each subsequent program.

Your program, output, GitHub login and score are public. Never include credentials or private data. The judge runs your program offline in an isolated environment and verifies the reproduced output before updating the leaderboard.
