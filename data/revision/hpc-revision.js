window.CCEE_REVISION = window.CCEE_REVISION || {};
window.CCEE_REVISION.hpc = [
  {
    "front": "NVIDIA Warp vs AMD Wavefront size?",
    "back": "NVIDIA Warp = 32 threads; AMD CDNA/GCN Wavefront = 64 threads."
  },
  {
    "front": "Amdahl's Law formula?",
    "back": "S = 1 / ((1 - f) + f / p), where f = parallel fraction, p = speedup of parallel part."
  },
  {
    "front": "OpenACC copyin vs copyout vs create?",
    "back": "copyin = H2D only; copyout = D2H only; create = allocate on device with no transfer."
  },
  {
    "front": "What does __syncthreads() synchronize?",
    "back": "All threads inside a SINGLE CUDA thread block (never place inside a divergent branch)."
  },
  {
    "front": "GCC flag for gprof vs GDB?",
    "back": "gprof requires -pg (compile & link); GDB requires -g."
  }
];
