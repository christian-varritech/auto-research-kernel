# Auto-Research Kernel Loop 🚀

**Achieve 232x speedups with AI-driven kernel optimization.**

A battle-tested framework for using AI agents to auto-research and optimize GPU kernels. Based on real contest results (12th/183, top 7%) in GPU Mode's Linear Algebra Kernels competition.

## What This Is

This isn't just theory. It's a **proven loop** that helped an underdog developer beat NVIDIA principal engineers by iterating 1500+ times with AI assistance.

## Quick Start

```bash
# Clone and install
git clone https://github.com/Varritech/auto-research-kernel.git
cd auto-research-kernel
pip install -r requirements.txt

# Run the auto-research loop
python auto_research.py --problem qr_v2 --iterations 100
```

## The Framework

### Core Components

1. **Problem Definition** - Clear contract with verifier
2. **Feedback Loop** - Fast benchmarking + submission
3. **AI Agent Integration** - Codex/Claude for idea generation
4. **Idea Diversity** - Escape local maxima
5. **Progressive Refinement** - Hill-climb with memory

### Architecture

```
┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│   Problem   │────▶│  AI Agent    │────▶│  Candidate  │
│  Definition │     │  (Codex)     │     │   Kernel    │
└─────────────┘     └──────────────┘     └─────────────┘
                                              │
                                              ▼
┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│  Leaderboard│◀────│   Submit     │◀────│  Benchmark  │
│   Feedback  │     │   to Eval    │     │  + Verify   │
└─────────────┘     └──────────────┘     └─────────────┘
```

## Why It Works

- **Tight feedback loops** (<30s per iteration)
- **Unlimited submissions** (rate-limited but accessible)
- **Shape-wise breakdowns** (know exactly where you're losing)
- **AI excels at iteration** (no fatigue, pure hill-climbing)

## Real Results

| Metric | Baseline | Our Approach | Speedup |
|--------|----------|--------------|---------|
| Geometric Mean | 1.0x | 232x | **232x** |
| Submissions | - | 1500+ | - |
| Final Rank | - | 12/183 | Top 7% |

## Fork It

This is your starting point. Adapt it for:
- CUDA kernel optimization
- Triton kernel search
- Algorithm discovery
- Hyperparameter tuning
- Any problem with fast verification

**Bold ideas wait for no one.**

---

*Built by [Varritech](https://varritech.com) | MIT License*
