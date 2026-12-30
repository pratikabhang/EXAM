window.CCEE_STUDY = window.CCEE_STUDY || {};
window.CCEE_STUDY.hpc = [
  {
    "moduleId": "hpc-m1",
    "title": "Accelerator Programming & GPU/GPGPU",
    "summary": "CPUs optimize single-thread latency with big caches and out-of-order execution. GPUs optimize parallel throughput with thousands of lightweight ALUs, high-bandwidth HBM/GDDR memory, and zero-overhead warp/wavefront switching.",
    "points": [
      "NVIDIA SM <-> AMD Compute Unit (CU)",
      "NVIDIA Warp (32 threads) <-> AMD Wavefront (64 threads GCN/CDNA)",
      "NVIDIA Shared Memory <-> AMD Local Data Share (LDS)",
      "NVIDIA NVLink <-> AMD Infinity Fabric",
      "Roofline Ridge Point = Peak Compute / Peak Memory Bandwidth",
      "Amdahl's Law: S = 1 / ((1 - f) + f / p)"
    ]
  },
  {
    "moduleId": "hpc-m2",
    "title": "OpenACC Directive-Based Programming",
    "summary": "OpenACC uses #pragma acc directives in C/C++ (and !$acc in Fortran) to offload compute loops to GPUs and multi-core CPUs with minimal code rewriting.",
    "points": [
      "parallel loop = programmer asserts parallelism (prescriptive)",
      "kernels = compiler analyzes dependencies (descriptive)",
      "copyin = H2D only; copyout = D2H only; create = allocate only; present = already on device",
      "reduction(+:sum) avoids accumulator data races"
    ]
  },
  {
    "moduleId": "hpc-m3",
    "title": "OpenCL & SYCL Portability",
    "summary": "Khronos open standards enabling portable heterogeneous computing across CPUs, GPUs, and FPGAs. SYCL uses modern single-source C++.",
    "points": [
      "Host submits kernels and transfers via queues",
      "SYCL buffers & accessors build an automatic DAG of dependencies",
      "Single-source C++ puts host and device lambdas in the same file"
    ]
  },
  {
    "moduleId": "hpc-m4",
    "title": "CUDA Architecture & Programming",
    "summary": "NVIDIA's parallel computing platform offering explicit control over thread hierarchy (grids, blocks, warps, threads) and memory hierarchy (registers, shared, constant, global/local).",
    "points": [
      "__global__ = kernel called from host, runs on device, returns void",
      "1D global index: idx = blockIdx.x * blockDim.x + threadIdx.x",
      "__syncthreads() = intra-block barrier only (never inside divergent branches)",
      "Fastest -> slowest: Registers > Shared/L1 > Constant > L2 > Global/Local DRAM",
      "Coalesced global memory access merges consecutive thread requests into fewer transactions"
    ]
  },
  {
    "moduleId": "hpc-m5",
    "title": "HPC Profiling, Debugging & Benchmarking Tools",
    "summary": "Tools for finding bottlenecks, bugs, and microarchitecture stalls before optimizing.",
    "points": [
      "gprof: compile/link with -pg to generate gmon.out",
      "GDB: compile with -g for source symbols",
      "Intel VTune: hotspots, threading & memory profiling",
      "Intel Advisor: Roofline modeling & vectorization/offload advice",
      "LIKWID: lightweight Linux hardware counters, pinning & topology",
      "BLAS-3 (GEMM) has O(n^3) work on O(n^2) data = highest arithmetic intensity"
    ]
  }
];
