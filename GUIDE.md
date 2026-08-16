# The Auto-Research Playbook: How to 232x Your Kernel Performance with AI

*Or: How an underdog beat NVIDIA engineers by letting AI do 1500 iterations while they slept.*

## The Hook

Most developers think kernel optimization is about genius insights. They're wrong. It's about **iteration velocity**. 

When GPU Mode hosted their Linear Algebra Kernels contest, I was the underdog. No NVIDIA pedigree. No years of CUDA experience. Just a hunch that AI agents + tight feedback loops could out-grind domain experts.

**Result: 232x speedup over baseline. 12th place out of 183. Top 7%.**

This guide shows you exactly how to replicate it.

---

## Why This Problem Was Perfect for Auto-Research

Not every problem is auto-research friendly. Here's what made QR decomposition ideal:

### ✅ Fast Verification (<30s per submission)
The contest provided `popcorn CLI` - instant benchmarking across test shapes. No waiting hours for results.

### ✅ Clear Success Metric
Geometric mean runtime across matrix sizes. Single number to optimize. No ambiguity.

### ✅ Unlimited Attempts (with rate limiting)
Submit as many times as you want, just space them out. Perfect for AI iteration.

### ✅ Shape-Wise Feedback
Not just "you're slow" - but "you're slow on 2048x2048, fast on 512x512". Actionable data.

### ✅ Well-Documented Math
QR decomposition via Householder reflections is textbook material. AI has seen it 1000x in training.

**If your problem has these 5 traits, auto-research will work.**

---

## The Framework: 5 Components

### 1. Problem Definition (The Contract)

Before touching code, define the contract clearly:

```python
# Input: batch of square FP32 matrices [batch, n, n]
# Output: compact Householder QR (H matrix + tau vector)
# Verification: torch.linalg.householder_product(H, tau) rebuilds Q
#               R = triu(H)
#               Check: A ≈ QR, QᵀQ ≈ I, QᵀA ≈ R
```

**Why this matters:** AI can't optimize what it doesn't understand. Spend 2-3 hours learning the math yourself first. Convert "unknown unknowns" into "known unknowns."

### 2. The Feedback Loop (Your Secret Weapon)

```bash
# Every iteration looks like:
1. Generate candidate kernel (AI writes code)
2. Benchmark locally (<5s)
3. Submit to leaderboard (<20s)
4. Parse feedback (shape-wise breakdown)
5. Feed results back to AI
6. Repeat
```

**Target: <30 seconds per full loop.** Anything slower kills momentum.

My setup:
- Local benchmarking with mocked data
- Automated submission script
- JSON response parser
- Slack/Discord webhook for notifications

### 3. AI Agent Integration (Codex-Maxxing)

Don't just ask "optimize this kernel." That's lazy. Instead:

**Bad prompt:**
```
Make this QR decomposition faster.
```

**Good prompt:**
```
I'm optimizing batched Householder QR for GPU. Current bottleneck: 
serial dependency in reflector application. Matrix sizes: 512-4096.

Ideas to explore:
1. Blocked algorithm to increase parallelism
2. Shared memory tiling for H matrix access
3. Register pressure reduction strategies
4. Warp-level primitives for small batches

Current perf: 1.2ms on 2048x2048. Target: <0.5ms.

Generate 3 distinct approaches with code snippets.
```

**Key differences:**
- Context (problem type, matrix sizes)
- Specific bottleneck identified
- Concrete performance targets
- Request for multiple approaches (diversity!)

### 4. Idea Diversity (Escape Local Maxima)

Biggest risk: AI converges on same pattern repeatedly. You get stuck at 50x speedup and can't break through.

**Solution: Force diversity every 10 iterations.**

```python
# Pseudo-code for diversity injection
if iteration % 10 == 0:
    prompt = """
    Ignore all previous approaches. Start fresh.
    
    What would you try if you had NEVER seen QR decomposition before?
    What completely different algorithms could achieve the same result?
    
    Be weird. Be unconventional.
    """
```

My breakthrough came at iteration 847 when AI suggested using **WY-update formulation** instead of standard blocked Householder. Nobody had tried it in the contest yet. Gave me 40% speedup overnight.

### 5. Progressive Refinement (Hill-Climb with Memory)

Track EVERY submission:

```json
{
  "iteration": 847,
  "timestamp": "2026-07-15T14:23:00Z",
  "approach": "WY-update blocked Householder",
  "perf_512": "0.12ms",
  "perf_1024": "0.34ms", 
  "perf_2048": "0.89ms",
  "perf_4096": "2.1ms",
  "geomean": "0.67ms",
  "rank": 15,
  "notes": "Huge win on large matrices, slight regression on 512"
}
```

**Why tracking matters:**
- See patterns (what works on large vs small matrices)
- Identify regressions immediately
- Build institutional memory for AI context

---

## Breakthrough Moments (What Actually Moved the Needle)

### Iteration 1-50: Learning Phase
- Speedup: 1x → 8x
- Focus: Understanding blocked Householder algorithm
- Key insight: Serial dependency is the enemy

### Iteration 51-200: Blocked Algorithm
- Speedup: 8x → 35x
- Focus: Implementing tile-based approach
- Key insight: Make serial work smaller, parallel work bigger

### Iteration 201-500: Memory Optimization
- Speedup: 35x → 89x
- Focus: Shared memory tiling, register pressure
- Key insight: Global memory accesses were killing us

### Iteration 501-1000: WY-Update Discovery
- Speedup: 89x → 178x
- Focus: Alternative formulation
- Key insight: WY-update allows more parallelism than standard blocked

### Iteration 1001-1500: Micro-Optimization
- Speedup: 178x → 232x
- Focus: Warp shuffles, instruction-level tweaks
- Key insight: Diminishing returns, but still worth it

---

## What I'd Do Differently

### ❌ Started Coding Too Fast
Spent first 2 days writing kernels. Should've spent 2 days learning math deeply first.

### ❌ Ignored Small Matrices
Focused on 2048+ because that's where big wins were. Lost points on geometric mean from 512x512 regression.

### ❌ Didn't Track Early Submissions
First 200 submissions have no notes. Can't remember what worked/failed.

### ✅ Did Right: Asked for Help
Reached out to top-10 contestants. Shared war stories. Learned about WY-update from someone else's blog post.

---

## Your Turn: Adapt This Framework

### For CUDA Kernels
Use this exact playbook. Replace QR with your kernel (GEMM, convolution, attention).

### For Triton
Same loop, different syntax. Triton's compiler does more heavy lifting, so focus on algorithmic changes.

### For Algorithm Discovery
Works for anything with fast verification:
- Sorting networks
- Compression algorithms  
- Graph algorithms
- Data structure layouts

### For Hyperparameter Tuning
Replace "kernel code" with "hyperparameter config." Same loop structure.

---

## The Real Lesson

**It's not about being the smartest person in the room.**

It's about building a system that:
1. Iterates faster than humans can
2. Learns from every attempt
3. Never gets tired or frustrated
4. Explores paths humans would dismiss

AI isn't replacing engineers. It's **amplifying** engineers who know how to use it.

The person who ships 1500 iterations in 14 days beats the person who ships 10 perfect iterations.

**Velocity compounds.**

---

## Resources

- [GPU Mode Contest Leaderboard](https://www.gpumode.com/leaderboard/774)
- [Original Blog Post](https://sankalp.bearblog.dev/autoresearch/)
- [Householder QR Math Reference](https://en.wikipedia.org/wiki/QR_decomposition#Using_Householder_transformations)
- [Blocked Algorithm Paper](https://www.netlib.org/lapack/lawnspdf/lawn41.pdf)

---

*Built by [Varritech](https://varritech.com)*  
*MIT License - Fork it, break it, make it yours*  
*"Bold ideas wait for no one"*
