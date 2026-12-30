window.CCEE_QUESTIONS = window.CCEE_QUESTIONS || {};
window.CCEE_QUESTIONS.hpc = [
  {
    "id": "HPC-Q001",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-design-goal"
    ],
    "topic": "GPU vs CPU",
    "subtopic": "Design Goal",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "What is the primary architectural design goal of a modern GPU compared to a CPU?",
    "options": [
      {
        "id": "opt-01",
        "text": "Minimize single-thread execution latency using large caches and speculative execution",
        "explanation": "Describes a CPU, which is latency-oriented with large caches and complex branch prediction."
      },
      {
        "id": "opt-02",
        "text": "Maximize aggregate parallel throughput across thousands of lightweight threads",
        "explanation": "Correct. GPUs dedicate most die area to simple ALUs to hide memory latency and achieve massive throughput."
      },
      {
        "id": "opt-03",
        "text": "Eliminate the need for off-chip dynamic RAM in scientific computing",
        "explanation": "Incorrect. GPUs rely heavily on high-bandwidth off-chip VRAM/HBM."
      },
      {
        "id": "opt-04",
        "text": "Execute operating system kernels without any host processor",
        "explanation": "Incorrect. GPUs operate as accelerators managed by a host CPU running the OS."
      },
      {
        "id": "opt-05",
        "text": "Replace branch prediction with dynamic disk swapping",
        "explanation": "Incorrect. Disk swapping is an OS virtual-memory mechanism, not a GPU compute strategy."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "GPUs are throughput-oriented processors built to execute tens of thousands of lightweight threads concurrently on data-parallel workloads.",
    "example": "Multiplying two 4096x4096 float matrices runs far faster on a GPU than on a CPU.",
    "examTrap": "Do not confuse low latency (CPU) with high throughput (GPU).",
    "keyTakeaway": "CPU = latency-oriented; GPU = throughput-oriented.",
    "sourceReferences": [
      "HPC Advance.pdf, Sessions 1-2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q002",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-definition"
    ],
    "topic": "GPGPU Basics",
    "subtopic": "Definition",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "What does GPGPU stand for in High Performance Computing?",
    "options": [
      {
        "id": "opt-01",
        "text": "Graphics Processing for General Parallel Units",
        "explanation": "Incorrect wording; GPGPU applies graphics hardware to non-graphics compute."
      },
      {
        "id": "opt-02",
        "text": "General-Purpose computing on Graphics Processing Units",
        "explanation": "Correct standard definition of GPGPU."
      },
      {
        "id": "opt-03",
        "text": "Global Packet Generation and Processing Utility",
        "explanation": "Incorrect networking phrase unrelated to GPU architecture."
      },
      {
        "id": "opt-04",
        "text": "Generalized Parallel Grid Processing Unit",
        "explanation": "Incorrect non-standard term."
      },
      {
        "id": "opt-05",
        "text": "Graphics Pipeline for Grid-based Parallelism",
        "explanation": "Incorrect; GPGPU specifically moves beyond traditional graphics pipelines."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "GPGPU leverages GPU massively parallel hardware for non-graphics scientific, engineering, and AI computations.",
    "example": "Running molecular dynamics or deep learning training on NVIDIA/AMD GPUs.",
    "examTrap": "Avoid choosing graphics-only phrasing.",
    "keyTakeaway": "GPGPU = general-purpose computing on GPUs.",
    "sourceReferences": [
      "HPC Advance.pdf, Session 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q003",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-warp-size"
    ],
    "topic": "NVIDIA Architecture",
    "subtopic": "Warp Size",
    "difficulty": "Easy",
    "questionType": "Fundamental",
    "question": "In NVIDIA GPU architecture, how many threads execute together in lockstep inside a single warp?",
    "options": [
      {
        "id": "opt-01",
        "text": "8 threads",
        "explanation": "Incorrect; too small for an NVIDIA warp."
      },
      {
        "id": "opt-02",
        "text": "16 threads",
        "explanation": "Incorrect; 16 threads is a half-warp, not a full warp."
      },
      {
        "id": "opt-03",
        "text": "32 threads",
        "explanation": "Correct. NVIDIA SMs schedule and execute instructions in 32-thread warps."
      },
      {
        "id": "opt-04",
        "text": "64 threads",
        "explanation": "Incorrect; 64 threads is the standard AMD GCN/CDNA wavefront size."
      },
      {
        "id": "opt-05",
        "text": "128 threads",
        "explanation": "Incorrect; 128 is a common software block size, not the hardware warp size."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "NVIDIA Streaming Multiprocessors (SMs) issue instructions across warps of 32 threads under SIMT execution.",
    "example": "A block of 256 threads consists of 256 / 32 = 8 warps.",
    "examTrap": "Do not mix up NVIDIA warp (32) with AMD wavefront (64).",
    "keyTakeaway": "NVIDIA Warp = 32 threads.",
    "sourceReferences": [
      "HPC Advance.pdf, Session 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q004",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-compute-unit"
    ],
    "topic": "AMD Architecture",
    "subtopic": "Compute Unit",
    "difficulty": "Easy",
    "questionType": "Comparison",
    "question": "In AMD GPU architecture (GCN/CDNA), what is the hardware equivalent of an NVIDIA Streaming Multiprocessor (SM)?",
    "options": [
      {
        "id": "opt-01",
        "text": "Tensor Core",
        "explanation": "NVIDIA specialized matrix unit inside an SM, not the whole SM."
      },
      {
        "id": "opt-02",
        "text": "Compute Unit (CU)",
        "explanation": "Correct. AMD CUs contain vector ALUs, schedulers, registers, and LDS, matching an NVIDIA SM."
      },
      {
        "id": "opt-03",
        "text": "Texture Pipeline",
        "explanation": "Graphics filtering pipeline, not the general-purpose compute block."
      },
      {
        "id": "opt-04",
        "text": "Host Controller",
        "explanation": "Located on the host CPU/chipset, not inside the GPU die."
      },
      {
        "id": "opt-05",
        "text": "Warp Scheduler",
        "explanation": "A sub-component inside an SM, not the AMD SM equivalent."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "AMD organizes GPU compute into Compute Units (CUs), analogous to NVIDIA Streaming Multiprocessors (SMs).",
    "example": "AMD Instinct GPUs scale performance by increasing the count of CUs.",
    "examTrap": "Do not confuse CU (SM equivalent) with Wavefront (warp equivalent).",
    "keyTakeaway": "NVIDIA SM <-> AMD CU.",
    "sourceReferences": [
      "HPC Advance.pdf, Session 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q005",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-amdahl's-law"
    ],
    "topic": "Performance Modeling",
    "subtopic": "Amdahl's Law",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "A program spends 90% of its runtime in a parallel kernel. If a GPU speeds up that kernel by 10x, what is the overall speedup via Amdahl's Law?",
    "options": [
      {
        "id": "opt-01",
        "text": "10.00x",
        "explanation": "Incorrect; ignores the unaccelerated 10% serial fraction."
      },
      {
        "id": "opt-02",
        "text": "9.00x",
        "explanation": "Incorrect; mistakenly computes 0.90 x 10."
      },
      {
        "id": "opt-03",
        "text": "5.26x",
        "explanation": "Correct: 1 / (0.10 + 0.90/10) = 1 / 0.19 = 5.26x."
      },
      {
        "id": "opt-04",
        "text": "4.50x",
        "explanation": "Incorrect arithmetic error."
      },
      {
        "id": "opt-05",
        "text": "1.90x",
        "explanation": "Incorrect; computes 10 x 0.19 instead of 1 / 0.19."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Amdahl's Law: S = 1 / ((1 - f) + f / p). Substituting f = 0.90 and p = 10 gives 1 / 0.19 = 5.263x.",
    "example": "Speeding up only part of a code has diminishing returns as serial overhead dominates.",
    "examTrap": "Always include the serial fraction (1 - f) in the denominator.",
    "keyTakeaway": "S = 1 / ((1 - f) + f / p).",
    "sourceReferences": [
      "HPC Advance.pdf, Session 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q006",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-ridge-point"
    ],
    "topic": "Roofline Model",
    "subtopic": "Ridge Point",
    "difficulty": "Medium",
    "questionType": "Numerical",
    "question": "A GPU has peak FP32 compute of 20 TFLOPS (20,000 GFLOP/s) and peak memory bandwidth of 1,000 GB/s. What is its Roofline ridge point?",
    "options": [
      {
        "id": "opt-01",
        "text": "0.05 FLOP/byte",
        "explanation": "Incorrect inverted ratio (1000 / 20000)."
      },
      {
        "id": "opt-02",
        "text": "2 FLOP/byte",
        "explanation": "Incorrect; off by a factor of 10 downward."
      },
      {
        "id": "opt-03",
        "text": "10 FLOP/byte",
        "explanation": "Incorrect; halves the true ratio."
      },
      {
        "id": "opt-04",
        "text": "20 FLOP/byte",
        "explanation": "Correct: 20,000 GFLOP/s / 1,000 GB/s = 20 FLOP/byte."
      },
      {
        "id": "opt-05",
        "text": "200 FLOP/byte",
        "explanation": "Incorrect; off by a factor of 10 upward."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Ridge Point = Peak Compute / Peak Memory Bandwidth. Kernels below 20 FLOP/byte are memory-bound.",
    "example": "Vector addition (~0.25 FLOP/byte) is heavily memory-bound on this GPU.",
    "examTrap": "Match prefixes (GFLOP/s with GB/s) before dividing.",
    "keyTakeaway": "Ridge Point = Peak Compute / Peak Bandwidth.",
    "sourceReferences": [
      "HPC Advance.pdf, Session 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q007",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-memory-bound"
    ],
    "topic": "Roofline Model",
    "subtopic": "Memory-Bound",
    "difficulty": "Hard",
    "questionType": "Scenario",
    "question": "On a GPU with 30 TFLOPS peak compute and 1,500 GB/s bandwidth, a kernel runs at 6 TFLOPS with arithmetic intensity 4 FLOP/byte. Which optimization helps most?",
    "options": [
      {
        "id": "opt-01",
        "text": "Adding extra arithmetic instructions inside the inner loop",
        "explanation": "Wastes compute without reducing the memory bottleneck."
      },
      {
        "id": "opt-02",
        "text": "Increasing data reuse via Shared Memory/LDS tiling to cut global memory traffic",
        "explanation": "Correct. At 4 FLOP/byte the ceiling is 4 x 1500 = 6 TFLOPS (100% bandwidth saturated); raising AI is required."
      },
      {
        "id": "opt-03",
        "text": "Upgrading to a 60 TFLOPS GPU with identical 1,500 GB/s bandwidth",
        "explanation": "Does nothing because memory bandwidth is already the ceiling."
      },
      {
        "id": "opt-04",
        "text": "Doubling host CPU cores without changing the GPU kernel",
        "explanation": "Does not affect GPU global memory bandwidth."
      },
      {
        "id": "opt-05",
        "text": "Switching compiler optimization from -O3 to -O0",
        "explanation": "Makes both CPU and GPU code dramatically slower."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Ridge point = 30,000 / 1,500 = 20 FLOP/byte. Since AI = 4 < 20 and achieved = 4 x 1.5 = 6 TFLOPS, the kernel is strictly memory-bound.",
    "example": "Tiled matrix multiplication reuses matrix sub-blocks in Shared Memory/LDS.",
    "examTrap": "Do not buy more FLOPS to fix a memory-bound kernel.",
    "keyTakeaway": "Improve memory-bound kernels by reducing bytes moved (tiling/reuse).",
    "sourceReferences": [
      "HPC Advance.pdf, Session 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q008",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-directive-syntax"
    ],
    "topic": "OpenACC",
    "subtopic": "Directive Syntax",
    "difficulty": "Easy",
    "questionType": "Syntax",
    "question": "In C/C++, how does an OpenACC compiler directive begin?",
    "options": [
      {
        "id": "opt-01",
        "text": "#pragma omp",
        "explanation": "Used for OpenMP, not OpenACC."
      },
      {
        "id": "opt-02",
        "text": "#pragma acc",
        "explanation": "Correct standard C/C++ sentinel for OpenACC directives."
      },
      {
        "id": "opt-03",
        "text": "__global__",
        "explanation": "CUDA function execution space qualifier, not an OpenACC directive."
      },
      {
        "id": "opt-04",
        "text": "#include <openacc>",
        "explanation": "Preprocessor header inclusion, not a directive sentinel."
      },
      {
        "id": "opt-05",
        "text": "acc_kernel_begin",
        "explanation": "Not a standard OpenACC C/C++ pragma."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "OpenACC uses #pragma acc directives in C/C++ (and !$acc comments in Fortran) to guide accelerator offloading.",
    "example": "#pragma acc parallel loop for(int i=0;i<n;i++) c[i]=a[i]+b[i];",
    "examTrap": "Do not confuse #pragma omp (OpenMP) with #pragma acc (OpenACC).",
    "keyTakeaway": "C/C++ OpenACC sentinel is #pragma acc.",
    "sourceReferences": [
      "HPC Advance.pdf, Session 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q009",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-parallel-vs-kernel"
    ],
    "topic": "OpenACC",
    "subtopic": "Parallel vs Kernels",
    "difficulty": "Medium",
    "questionType": "Comparison",
    "question": "What is the key difference between #pragma acc parallel and #pragma acc kernels?",
    "options": [
      {
        "id": "opt-01",
        "text": "parallel only runs on CPUs, whereas kernels only runs on GPUs",
        "explanation": "Both can target GPUs or multi-core CPUs."
      },
      {
        "id": "opt-02",
        "text": "parallel is prescriptive (explicitly spawns gangs), whereas kernels is descriptive (compiler analyzes independence)",
        "explanation": "Correct. parallel puts control in the programmer's hands; kernels lets the compiler detect parallelism."
      },
      {
        "id": "opt-03",
        "text": "kernels disables all compiler optimizations",
        "explanation": "False; kernels relies heavily on compiler dependency analysis."
      },
      {
        "id": "opt-04",
        "text": "parallel cannot be combined with loop",
        "explanation": "False; #pragma acc parallel loop is one of the most common idioms."
      },
      {
        "id": "opt-05",
        "text": "kernels requires manual CUDA PTX assembly",
        "explanation": "False; OpenACC is directive-based and compiler-generated."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "With parallel, you assert the region can run in parallel; with kernels, the compiler inspects loops inside the region and generates kernels only where safe.",
    "example": "Use parallel loop when you know iterations are independent.",
    "examTrap": "Mixing up prescriptive (parallel) vs. descriptive (kernels).",
    "keyTakeaway": "parallel = programmer asserts; kernels = compiler analyzes.",
    "sourceReferences": [
      "HPC Advance.pdf, Sessions 4-5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q010",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-data-clauses"
    ],
    "topic": "OpenACC",
    "subtopic": "Data Clauses",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "Which OpenACC data clause copies data from host to device BEFORE the region, and does NOT copy it back AFTER the region?",
    "options": [
      {
        "id": "opt-01",
        "text": "copy(a[0:n])",
        "explanation": "Copies both host-to-device on entry and device-to-host on exit."
      },
      {
        "id": "opt-02",
        "text": "copyin(a[0:n])",
        "explanation": "Correct. Input-only transfer: host-to-device on entry, nothing on exit."
      },
      {
        "id": "opt-03",
        "text": "copyout(a[0:n])",
        "explanation": "Allocates on device on entry, copies device-to-host on exit."
      },
      {
        "id": "opt-04",
        "text": "create(a[0:n])",
        "explanation": "Allocates uninitialized memory on device with no transfers either way."
      },
      {
        "id": "opt-05",
        "text": "present(a[0:n])",
        "explanation": "Asserts the data is already resident on the device; performs no transfer."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "copyin avoids wasted D2H bandwidth for read-only input arrays.",
    "example": "#pragma acc data copyin(A[0:N], B[0:N]) copyout(C[0:N])",
    "examTrap": "Using copy() on read-only arrays wastes PCIe transfer time.",
    "keyTakeaway": "copyin = H2D only; copyout = D2H only; create = allocate only.",
    "sourceReferences": [
      "HPC Advance.pdf, Session 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q011",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-loop-optimization"
    ],
    "topic": "OpenACC",
    "subtopic": "Loop Optimization",
    "difficulty": "Hard",
    "questionType": "Practical",
    "question": "Which OpenACC clause instructs the compiler to sum a scalar variable safely across all parallel loop iterations without a race condition?",
    "options": [
      {
        "id": "opt-01",
        "text": "private(sum)",
        "explanation": "Gives each thread a separate copy but discards them without combining into the host variable."
      },
      {
        "id": "opt-02",
        "text": "reduction(+:sum)",
        "explanation": "Correct. Performs a thread-safe parallel reduction using addition."
      },
      {
        "id": "opt-03",
        "text": "collapse(2)",
        "explanation": "Merges two tightly nested loops into one iteration space; does not resolve accumulator races."
      },
      {
        "id": "opt-04",
        "text": "independent",
        "explanation": "Tells the compiler iterations have no dependencies, which would cause a race if sum is shared."
      },
      {
        "id": "opt-05",
        "text": "seq",
        "explanation": "Forces the loop to run sequentially on a single thread."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "reduction(+:sum) creates private partial accumulators and merges them cleanly at loop completion.",
    "example": "#pragma acc parallel loop reduction(+:sum) for(int i=0;i<n;i++) sum += a[i];",
    "examTrap": "Using independent on a loop with a shared accumulator creates a silent data race.",
    "keyTakeaway": "Use reduction(op:var) for parallel aggregations.",
    "sourceReferences": [
      "HPC Advance.pdf, Session 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q012",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-portability"
    ],
    "topic": "OpenCL / SYCL",
    "subtopic": "Portability",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which key advantage do OpenCL and SYCL offer over proprietary vendor-specific APIs?",
    "options": [
      {
        "id": "opt-01",
        "text": "They only run on NVIDIA GPUs",
        "explanation": "Incorrect; CUDA is NVIDIA-only, whereas OpenCL/SYCL are cross-vendor."
      },
      {
        "id": "opt-02",
        "text": "Platform portability across CPUs, GPUs, FPGAs, and other accelerators",
        "explanation": "Correct. Both are open standards targeting heterogeneous platforms."
      },
      {
        "id": "opt-03",
        "text": "Automatic elimination of all global memory latency",
        "explanation": "Incorrect; hardware memory latency still exists."
      },
      {
        "id": "opt-04",
        "text": "Direct replacement for the Linux kernel scheduler",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-05",
        "text": "Zero need for any device driver or runtime",
        "explanation": "Incorrect; a conformant OpenCL/SYCL runtime is still required."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "OpenCL and SYCL are open Khronos standards enabling portable code across CPUs, GPUs, and FPGAs.",
    "example": "SYCL single-source C++ code can compile for Intel, AMD, or NVIDIA GPUs with appropriate backends.",
    "examTrap": "Do not confuse portability with automatic peak performance across every device.",
    "keyTakeaway": "OpenCL/SYCL = open, cross-vendor heterogeneous portability.",
    "sourceReferences": [
      "HPC Advance.pdf, Sessions 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q013",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-single-source"
    ],
    "topic": "SYCL",
    "subtopic": "Single-Source",
    "difficulty": "Easy",
    "questionType": "Fundamental",
    "question": "What does 'single-source programming' mean in SYCL?",
    "options": [
      {
        "id": "opt-01",
        "text": "Writing both host C++ code and device kernel code inside the same source file",
        "explanation": "Correct. SYCL embeds device kernels as C++ lambdas/functors inside standard host code."
      },
      {
        "id": "opt-02",
        "text": "Combining CSS and HTML into one browser file",
        "explanation": "Unrelated web development concept."
      },
      {
        "id": "opt-03",
        "text": "Running the entire program on one CPU core only",
        "explanation": "Incorrect; SYCL targets parallel accelerators."
      },
      {
        "id": "opt-04",
        "text": "Using only one global variable across all functions",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-05",
        "text": "Disabling header files in C++",
        "explanation": "Incorrect."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Unlike traditional OpenCL (which often puts kernel code in separate .cl strings/files), SYCL uses standard modern C++ single-source compilation.",
    "example": "q.submit([&](handler& h){ h.parallel_for(N, [=](id<1> i){ ... }); });",
    "examTrap": "Confusing single-source with single-threaded.",
    "keyTakeaway": "SYCL = single-source modern C++ for host and device.",
    "sourceReferences": [
      "HPC Advance.pdf, Sessions 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q014",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-buffers-&-accessor"
    ],
    "topic": "SYCL",
    "subtopic": "Buffers & Accessors",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "In SYCL, how does the runtime automatically track data dependencies and synchronize kernel execution order when using buffers?",
    "options": [
      {
        "id": "opt-01",
        "text": "By requiring manual sleep() calls after every kernel",
        "explanation": "Incorrect and unreliable."
      },
      {
        "id": "opt-02",
        "text": "Through accessors (read, write, read_write) registered on the command group handler",
        "explanation": "Correct. Accessors declare data dependencies so SYCL builds a DAG and schedules transfers/barriers automatically."
      },
      {
        "id": "opt-03",
        "text": "By disabling all parallel queues",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-04",
        "text": "By flushing the entire OS page cache after each loop",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-05",
        "text": "Through global Python GIL locks",
        "explanation": "Incorrect; SYCL is C++."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Command groups declare buffers via accessors; the SYCL runtime uses them to construct a task dependency graph (DAG).",
    "example": "accessor accA(bufA, h, read_only); accessor accC(bufC, h, write_only);",
    "examTrap": "Forgetting that buffers and accessors manage both transfer and ordering.",
    "keyTakeaway": "SYCL buffers + accessors = implicit dependency DAG.",
    "sourceReferences": [
      "HPC Advance.pdf, Sessions 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q015",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-execution-queue"
    ],
    "topic": "OpenCL",
    "subtopic": "Execution Queue",
    "difficulty": "Medium",
    "questionType": "Fundamental",
    "question": "In OpenCL and SYCL, which object is responsible for submitting kernels and memory operations to a target device?",
    "options": [
      {
        "id": "opt-01",
        "text": "Command Queue (OpenCL) / queue (SYCL)",
        "explanation": "Correct. Host programs enqueue work items and transfers into a device queue."
      },
      {
        "id": "opt-02",
        "text": "Linker Script",
        "explanation": "Used at compile/link time, not runtime submission."
      },
      {
        "id": "opt-03",
        "text": "Systemd Unit",
        "explanation": "Linux service manager."
      },
      {
        "id": "opt-04",
        "text": "DNS Resolver",
        "explanation": "Networking name lookup service."
      },
      {
        "id": "opt-05",
        "text": "Cron Daemon",
        "explanation": "Linux time-based job scheduler."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Queues bridge the host application and the accelerator device, managing execution ordering and synchronization.",
    "example": "sycl::queue q(sycl::gpu_selector_v);",
    "examTrap": "Confusing a compile-time toolchain with the runtime command queue.",
    "keyTakeaway": "Host submits work to accelerators via a queue.",
    "sourceReferences": [
      "HPC Advance.pdf, Sessions 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q016",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-qualifiers"
    ],
    "topic": "CUDA",
    "subtopic": "Qualifiers",
    "difficulty": "Easy",
    "questionType": "Syntax",
    "question": "Which CUDA function qualifier defines a kernel that is **called from the host** and **executes on the device**?",
    "options": [
      {
        "id": "opt-01",
        "text": "__device__",
        "explanation": "Called from device and executes on device."
      },
      {
        "id": "opt-02",
        "text": "__host__",
        "explanation": "Called from host and executes on host."
      },
      {
        "id": "opt-03",
        "text": "__global__",
        "explanation": "Correct. Defines a CUDA kernel launched from host (or device via dynamic parallelism) executing on GPU."
      },
      {
        "id": "opt-04",
        "text": "__shared__",
        "explanation": "Memory qualifier for on-chip block-shared memory, not a kernel qualifier."
      },
      {
        "id": "opt-05",
        "text": "__constant__",
        "explanation": "Memory qualifier for read-only cached constant memory."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "__global__ functions must return void and are launched with <<<grid, block>>> syntax.",
    "example": "__global__ void vecAdd(float *a, float *b, float *c, int n) { ... }",
    "examTrap": "Mixing up __global__ (callable from host) and __device__ (callable only from device).",
    "keyTakeaway": "__global__ = GPU kernel entry point returning void.",
    "sourceReferences": [
      "HPC Advance.pdf, Sessions 11-12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q017",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-thread-indexing"
    ],
    "topic": "CUDA",
    "subtopic": "Thread Indexing",
    "difficulty": "Medium",
    "questionType": "Code Output",
    "question": "In a 1D CUDA kernel launch `kernel<<<4, 128>>>()`, what is the global thread ID formula and the total number of threads launched?",
    "options": [
      {
        "id": "opt-01",
        "text": "threadIdx.x; 128 threads",
        "explanation": "Ignores blockIdx.x and only counts one block."
      },
      {
        "id": "opt-02",
        "text": "blockIdx.x * blockDim.x + threadIdx.x; 512 threads",
        "explanation": "Correct: 4 blocks x 128 threads/block = 512 total threads."
      },
      {
        "id": "opt-03",
        "text": "blockIdx.x + blockDim.x * threadIdx.x; 512 threads",
        "explanation": "Incorrect stride; interleaves adjacent threads across blocks poorly."
      },
      {
        "id": "opt-04",
        "text": "gridDim.x * threadIdx.x; 512 threads",
        "explanation": "Incorrect indexing formula."
      },
      {
        "id": "opt-05",
        "text": "blockIdx.x * 32 + threadIdx.x; 256 threads",
        "explanation": "Incorrectly hardcodes 32 instead of blockDim.x (128)."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Total threads = gridDim.x * blockDim.x = 4 * 128 = 512. Global 1D index = blockIdx.x * blockDim.x + threadIdx.x (0..511).",
    "example": "Always guard with `if (idx < n)` when n is not a multiple of blockDim.x.",
    "examTrap": "Swapping blockIdx.x and threadIdx.x breaks contiguous memory coalescing.",
    "keyTakeaway": "1D global index = blockIdx.x * blockDim.x + threadIdx.x.",
    "sourceReferences": [
      "HPC Advance.pdf, Sessions 13-14"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q018",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-memory-hierarchy"
    ],
    "topic": "CUDA",
    "subtopic": "Memory Hierarchy",
    "difficulty": "Medium",
    "questionType": "Comparison",
    "question": "Which CUDA memory space is **fastest**, private to each thread, and located on-chip?",
    "options": [
      {
        "id": "opt-01",
        "text": "Global memory",
        "explanation": "Slowest off-chip VRAM/HBM memory."
      },
      {
        "id": "opt-02",
        "text": "Local memory",
        "explanation": "Despite the name, resides in off-chip DRAM (used for register spills)."
      },
      {
        "id": "opt-03",
        "text": "Registers",
        "explanation": "Correct. Fastest on-chip per-thread storage."
      },
      {
        "id": "opt-04",
        "text": "Shared memory",
        "explanation": "Very fast on-chip, but shared among threads in a block (slower than registers)."
      },
      {
        "id": "opt-05",
        "text": "Host pinned memory",
        "explanation": "Resides on host system RAM across PCIe."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Memory speed order (fastest to slowest): Registers > Shared Memory / L1 > Constant/Texture Cache > L2 > Global/Local VRAM > Host RAM.",
    "example": "Local arrays that are dynamically indexed often spill to slow local memory.",
    "examTrap": "The biggest CUDA trap: 'local memory' is NOT fast on-chip memory.",
    "keyTakeaway": "Fastest CUDA storage = Registers (per-thread, on-chip).",
    "sourceReferences": [
      "HPC Advance.pdf, Sessions 13-14"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q019",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-synchronization"
    ],
    "topic": "CUDA",
    "subtopic": "Synchronization",
    "difficulty": "Medium",
    "questionType": "Fundamental",
    "question": "What does `__syncthreads()` synchronize inside a CUDA kernel?",
    "options": [
      {
        "id": "opt-01",
        "text": "All threads across the entire grid",
        "explanation": "Incorrect; __syncthreads() only synchronizes within a single block."
      },
      {
        "id": "opt-02",
        "text": "All threads within the same thread block",
        "explanation": "Correct. Acts as a barrier inside a single thread block."
      },
      {
        "id": "opt-03",
        "text": "Only the host CPU thread",
        "explanation": "Incorrect; cudaDeviceSynchronize() is used on the host."
      },
      {
        "id": "opt-04",
        "text": "Two different GPUs over NVLink",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-05",
        "text": "Only threads that entered an if branch",
        "explanation": "Incorrect; placing __syncthreads() inside a divergent branch can deadlock."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "__syncthreads() ensures all threads in a block reach the barrier and see prior shared/global memory writes from peers in that block.",
    "example": "Used in tiled matrix multiplication before and after loading a tile into __shared__ memory.",
    "examTrap": "Never put __syncthreads() inside a conditional that not all threads in the block execute.",
    "keyTakeaway": "__syncthreads() = intra-block barrier only.",
    "sourceReferences": [
      "HPC Advance.pdf, Sessions 13-14"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q020",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-memory-coalescing"
    ],
    "topic": "CUDA",
    "subtopic": "Memory Coalescing",
    "difficulty": "Hard",
    "questionType": "Conceptual",
    "question": "What is **global memory coalescing** in CUDA?",
    "options": [
      {
        "id": "opt-01",
        "text": "Compressing VRAM data using ZIP before writing",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-02",
        "text": "Combining memory accesses from consecutive threads in a warp to contiguous addresses into fewer memory transactions",
        "explanation": "Correct. Maximizes effective memory bandwidth."
      },
      {
        "id": "opt-03",
        "text": "Copying global memory to disk swap automatically",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-04",
        "text": "Merging two different CUDA kernels into one host function",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-05",
        "text": "Preventing threads from reading the same constant address",
        "explanation": "Incorrect; broadcasts handle uniform reads efficiently."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "When threads 0..31 access adjacent 4-byte floats, the hardware services the entire warp in a single 128-byte cache-line transaction.",
    "example": "Row-major access A[idx] coalesces cleanly; large-stride column access wastes bandwidth.",
    "examTrap": "Unaligned or strided accesses force multiple wasted DRAM transactions per warp.",
    "keyTakeaway": "Contiguous per-thread access = coalesced = high bandwidth.",
    "sourceReferences": [
      "HPC Advance.pdf, Sessions 13-14"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q021",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-gprof"
    ],
    "topic": "Profiling Tools",
    "subtopic": "gprof",
    "difficulty": "Easy",
    "questionType": "Tool Usage",
    "question": "Which GNU compiler flag is required when compiling C/C++ code so `gprof` can collect profiling data?",
    "options": [
      {
        "id": "opt-01",
        "text": "-O0",
        "explanation": "Disables optimization; does not enable gprof instrumentation."
      },
      {
        "id": "opt-02",
        "text": "-pg",
        "explanation": "Correct. Generates profiling code to write gmon.out at program exit."
      },
      {
        "id": "opt-03",
        "text": "-Wall",
        "explanation": "Enables compiler warning messages only."
      },
      {
        "id": "opt-04",
        "text": "-fopenmp",
        "explanation": "Enables OpenMP directives, not gprof."
      },
      {
        "id": "opt-05",
        "text": "-shared",
        "explanation": "Builds a shared library (.so)."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Compile and link with `gcc -pg app.c -o app`, run `./app` (creates `gmon.out`), then run `gprof app gmon.out`.",
    "example": "gprof produces a flat profile (time per function) and a call graph.",
    "examTrap": "Forgetting to pass -pg at BOTH compile and link stages.",
    "keyTakeaway": "GNU gprof requires -pg.",
    "sourceReferences": [
      "HPC Advance.pdf, Session 15"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q022",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-gdb"
    ],
    "topic": "Debugging",
    "subtopic": "GDB",
    "difficulty": "Easy",
    "questionType": "Tool Usage",
    "question": "Which GCC flag embeds debugging symbols for inspecting variables and line numbers in `gdb`?",
    "options": [
      {
        "id": "opt-01",
        "text": "-g",
        "explanation": "Correct. Emits DWARF debug symbols for GDB."
      },
      {
        "id": "opt-02",
        "text": "-s",
        "explanation": "Strips all symbol tables from the binary (opposite of -g)."
      },
      {
        "id": "opt-03",
        "text": "-S",
        "explanation": "Stops after compiling to assembly source (.s)."
      },
      {
        "id": "opt-04",
        "text": "-E",
        "explanation": "Stops after preprocessing only."
      },
      {
        "id": "opt-05",
        "text": "-c",
        "explanation": "Compiles to object file (.o) without linking."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Use `gcc -g app.c -o app` so GDB can map machine instructions back to source lines and variable names.",
    "example": "Run `gdb ./app`, set `break main`, `run`, `next`, `print var`, `backtrace`.",
    "examTrap": "Confusing -g (debug symbols) with -s (strip symbols).",
    "keyTakeaway": "GDB source debugging requires -g.",
    "sourceReferences": [
      "HPC Advance.pdf, Session 15"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q023",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-blas-levels"
    ],
    "topic": "Math Libraries",
    "subtopic": "BLAS Levels",
    "difficulty": "Medium",
    "questionType": "Classification",
    "question": "In BLAS (Basic Linear Algebra Subprograms), which level performs **matrix-matrix operations** such as GEMM ($C = \\alpha AB + \\beta C$)?",
    "options": [
      {
        "id": "opt-01",
        "text": "Level 1",
        "explanation": "Vector-vector operations (O(n) work, e.g., dot product, axpy)."
      },
      {
        "id": "opt-02",
        "text": "Level 2",
        "explanation": "Matrix-vector operations (O(n^2) work, e.g., GEMV)."
      },
      {
        "id": "opt-03",
        "text": "Level 3",
        "explanation": "Correct. Matrix-matrix operations (O(n^3) work, e.g., GEMM) with highest arithmetic intensity."
      },
      {
        "id": "opt-04",
        "text": "Level 4",
        "explanation": "Not a standard BLAS level."
      },
      {
        "id": "opt-05",
        "text": "Level 0",
        "explanation": "Not a standard BLAS level."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "BLAS Level 3 offers O(n^3) flops on O(n^2) data, giving high data reuse and near-peak hardware utilization.",
    "example": "Optimized libraries like Intel MKL, OpenBLAS, and cuBLAS heavily accelerate Level 3 GEMM.",
    "examTrap": "Mixing up Level 1 (vec-vec), Level 2 (mat-vec), and Level 3 (mat-mat).",
    "keyTakeaway": "BLAS-3 = Matrix-Matrix (highest AI).",
    "sourceReferences": [
      "HPC Advance.pdf, Session 16"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q024",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-intel-vtune-&-advi"
    ],
    "topic": "Performance Tools",
    "subtopic": "Intel VTune & Advisor",
    "difficulty": "Medium",
    "questionType": "Comparison",
    "question": "Which pair correctly describes the primary roles of **Intel VTune Profiler** and **Intel Advisor**?",
    "options": [
      {
        "id": "opt-01",
        "text": "VTune edits YAML files; Advisor manages Docker containers",
        "explanation": "Incorrect; neither is a container/YAML tool."
      },
      {
        "id": "opt-02",
        "text": "VTune analyzes CPU/GPU hotspots, threading, and memory bottlenecks; Advisor provides Roofline modeling and vectorization/offload guidance",
        "explanation": "Correct primary roles."
      },
      {
        "id": "opt-03",
        "text": "VTune compiles Fortran code; Advisor replaces MPI",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-04",
        "text": "VTune is a packet sniffer; Advisor is a firewall",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-05",
        "text": "Both are solely text editors for Bash scripts",
        "explanation": "Incorrect."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "VTune pinpoints runtime bottlenecks (hotspots, microarchitecture stalls), while Advisor guides vectorization, threading design, and Roofline optimization.",
    "example": "Use Advisor's Roofline plot to see whether a loop is compute-bound or memory-bound.",
    "examTrap": "Confusing Intel Advisor (guidance/Roofline) with GDB (source debugger).",
    "keyTakeaway": "VTune = profiling hotspots; Advisor = vectorization/Roofline guidance.",
    "sourceReferences": [
      "HPC Advance.pdf, Sessions 15 & 18"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q025",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-likwid"
    ],
    "topic": "Micro-architecture",
    "subtopic": "LIKWID",
    "difficulty": "Hard",
    "questionType": "Tool Usage",
    "question": "What is **LIKWID** primarily used for in HPC performance engineering?",
    "options": [
      {
        "id": "opt-01",
        "text": "Building web frontends in React",
        "explanation": "Unrelated web framework."
      },
      {
        "id": "opt-02",
        "text": "Lightweight command-line performance counter measurement, topology inspection, and micro-architecture benchmarking",
        "explanation": "Correct. Includes likwid-topology, likwid-pin, likwid-perfctr, and likwid-bench."
      },
      {
        "id": "opt-03",
        "text": "Managing Kubernetes clusters across AWS regions",
        "explanation": "Unrelated cloud tool."
      },
      {
        "id": "opt-04",
        "text": "Converting PDF documents to PNG images",
        "explanation": "Unrelated document tool."
      },
      {
        "id": "opt-05",
        "text": "Training K-Means models in Power BI",
        "explanation": "Unrelated analytics tool."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "LIKWID provides simple CLI utilities for thread pinning, hardware performance counters, and synthetic cache/memory benchmarks on Linux.",
    "example": "`likwid-perfctr -C 0-7 -g MEM ./app` measures memory bandwidth via hardware counters.",
    "examTrap": "Assuming hardware counter analysis requires a heavy GUI.",
    "keyTakeaway": "LIKWID = lightweight Linux HPC performance & topology tools.",
    "sourceReferences": [
      "HPC Advance.pdf, Session 17"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q026",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-gpu-vs-cpu"
    ],
    "topic": "Accelerator Architecture",
    "subtopic": "GPU vs CPU",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Latency-Oriented CPU** in Accelerator Architecture?",
    "options": [
      {
        "id": "opt-01",
        "text": "Checks synchronous kernel launch errors and asynchronous execution failures",
        "explanation": "Incorrect. Refers to 'cudaGetLastError' (CUDA): Wrap CUDA calls with an error-checking macro."
      },
      {
        "id": "opt-02",
        "text": "Per-work-item private storage typically mapped to fast hardware registers",
        "explanation": "Incorrect. Refers to 'OpenCL __private Memory' (OpenCL): Holds loop counters and local scalar accumulators."
      },
      {
        "id": "opt-03",
        "text": "Structured data region directive keeping arrays resident on device across multiple compute regions",
        "explanation": "Incorrect. Refers to '#pragma acc data' (OpenACC): Eliminates redundant host-device copies between consecutive loops."
      },
      {
        "id": "opt-04",
        "text": "Processor optimizing single-thread speed using large caches, branch predictors, and out-of-order execution",
        "explanation": "Correct definition of Latency-Oriented CPU."
      },
      {
        "id": "opt-05",
        "text": "Ordered sequence of GPU operations that may overlap with other streams",
        "explanation": "Incorrect. Refers to 'CUDA Streams' (CUDA): Pipelines H2D copy, compute, and D2H copy for data chunks."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Latency-Oriented CPU (Accelerator Architecture): Processor optimizing single-thread speed using large caches, branch predictors, and out-of-order execution Practical use: Best for OS scheduling, serial logic, and branch-heavy control code.",
    "example": "Best for OS scheduling, serial logic, and branch-heavy control code",
    "examTrap": "Do not assume CPU cores have higher raw FLOPS than GPUs",
    "keyTakeaway": "Latency-Oriented CPU: Processor optimizing single-thread speed using large caches, branch predictors, and out-of-order execution",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 1-2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q027",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-gpu-vs-cpu"
    ],
    "topic": "Accelerator Architecture",
    "subtopic": "GPU vs CPU",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Throughput-Oriented GPU** in Accelerator Architecture?",
    "options": [
      {
        "id": "opt-01",
        "text": "Launches OpenACC kernels or transfers asynchronously on queue q and syncs with wait",
        "explanation": "Incorrect. Refers to 'async(q) & wait(q)' (OpenACC): Overlaps CPU work, PCIe transfers, and GPU compute."
      },
      {
        "id": "opt-02",
        "text": "Processor dedicating most die area to thousands of lightweight ALUs to maximize parallel work per second",
        "explanation": "Correct definition of Throughput-Oriented GPU."
      },
      {
        "id": "opt-03",
        "text": "Host RAM allocated via cudaMallocHost that cannot be paged out to disk",
        "explanation": "Incorrect. Refers to 'Pinned Host Memory' (CUDA): Enables faster PCIe DMA and true async stream overlap."
      },
      {
        "id": "opt-04",
        "text": "Allocates uninitialized device workspace memory with no H2D or D2H transfers",
        "explanation": "Incorrect. Refers to 'create(arr[0:n])' (OpenACC): Ideal for temporary scratch buffers between GPU kernels."
      },
      {
        "id": "opt-05",
        "text": "Exchanges register values directly between threads inside the same warp",
        "explanation": "Incorrect. Refers to '__shfl_down_sync' (CUDA): Enables ultra-fast warp-level tree reductions."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Throughput-Oriented GPU (Accelerator Architecture): Processor dedicating most die area to thousands of lightweight ALUs to maximize parallel work per second Practical use: Best for dense matrix math, simulations, and DL.",
    "example": "Best for dense matrix math, simulations, and DL",
    "examTrap": "GPUs hide latency via massive multithreading rather than huge caches",
    "keyTakeaway": "Throughput-Oriented GPU: Processor dedicating most die area to thousands of lightweight ALUs to maximize parallel work per second",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 1-2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q028",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-simt"
    ],
    "topic": "Accelerator Architecture",
    "subtopic": "SIMT",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **SIMT Execution Model** in Accelerator Architecture?",
    "options": [
      {
        "id": "opt-01",
        "text": "High-speed direct GPU-to-GPU interconnect offering higher bandwidth and lower latency than PCIe",
        "explanation": "Incorrect. Refers to 'NVIDIA NVLink' (Interconnects): Accelerates multi-GPU AllReduce and peer-to-peer transfers."
      },
      {
        "id": "opt-02",
        "text": "Explicitly synchronizes modified array data between host and device inside a data region",
        "explanation": "Incorrect. Refers to '#pragma acc update' (OpenACC): Use update device(a) or update self(a) to refresh selectively."
      },
      {
        "id": "opt-03",
        "text": "Single Instruction Multiple Threads where one instruction executes across all threads in a warp or wavefront",
        "explanation": "Correct definition of SIMT Execution Model."
      },
      {
        "id": "opt-04",
        "text": "Structured data region directive keeping arrays resident on device across multiple compute regions",
        "explanation": "Incorrect. Refers to '#pragma acc data' (OpenACC): Eliminates redundant host-device copies between consecutive loops."
      },
      {
        "id": "opt-05",
        "text": "Middle level of parallelism inside a gang, corresponding roughly to a warp",
        "explanation": "Incorrect. Refers to 'OpenACC Worker' (OpenACC): Schedules independent work inside a gang to maximize occupancy."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "SIMT Execution Model (Accelerator Architecture): Single Instruction Multiple Threads where one instruction executes across all threads in a warp or wavefront Practical use: Maps scalar-style thread code onto wide SIMD GPU hardware.",
    "example": "Maps scalar-style thread code onto wide SIMD GPU hardware",
    "examTrap": "Divergent branches within a warp serialize both paths",
    "keyTakeaway": "SIMT Execution Model: Single Instruction Multiple Threads where one instruction executes across all threads in a warp or wavefront",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 2-3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q029",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-sm"
    ],
    "topic": "NVIDIA Architecture",
    "subtopic": "SM",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Streaming Multiprocessor (SM)** in NVIDIA Architecture?",
    "options": [
      {
        "id": "opt-01",
        "text": "Periodically saves simulation state to storage to resume after node failure",
        "explanation": "Incorrect. Refers to 'Application Checkpointing' (Optimization): Essential for multi-day petascale/exascale runs."
      },
      {
        "id": "opt-02",
        "text": "Work-item is a single thread; work-group is a block of work-items sharing local memory",
        "explanation": "Incorrect. Refers to 'Work-Item & Work-Group' (OpenCL): Enables tiled matrix multiplication with local memory reuse."
      },
      {
        "id": "opt-03",
        "text": "Core parallel compute block in an NVIDIA GPU with CUDA cores, Tensor cores, registers, and shared memory",
        "explanation": "Correct definition of Streaming Multiprocessor (SM)."
      },
      {
        "id": "opt-04",
        "text": "Enables aggressive loop optimization, auto-vectorization, and host-specific SIMD instructions",
        "explanation": "Incorrect. Refers to 'GCC -O3 & -march=native' (Optimization): First low-effort step for AVX2/AVX-512 performance."
      },
      {
        "id": "opt-05",
        "text": "Asserts that an array is already allocated and valid on the accelerator device",
        "explanation": "Incorrect. Refers to 'present(arr[0:n])' (OpenACC): Prevents duplicate copies inside nested helper functions."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Streaming Multiprocessor (SM) (NVIDIA Architecture): Core parallel compute block in an NVIDIA GPU with CUDA cores, Tensor cores, registers, and shared memory Practical use: Executes one or more resident thread blocks concurrently.",
    "example": "Executes one or more resident thread blocks concurrently",
    "examTrap": "Do not confuse an SM with a single scalar CUDA core",
    "keyTakeaway": "Streaming Multiprocessor (SM): Core parallel compute block in an NVIDIA GPU with CUDA cores, Tensor cores, registers, and shared memory",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q030",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-wavefront"
    ],
    "topic": "AMD Architecture",
    "subtopic": "Wavefront",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **AMD Wavefront** in AMD Architecture?",
    "options": [
      {
        "id": "opt-01",
        "text": "Allocates on GPU on entry and copies computed results back to host on exit",
        "explanation": "Incorrect. Refers to 'copyout(arr[0:n])' (OpenACC): Used for write-only output arrays to avoid H2D transfer."
      },
      {
        "id": "opt-02",
        "text": "SYCL 2020 accessor allocating fast work-group local scratchpad memory",
        "explanation": "Incorrect. Refers to 'sycl::local_accessor' (SYCL): Reuses input matrix sub-tiles across work-items."
      },
      {
        "id": "opt-03",
        "text": "N-dimensional index space defining the total grid of work-items executed by an OpenCL kernel",
        "explanation": "Incorrect. Refers to 'OpenCL NDRange' (OpenCL): Maps 1D, 2D, or 3D scientific grids onto parallel device threads."
      },
      {
        "id": "opt-04",
        "text": "CUDA runtime functions allocating and releasing device global memory (VRAM)",
        "explanation": "Incorrect. Refers to 'cudaMalloc & cudaFree' (CUDA): Allocates GPU input/output arrays from host C/C++ code."
      },
      {
        "id": "opt-05",
        "text": "Lockstep SIMT execution group of 64 threads on AMD GCN/CDNA GPUs (32 or 64 on RDNA)",
        "explanation": "Correct definition of AMD Wavefront."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "AMD Wavefront (AMD Architecture): Lockstep SIMT execution group of 64 threads on AMD GCN/CDNA GPUs (32 or 64 on RDNA) Practical use: Hardware scheduling equivalent of an NVIDIA 32-thread warp.",
    "example": "Hardware scheduling equivalent of an NVIDIA 32-thread warp",
    "examTrap": "Hardcoding warp width 32 breaks portability on 64-wide AMD CDNA GPUs",
    "keyTakeaway": "AMD Wavefront: Lockstep SIMT execution group of 64 threads on AMD GCN/CDNA GPUs (32 or 64 on RDNA)",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q031",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-hbm"
    ],
    "topic": "GPU Memory",
    "subtopic": "HBM",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **High Bandwidth Memory (HBM)** in GPU Memory?",
    "options": [
      {
        "id": "opt-01",
        "text": "Allocates uninitialized device workspace memory with no H2D or D2H transfers",
        "explanation": "Incorrect. Refers to 'create(arr[0:n])' (OpenACC): Ideal for temporary scratch buffers between GPU kernels."
      },
      {
        "id": "opt-02",
        "text": "Periodically saves simulation state to storage to resume after node failure",
        "explanation": "Incorrect. Refers to 'Application Checkpointing' (Optimization): Essential for multi-day petascale/exascale runs."
      },
      {
        "id": "opt-03",
        "text": "Pointer-based memory model allowing host/device sharing via malloc_device/host/shared",
        "explanation": "Incorrect. Refers to 'SYCL USM' (SYCL): Simplifies porting pointer-heavy C++/CUDA code to SYCL."
      },
      {
        "id": "opt-04",
        "text": "3D-stacked DRAM on a wide interposer bus delivering terabytes per second of GPU memory bandwidth",
        "explanation": "Correct definition of High Bandwidth Memory (HBM)."
      },
      {
        "id": "opt-05",
        "text": "Device selector instructing a SYCL queue to target an available GPU accelerator",
        "explanation": "Incorrect. Refers to 'sycl::gpu_selector_v' (SYCL): Selects heterogeneous hardware portably at runtime."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "High Bandwidth Memory (HBM) (GPU Memory): 3D-stacked DRAM on a wide interposer bus delivering terabytes per second of GPU memory bandwidth Practical use: Feeds compute-dense data-center GPUs to overcome the memory wall.",
    "example": "Feeds compute-dense data-center GPUs to overcome the memory wall",
    "examTrap": "HBM is volatile DRAM, not persistent NVMe storage",
    "keyTakeaway": "High Bandwidth Memory (HBM): 3D-stacked DRAM on a wide interposer bus delivering terabytes per second of GPU memory bandwidth",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q032",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-nvlink"
    ],
    "topic": "Interconnects",
    "subtopic": "NVLink",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **NVIDIA NVLink** in Interconnects?",
    "options": [
      {
        "id": "opt-01",
        "text": "Allocates on GPU on entry and copies computed results back to host on exit",
        "explanation": "Incorrect. Refers to 'copyout(arr[0:n])' (OpenACC): Used for write-only output arrays to avoid H2D transfer."
      },
      {
        "id": "opt-02",
        "text": "Processor optimizing single-thread speed using large caches, branch predictors, and out-of-order execution",
        "explanation": "Incorrect. Refers to 'Latency-Oriented CPU' (Accelerator Architecture): Best for OS scheduling, serial logic, and branch-heavy control code."
      },
      {
        "id": "opt-03",
        "text": "Ordered sequence of GPU operations that may overlap with other streams",
        "explanation": "Incorrect. Refers to 'CUDA Streams' (CUDA): Pipelines H2D copy, compute, and D2H copy for data chunks."
      },
      {
        "id": "opt-04",
        "text": "CUDA runtime functions allocating and releasing device global memory (VRAM)",
        "explanation": "Incorrect. Refers to 'cudaMalloc & cudaFree' (CUDA): Allocates GPU input/output arrays from host C/C++ code."
      },
      {
        "id": "opt-05",
        "text": "High-speed direct GPU-to-GPU interconnect offering higher bandwidth and lower latency than PCIe",
        "explanation": "Correct definition of NVIDIA NVLink."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "NVIDIA NVLink (Interconnects): High-speed direct GPU-to-GPU interconnect offering higher bandwidth and lower latency than PCIe Practical use: Accelerates multi-GPU AllReduce and peer-to-peer transfers.",
    "example": "Accelerates multi-GPU AllReduce and peer-to-peer transfers",
    "examTrap": "Do not confuse intra-node NVLink with host-to-GPU PCIe",
    "keyTakeaway": "NVIDIA NVLink: High-speed direct GPU-to-GPU interconnect offering higher bandwidth and lower latency than PCIe",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q033",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-infinity-fabric"
    ],
    "topic": "AMD Architecture",
    "subtopic": "Infinity Fabric",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **AMD Infinity Fabric** in AMD Architecture?",
    "options": [
      {
        "id": "opt-01",
        "text": "Environment object managing devices, command queues, memory buffers, and compiled kernels",
        "explanation": "Incorrect. Refers to 'OpenCL Context' (OpenCL): Groups resources on a selected CPU/GPU/FPGA platform."
      },
      {
        "id": "opt-02",
        "text": "Processor optimizing single-thread speed using large caches, branch predictors, and out-of-order execution",
        "explanation": "Incorrect. Refers to 'Latency-Oriented CPU' (Accelerator Architecture): Best for OS scheduling, serial logic, and branch-heavy control code."
      },
      {
        "id": "opt-03",
        "text": "AMD high-bandwidth coherent interconnect linking CPUs, GPUs, and chiplets within HPC nodes",
        "explanation": "Correct definition of AMD Infinity Fabric."
      },
      {
        "id": "opt-04",
        "text": "Pauses execution only when a boolean expression evaluates true (break 42 if i==999)",
        "explanation": "Incorrect. Refers to 'GDB Conditional Breakpoint' (Debugging): Debugs rare loop bugs without stepping thousands of times."
      },
      {
        "id": "opt-05",
        "text": "Explicitly synchronizes modified array data between host and device inside a data region",
        "explanation": "Incorrect. Refers to '#pragma acc update' (OpenACC): Use update device(a) or update self(a) to refresh selectively."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "AMD Infinity Fabric (AMD Architecture): AMD high-bandwidth coherent interconnect linking CPUs, GPUs, and chiplets within HPC nodes Practical use: Speeds up multi-GPU collectives and CPU-GPU unified access.",
    "example": "Speeds up multi-GPU collectives and CPU-GPU unified access",
    "examTrap": "Infinity Fabric is AMD's equivalent of NVLink, not Ethernet",
    "keyTakeaway": "AMD Infinity Fabric: AMD high-bandwidth coherent interconnect linking CPUs, GPUs, and chiplets within HPC nodes",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q034",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-arithmetic-intensi"
    ],
    "topic": "Performance Modeling",
    "subtopic": "Arithmetic Intensity",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Arithmetic Intensity (AI)** in Performance Modeling?",
    "options": [
      {
        "id": "opt-01",
        "text": "Ratio of FLOPs performed to bytes transferred from off-chip memory (FLOP/byte)",
        "explanation": "Correct definition of Arithmetic Intensity (AI)."
      },
      {
        "id": "opt-02",
        "text": "Running untimed iterations before timing to warm caches and stabilize clocks",
        "explanation": "Incorrect. Refers to 'Benchmark Warm-up' (Benchmarking): Ensures reproducible HPC performance measurements."
      },
      {
        "id": "opt-03",
        "text": "Flattens k tightly nested loops into a single larger iteration space",
        "explanation": "Incorrect. Refers to 'collapse(k)' (OpenACC): Exposes more parallelism for 2D/3D stencil and matrix loops."
      },
      {
        "id": "opt-04",
        "text": "Lockstep SIMT execution group of 64 threads on AMD GCN/CDNA GPUs (32 or 64 on RDNA)",
        "explanation": "Incorrect. Refers to 'AMD Wavefront' (AMD Architecture): Hardware scheduling equivalent of an NVIDIA 32-thread warp."
      },
      {
        "id": "opt-05",
        "text": "Finest SIMD/SIMT level of parallelism executing in lockstep inside a worker",
        "explanation": "Incorrect. Refers to 'OpenACC Vector' (OpenACC): Applied to innermost contiguous loops for coalesced memory access."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Arithmetic Intensity (AI) (Performance Modeling): Ratio of FLOPs performed to bytes transferred from off-chip memory (FLOP/byte) Practical use: Determines whether a kernel is compute-bound or memory-bound.",
    "example": "Determines whether a kernel is compute-bound or memory-bound",
    "examTrap": "Do not confuse total FLOPS with FLOP/byte",
    "keyTakeaway": "Arithmetic Intensity (AI): Ratio of FLOPs performed to bytes transferred from off-chip memory (FLOP/byte)",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q035",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-scaling"
    ],
    "topic": "Performance Modeling",
    "subtopic": "Scaling",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Gustafson's Law (Weak Scaling)** in Performance Modeling?",
    "options": [
      {
        "id": "opt-01",
        "text": "Linear Algebra Package providing dense factorizations (LU, QR, Cholesky, SVD) atop BLAS",
        "explanation": "Incorrect. Refers to 'LAPACK Library' (Math Libraries): Solves linear systems and eigenvalue problems efficiently."
      },
      {
        "id": "opt-02",
        "text": "Middle level of parallelism inside a gang, corresponding roughly to a warp",
        "explanation": "Incorrect. Refers to 'OpenACC Worker' (OpenACC): Schedules independent work inside a gang to maximize occupancy."
      },
      {
        "id": "opt-03",
        "text": "Models speedup when problem size scales with processor count while work per processor stays fixed",
        "explanation": "Correct definition of Gustafson's Law (Weak Scaling)."
      },
      {
        "id": "opt-04",
        "text": "Indivisible read-modify-write addition on shared or global memory",
        "explanation": "Incorrect. Refers to 'atomicAdd' (CUDA): Prevents lost updates in histograms and parallel sums."
      },
      {
        "id": "opt-05",
        "text": "Transfers data synchronously between host RAM and device VRAM with direction flags",
        "explanation": "Incorrect. Refers to 'cudaMemcpy' (CUDA): Uses cudaMemcpyHostToDevice and cudaMemcpyDeviceToHost."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Gustafson's Law (Weak Scaling) (Performance Modeling): Models speedup when problem size scales with processor count while work per processor stays fixed Practical use: Runs higher-resolution simulations in constant wall-clock time.",
    "example": "Runs higher-resolution simulations in constant wall-clock time",
    "examTrap": "Do not confuse weak scaling with strong scaling",
    "keyTakeaway": "Gustafson's Law (Weak Scaling): Models speedup when problem size scales with processor count while work per processor stays fixed",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q036",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-execution-hierarch"
    ],
    "topic": "OpenACC",
    "subtopic": "Execution Hierarchy",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **OpenACC Gang** in OpenACC?",
    "options": [
      {
        "id": "opt-01",
        "text": "Indivisible read-modify-write addition on shared or global memory",
        "explanation": "Incorrect. Refers to 'atomicAdd' (CUDA): Prevents lost updates in histograms and parallel sums."
      },
      {
        "id": "opt-02",
        "text": "3D-stacked DRAM on a wide interposer bus delivering terabytes per second of GPU memory bandwidth",
        "explanation": "Incorrect. Refers to 'High Bandwidth Memory (HBM)' (GPU Memory): Feeds compute-dense data-center GPUs to overcome the memory wall."
      },
      {
        "id": "opt-03",
        "text": "Coarsest level of parallelism in OpenACC, roughly equivalent to a CUDA thread block",
        "explanation": "Correct definition of OpenACC Gang."
      },
      {
        "id": "opt-04",
        "text": "Single Instruction Multiple Threads where one instruction executes across all threads in a warp or wavefront",
        "explanation": "Incorrect. Refers to 'SIMT Execution Model' (Accelerator Architecture): Maps scalar-style thread code onto wide SIMD GPU hardware."
      },
      {
        "id": "opt-05",
        "text": "Lockstep SIMT execution group of 64 threads on AMD GCN/CDNA GPUs (32 or 64 on RDNA)",
        "explanation": "Incorrect. Refers to 'AMD Wavefront' (AMD Architecture): Hardware scheduling equivalent of an NVIDIA 32-thread warp."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "OpenACC Gang (OpenACC): Coarsest level of parallelism in OpenACC, roughly equivalent to a CUDA thread block Practical use: Distributed across GPU SMs/CUs without cross-gang synchronization.",
    "example": "Distributed across GPU SMs/CUs without cross-gang synchronization",
    "examTrap": "Gangs cannot synchronize mid-kernel like threads in one block",
    "keyTakeaway": "OpenACC Gang: Coarsest level of parallelism in OpenACC, roughly equivalent to a CUDA thread block",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 4-5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q037",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-execution-hierarch"
    ],
    "topic": "OpenACC",
    "subtopic": "Execution Hierarchy",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **OpenACC Worker** in OpenACC?",
    "options": [
      {
        "id": "opt-01",
        "text": "Middle level of parallelism inside a gang, corresponding roughly to a warp",
        "explanation": "Correct definition of OpenACC Worker."
      },
      {
        "id": "opt-02",
        "text": "Ratio of FLOPs performed to bytes transferred from off-chip memory (FLOP/byte)",
        "explanation": "Incorrect. Refers to 'Arithmetic Intensity (AI)' (Performance Modeling): Determines whether a kernel is compute-bound or memory-bound."
      },
      {
        "id": "opt-03",
        "text": "Enables aggressive loop optimization, auto-vectorization, and host-specific SIMD instructions",
        "explanation": "Incorrect. Refers to 'GCC -O3 & -march=native' (Optimization): First low-effort step for AVX2/AVX-512 performance."
      },
      {
        "id": "opt-04",
        "text": "Shows parent-child call relationships and inclusive execution time per function",
        "explanation": "Incorrect. Refers to 'gprof Call Graph' (Profiling): Identifies which caller triggers an expensive leaf routine."
      },
      {
        "id": "opt-05",
        "text": "Periodically saves simulation state to storage to resume after node failure",
        "explanation": "Incorrect. Refers to 'Application Checkpointing' (Optimization): Essential for multi-day petascale/exascale runs."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "OpenACC Worker (OpenACC): Middle level of parallelism inside a gang, corresponding roughly to a warp Practical use: Schedules independent work inside a gang to maximize occupancy.",
    "example": "Schedules independent work inside a gang to maximize occupancy",
    "examTrap": "Do not confuse Worker with Gang or Vector",
    "keyTakeaway": "OpenACC Worker: Middle level of parallelism inside a gang, corresponding roughly to a warp",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 4-5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q038",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-execution-hierarch"
    ],
    "topic": "OpenACC",
    "subtopic": "Execution Hierarchy",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **OpenACC Vector** in OpenACC?",
    "options": [
      {
        "id": "opt-01",
        "text": "Ratio of FLOPs performed to bytes transferred from off-chip memory (FLOP/byte)",
        "explanation": "Incorrect. Refers to 'Arithmetic Intensity (AI)' (Performance Modeling): Determines whether a kernel is compute-bound or memory-bound."
      },
      {
        "id": "opt-02",
        "text": "N-dimensional index space defining the total grid of work-items executed by an OpenCL kernel",
        "explanation": "Incorrect. Refers to 'OpenCL NDRange' (OpenCL): Maps 1D, 2D, or 3D scientific grids onto parallel device threads."
      },
      {
        "id": "opt-03",
        "text": "Finest SIMD/SIMT level of parallelism executing in lockstep inside a worker",
        "explanation": "Correct definition of OpenACC Vector."
      },
      {
        "id": "opt-04",
        "text": "Models speedup when problem size scales with processor count while work per processor stays fixed",
        "explanation": "Incorrect. Refers to 'Gustafson's Law (Weak Scaling)' (Performance Modeling): Runs higher-resolution simulations in constant wall-clock time."
      },
      {
        "id": "opt-05",
        "text": "3D-stacked DRAM on a wide interposer bus delivering terabytes per second of GPU memory bandwidth",
        "explanation": "Incorrect. Refers to 'High Bandwidth Memory (HBM)' (GPU Memory): Feeds compute-dense data-center GPUs to overcome the memory wall."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "OpenACC Vector (OpenACC): Finest SIMD/SIMT level of parallelism executing in lockstep inside a worker Practical use: Applied to innermost contiguous loops for coalesced memory access.",
    "example": "Applied to innermost contiguous loops for coalesced memory access",
    "examTrap": "Vector length maps closely to hardware warp/wavefront lanes",
    "keyTakeaway": "OpenACC Vector: Finest SIMD/SIMT level of parallelism executing in lockstep inside a worker",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 4-5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q039",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-data-management"
    ],
    "topic": "OpenACC",
    "subtopic": "Data Management",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **#pragma acc data** in OpenACC?",
    "options": [
      {
        "id": "opt-01",
        "text": "CUDA runtime functions allocating and releasing device global memory (VRAM)",
        "explanation": "Incorrect. Refers to 'cudaMalloc & cudaFree' (CUDA): Allocates GPU input/output arrays from host C/C++ code."
      },
      {
        "id": "opt-02",
        "text": "Prints active call stack frames at the point of a crash or breakpoint",
        "explanation": "Incorrect. Refers to 'GDB bt (backtrace)' (Debugging): Pinpoints the exact source line causing a segfault."
      },
      {
        "id": "opt-03",
        "text": "Per-work-item private storage typically mapped to fast hardware registers",
        "explanation": "Incorrect. Refers to 'OpenCL __private Memory' (OpenCL): Holds loop counters and local scalar accumulators."
      },
      {
        "id": "opt-04",
        "text": "Read-only memory backed by a per-SM constant cache optimized for uniform warp broadcasts",
        "explanation": "Incorrect. Refers to '__constant__ Memory' (CUDA): Stores filter weights, lookup constants, and parameters."
      },
      {
        "id": "opt-05",
        "text": "Structured data region directive keeping arrays resident on device across multiple compute regions",
        "explanation": "Correct definition of #pragma acc data."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "#pragma acc data (OpenACC): Structured data region directive keeping arrays resident on device across multiple compute regions Practical use: Eliminates redundant host-device copies between consecutive loops.",
    "example": "Eliminates redundant host-device copies between consecutive loops",
    "examTrap": "Omitting data regions causes repeated PCIe transfers per loop",
    "keyTakeaway": "#pragma acc data: Structured data region directive keeping arrays resident on device across multiple compute regions",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q040",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-data-clauses"
    ],
    "topic": "OpenACC",
    "subtopic": "Data Clauses",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **copyout(arr[0:n])** in OpenACC?",
    "options": [
      {
        "id": "opt-01",
        "text": "Flattens k tightly nested loops into a single larger iteration space",
        "explanation": "Incorrect. Refers to 'collapse(k)' (OpenACC): Exposes more parallelism for 2D/3D stencil and matrix loops."
      },
      {
        "id": "opt-02",
        "text": "Allocates on GPU on entry and copies computed results back to host on exit",
        "explanation": "Correct definition of copyout(arr[0:n])."
      },
      {
        "id": "opt-03",
        "text": "Explicitly synchronizes modified array data between host and device inside a data region",
        "explanation": "Incorrect. Refers to '#pragma acc update' (OpenACC): Use update device(a) or update self(a) to refresh selectively."
      },
      {
        "id": "opt-04",
        "text": "3D-stacked DRAM on a wide interposer bus delivering terabytes per second of GPU memory bandwidth",
        "explanation": "Incorrect. Refers to 'High Bandwidth Memory (HBM)' (GPU Memory): Feeds compute-dense data-center GPUs to overcome the memory wall."
      },
      {
        "id": "opt-05",
        "text": "Models speedup when problem size scales with processor count while work per processor stays fixed",
        "explanation": "Incorrect. Refers to 'Gustafson's Law (Weak Scaling)' (Performance Modeling): Runs higher-resolution simulations in constant wall-clock time."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "copyout(arr[0:n]) (OpenACC): Allocates on GPU on entry and copies computed results back to host on exit Practical use: Used for write-only output arrays to avoid H2D transfer.",
    "example": "Used for write-only output arrays to avoid H2D transfer",
    "examTrap": "Do not use copyout when initial host values must be read",
    "keyTakeaway": "copyout(arr[0:n]): Allocates on GPU on entry and copies computed results back to host on exit",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q041",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-data-clauses"
    ],
    "topic": "OpenACC",
    "subtopic": "Data Clauses",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **create(arr[0:n])** in OpenACC?",
    "options": [
      {
        "id": "opt-01",
        "text": "Multiple threads in a warp access distinct addresses mapping to the same bank simultaneously",
        "explanation": "Incorrect. Refers to 'Shared Memory Bank Conflicts' (CUDA): Resolved by padding 2D shared arrays like tile[32][33]."
      },
      {
        "id": "opt-02",
        "text": "Asserts that an array is already allocated and valid on the accelerator device",
        "explanation": "Incorrect. Refers to 'present(arr[0:n])' (OpenACC): Prevents duplicate copies inside nested helper functions."
      },
      {
        "id": "opt-03",
        "text": "Work-item is a single thread; work-group is a block of work-items sharing local memory",
        "explanation": "Incorrect. Refers to 'Work-Item & Work-Group' (OpenCL): Enables tiled matrix multiplication with local memory reuse."
      },
      {
        "id": "opt-04",
        "text": "OS allocates physical memory pages on the NUMA node of the thread first writing them",
        "explanation": "Incorrect. Refers to 'NUMA First-Touch Policy' (Optimization): Initialize arrays in parallel with compute thread binding."
      },
      {
        "id": "opt-05",
        "text": "Allocates uninitialized device workspace memory with no H2D or D2H transfers",
        "explanation": "Correct definition of create(arr[0:n])."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "create(arr[0:n]) (OpenACC): Allocates uninitialized device workspace memory with no H2D or D2H transfers Practical use: Ideal for temporary scratch buffers between GPU kernels.",
    "example": "Ideal for temporary scratch buffers between GPU kernels",
    "examTrap": "Reading uninitialized create() memory yields garbage results",
    "keyTakeaway": "create(arr[0:n]): Allocates uninitialized device workspace memory with no H2D or D2H transfers",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q042",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-data-clauses"
    ],
    "topic": "OpenACC",
    "subtopic": "Data Clauses",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **present(arr[0:n])** in OpenACC?",
    "options": [
      {
        "id": "opt-01",
        "text": "Enables aggressive loop optimization, auto-vectorization, and host-specific SIMD instructions",
        "explanation": "Incorrect. Refers to 'GCC -O3 & -march=native' (Optimization): First low-effort step for AVX2/AVX-512 performance."
      },
      {
        "id": "opt-02",
        "text": "Promises the compiler that pointers do not alias overlapping memory",
        "explanation": "Incorrect. Refers to '__restrict__' (CUDA): Enables read-only cache loads and better scheduling."
      },
      {
        "id": "opt-03",
        "text": "Processor optimizing single-thread speed using large caches, branch predictors, and out-of-order execution",
        "explanation": "Incorrect. Refers to 'Latency-Oriented CPU' (Accelerator Architecture): Best for OS scheduling, serial logic, and branch-heavy control code."
      },
      {
        "id": "opt-04",
        "text": "Asserts that an array is already allocated and valid on the accelerator device",
        "explanation": "Correct definition of present(arr[0:n])."
      },
      {
        "id": "opt-05",
        "text": "Pointer-based memory model allowing host/device sharing via malloc_device/host/shared",
        "explanation": "Incorrect. Refers to 'SYCL USM' (SYCL): Simplifies porting pointer-heavy C++/CUDA code to SYCL."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "present(arr[0:n]) (OpenACC): Asserts that an array is already allocated and valid on the accelerator device Practical use: Prevents duplicate copies inside nested helper functions.",
    "example": "Prevents duplicate copies inside nested helper functions",
    "examTrap": "Program aborts at runtime if present() data was never mapped",
    "keyTakeaway": "present(arr[0:n]): Asserts that an array is already allocated and valid on the accelerator device",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q043",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-data-sync"
    ],
    "topic": "OpenACC",
    "subtopic": "Data Sync",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **#pragma acc update** in OpenACC?",
    "options": [
      {
        "id": "opt-01",
        "text": "Transfers data synchronously between host RAM and device VRAM with direction flags",
        "explanation": "Incorrect. Refers to 'cudaMemcpy' (CUDA): Uses cudaMemcpyHostToDevice and cudaMemcpyDeviceToHost."
      },
      {
        "id": "opt-02",
        "text": "Explicitly synchronizes modified array data between host and device inside a data region",
        "explanation": "Correct definition of #pragma acc update."
      },
      {
        "id": "opt-03",
        "text": "Vendor-tuned math library implementing BLAS, LAPACK, FFT, and sparse solvers",
        "explanation": "Incorrect. Refers to 'Intel oneMKL' (Math Libraries): Drops in as a high-speed backend for C/C++/Python apps."
      },
      {
        "id": "opt-04",
        "text": "Flattens k tightly nested loops into a single larger iteration space",
        "explanation": "Incorrect. Refers to 'collapse(k)' (OpenACC): Exposes more parallelism for 2D/3D stencil and matrix loops."
      },
      {
        "id": "opt-05",
        "text": "Periodically saves simulation state to storage to resume after node failure",
        "explanation": "Incorrect. Refers to 'Application Checkpointing' (Optimization): Essential for multi-day petascale/exascale runs."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "#pragma acc update (OpenACC): Explicitly synchronizes modified array data between host and device inside a data region Practical use: Use update device(a) or update self(a) to refresh selectively.",
    "example": "Use update device(a) or update self(a) to refresh selectively",
    "examTrap": "Do not exit and re-enter a data region just to refresh one array",
    "keyTakeaway": "#pragma acc update: Explicitly synchronizes modified array data between host and device inside a data region",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q044",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-loop-clauses"
    ],
    "topic": "OpenACC",
    "subtopic": "Loop Clauses",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **collapse(k)** in OpenACC?",
    "options": [
      {
        "id": "opt-01",
        "text": "Shows parent-child call relationships and inclusive execution time per function",
        "explanation": "Incorrect. Refers to 'gprof Call Graph' (Profiling): Identifies which caller triggers an expensive leaf routine."
      },
      {
        "id": "opt-02",
        "text": "Flattens k tightly nested loops into a single larger iteration space",
        "explanation": "Correct definition of collapse(k)."
      },
      {
        "id": "opt-03",
        "text": "Ratio of FLOPs performed to bytes transferred from off-chip memory (FLOP/byte)",
        "explanation": "Incorrect. Refers to 'Arithmetic Intensity (AI)' (Performance Modeling): Determines whether a kernel is compute-bound or memory-bound."
      },
      {
        "id": "opt-04",
        "text": "Per-work-item private storage typically mapped to fast hardware registers",
        "explanation": "Incorrect. Refers to 'OpenCL __private Memory' (OpenCL): Holds loop counters and local scalar accumulators."
      },
      {
        "id": "opt-05",
        "text": "Launches OpenACC kernels or transfers asynchronously on queue q and syncs with wait",
        "explanation": "Incorrect. Refers to 'async(q) & wait(q)' (OpenACC): Overlaps CPU work, PCIe transfers, and GPU compute."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "collapse(k) (OpenACC): Flattens k tightly nested loops into a single larger iteration space Practical use: Exposes more parallelism for 2D/3D stencil and matrix loops.",
    "example": "Exposes more parallelism for 2D/3D stencil and matrix loops",
    "examTrap": "Only valid on tightly nested loops with no intervening code",
    "keyTakeaway": "collapse(k): Flattens k tightly nested loops into a single larger iteration space",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q045",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-async-execution"
    ],
    "topic": "OpenACC",
    "subtopic": "Async Execution",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **async(q) & wait(q)** in OpenACC?",
    "options": [
      {
        "id": "opt-01",
        "text": "Multiple threads in a warp access distinct addresses mapping to the same bank simultaneously",
        "explanation": "Incorrect. Refers to 'Shared Memory Bank Conflicts' (CUDA): Resolved by padding 2D shared arrays like tile[32][33]."
      },
      {
        "id": "opt-02",
        "text": "Launches OpenACC kernels or transfers asynchronously on queue q and syncs with wait",
        "explanation": "Correct definition of async(q) & wait(q)."
      },
      {
        "id": "opt-03",
        "text": "Allocates on GPU on entry and copies computed results back to host on exit",
        "explanation": "Incorrect. Refers to 'copyout(arr[0:n])' (OpenACC): Used for write-only output arrays to avoid H2D transfer."
      },
      {
        "id": "opt-04",
        "text": "Lockstep SIMT execution group of 64 threads on AMD GCN/CDNA GPUs (32 or 64 on RDNA)",
        "explanation": "Incorrect. Refers to 'AMD Wavefront' (AMD Architecture): Hardware scheduling equivalent of an NVIDIA 32-thread warp."
      },
      {
        "id": "opt-05",
        "text": "Pins threaded processes to specific physical CPU cores to prevent migration",
        "explanation": "Incorrect. Refers to 'likwid-pin' (Benchmarking): Eliminates cache thrashing and stabilizes timings."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "async(q) & wait(q) (OpenACC): Launches OpenACC kernels or transfers asynchronously on queue q and syncs with wait Practical use: Overlaps CPU work, PCIe transfers, and GPU compute.",
    "example": "Overlaps CPU work, PCIe transfers, and GPU compute",
    "examTrap": "Forgetting wait() before host read creates a race condition",
    "keyTakeaway": "async(q) & wait(q): Launches OpenACC kernels or transfers asynchronously on queue q and syncs with wait",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q046",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-hierarchy"
    ],
    "topic": "OpenCL",
    "subtopic": "Hierarchy",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **OpenCL NDRange** in OpenCL?",
    "options": [
      {
        "id": "opt-01",
        "text": "Models speedup when problem size scales with processor count while work per processor stays fixed",
        "explanation": "Incorrect. Refers to 'Gustafson's Law (Weak Scaling)' (Performance Modeling): Runs higher-resolution simulations in constant wall-clock time."
      },
      {
        "id": "opt-02",
        "text": "Environment object managing devices, command queues, memory buffers, and compiled kernels",
        "explanation": "Incorrect. Refers to 'OpenCL Context' (OpenCL): Groups resources on a selected CPU/GPU/FPGA platform."
      },
      {
        "id": "opt-03",
        "text": "Fast on-chip scratchpad shared among work-items within the same work-group",
        "explanation": "Incorrect. Refers to 'OpenCL __local Memory' (OpenCL): Stores reused tiles during matrix multiply to cut DRAM traffic."
      },
      {
        "id": "opt-04",
        "text": "AMD high-bandwidth coherent interconnect linking CPUs, GPUs, and chiplets within HPC nodes",
        "explanation": "Incorrect. Refers to 'AMD Infinity Fabric' (AMD Architecture): Speeds up multi-GPU collectives and CPU-GPU unified access."
      },
      {
        "id": "opt-05",
        "text": "N-dimensional index space defining the total grid of work-items executed by an OpenCL kernel",
        "explanation": "Correct definition of OpenCL NDRange."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "OpenCL NDRange (OpenCL): N-dimensional index space defining the total grid of work-items executed by an OpenCL kernel Practical use: Maps 1D, 2D, or 3D scientific grids onto parallel device threads.",
    "example": "Maps 1D, 2D, or 3D scientific grids onto parallel device threads",
    "examTrap": "Do not confuse global work size with local workgroup size",
    "keyTakeaway": "OpenCL NDRange: N-dimensional index space defining the total grid of work-items executed by an OpenCL kernel",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q047",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-hierarchy"
    ],
    "topic": "OpenCL",
    "subtopic": "Hierarchy",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Work-Item & Work-Group** in OpenCL?",
    "options": [
      {
        "id": "opt-01",
        "text": "Vendor-tuned math library implementing BLAS, LAPACK, FFT, and sparse solvers",
        "explanation": "Incorrect. Refers to 'Intel oneMKL' (Math Libraries): Drops in as a high-speed backend for C/C++/Python apps."
      },
      {
        "id": "opt-02",
        "text": "Environment object managing devices, command queues, memory buffers, and compiled kernels",
        "explanation": "Incorrect. Refers to 'OpenCL Context' (OpenCL): Groups resources on a selected CPU/GPU/FPGA platform."
      },
      {
        "id": "opt-03",
        "text": "Work-item is a single thread; work-group is a block of work-items sharing local memory",
        "explanation": "Correct definition of Work-Item & Work-Group."
      },
      {
        "id": "opt-04",
        "text": "Shows parent-child call relationships and inclusive execution time per function",
        "explanation": "Incorrect. Refers to 'gprof Call Graph' (Profiling): Identifies which caller triggers an expensive leaf routine."
      },
      {
        "id": "opt-05",
        "text": "Single pointer accessible by CPU and GPU via cudaMallocManaged with driver migration",
        "explanation": "Incorrect. Refers to 'Unified Memory' (CUDA): Simplifies initial code porting and prototyping."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Work-Item & Work-Group (OpenCL): Work-item is a single thread; work-group is a block of work-items sharing local memory Practical use: Enables tiled matrix multiplication with local memory reuse.",
    "example": "Enables tiled matrix multiplication with local memory reuse",
    "examTrap": "barrier() only synchronizes within the same work-group",
    "keyTakeaway": "Work-Item & Work-Group: Work-item is a single thread; work-group is a block of work-items sharing local memory",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q048",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-memory-model"
    ],
    "topic": "OpenCL",
    "subtopic": "Memory Model",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **OpenCL __local Memory** in OpenCL?",
    "options": [
      {
        "id": "opt-01",
        "text": "N-dimensional index space defining the total grid of work-items executed by an OpenCL kernel",
        "explanation": "Incorrect. Refers to 'OpenCL NDRange' (OpenCL): Maps 1D, 2D, or 3D scientific grids onto parallel device threads."
      },
      {
        "id": "opt-02",
        "text": "Ordered sequence of GPU operations that may overlap with other streams",
        "explanation": "Incorrect. Refers to 'CUDA Streams' (CUDA): Pipelines H2D copy, compute, and D2H copy for data chunks."
      },
      {
        "id": "opt-03",
        "text": "Fast on-chip scratchpad shared among work-items within the same work-group",
        "explanation": "Correct definition of OpenCL __local Memory."
      },
      {
        "id": "opt-04",
        "text": "Launches OpenACC kernels or transfers asynchronously on queue q and syncs with wait",
        "explanation": "Incorrect. Refers to 'async(q) & wait(q)' (OpenACC): Overlaps CPU work, PCIe transfers, and GPU compute."
      },
      {
        "id": "opt-05",
        "text": "Read-only memory backed by a per-SM constant cache optimized for uniform warp broadcasts",
        "explanation": "Incorrect. Refers to '__constant__ Memory' (CUDA): Stores filter weights, lookup constants, and parameters."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "OpenCL __local Memory (OpenCL): Fast on-chip scratchpad shared among work-items within the same work-group Practical use: Stores reused tiles during matrix multiply to cut DRAM traffic.",
    "example": "Stores reused tiles during matrix multiply to cut DRAM traffic",
    "examTrap": "Not visible to work-items in other work-groups",
    "keyTakeaway": "OpenCL __local Memory: Fast on-chip scratchpad shared among work-items within the same work-group",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q049",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-memory-model"
    ],
    "topic": "OpenCL",
    "subtopic": "Memory Model",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **OpenCL __private Memory** in OpenCL?",
    "options": [
      {
        "id": "opt-01",
        "text": "CUDA runtime functions allocating and releasing device global memory (VRAM)",
        "explanation": "Incorrect. Refers to 'cudaMalloc & cudaFree' (CUDA): Allocates GPU input/output arrays from host C/C++ code."
      },
      {
        "id": "opt-02",
        "text": "Launches OpenACC kernels or transfers asynchronously on queue q and syncs with wait",
        "explanation": "Incorrect. Refers to 'async(q) & wait(q)' (OpenACC): Overlaps CPU work, PCIe transfers, and GPU compute."
      },
      {
        "id": "opt-03",
        "text": "Running untimed iterations before timing to warm caches and stabilize clocks",
        "explanation": "Incorrect. Refers to 'Benchmark Warm-up' (Benchmarking): Ensures reproducible HPC performance measurements."
      },
      {
        "id": "opt-04",
        "text": "Structured data region directive keeping arrays resident on device across multiple compute regions",
        "explanation": "Incorrect. Refers to '#pragma acc data' (OpenACC): Eliminates redundant host-device copies between consecutive loops."
      },
      {
        "id": "opt-05",
        "text": "Per-work-item private storage typically mapped to fast hardware registers",
        "explanation": "Correct definition of OpenCL __private Memory."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "OpenCL __private Memory (OpenCL): Per-work-item private storage typically mapped to fast hardware registers Practical use: Holds loop counters and local scalar accumulators.",
    "example": "Holds loop counters and local scalar accumulators",
    "examTrap": "Excessive private arrays spill to slow global memory",
    "keyTakeaway": "OpenCL __private Memory: Per-work-item private storage typically mapped to fast hardware registers",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q050",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-runtime"
    ],
    "topic": "OpenCL",
    "subtopic": "Runtime",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **OpenCL Context** in OpenCL?",
    "options": [
      {
        "id": "opt-01",
        "text": "Core parallel compute block in an NVIDIA GPU with CUDA cores, Tensor cores, registers, and shared memory",
        "explanation": "Incorrect. Refers to 'Streaming Multiprocessor (SM)' (NVIDIA Architecture): Executes one or more resident thread blocks concurrently."
      },
      {
        "id": "opt-02",
        "text": "Vendor-tuned math library implementing BLAS, LAPACK, FFT, and sparse solvers",
        "explanation": "Incorrect. Refers to 'Intel oneMKL' (Math Libraries): Drops in as a high-speed backend for C/C++/Python apps."
      },
      {
        "id": "opt-03",
        "text": "Environment object managing devices, command queues, memory buffers, and compiled kernels",
        "explanation": "Correct definition of OpenCL Context."
      },
      {
        "id": "opt-04",
        "text": "Pins threaded processes to specific physical CPU cores to prevent migration",
        "explanation": "Incorrect. Refers to 'likwid-pin' (Benchmarking): Eliminates cache thrashing and stabilizes timings."
      },
      {
        "id": "opt-05",
        "text": "Object passed to queue.submit lambda to register accessors and launch parallel_for",
        "explanation": "Incorrect. Refers to 'command_group handler' (SYCL): Declares exact data read/write requirements to the scheduler."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "OpenCL Context (OpenCL): Environment object managing devices, command queues, memory buffers, and compiled kernels Practical use: Groups resources on a selected CPU/GPU/FPGA platform.",
    "example": "Groups resources on a selected CPU/GPU/FPGA platform",
    "examTrap": "Buffers cannot be shared across unrelated contexts directly",
    "keyTakeaway": "OpenCL Context: Environment object managing devices, command queues, memory buffers, and compiled kernels",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q051",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-device-selection"
    ],
    "topic": "SYCL",
    "subtopic": "Device Selection",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **sycl::gpu_selector_v** in SYCL?",
    "options": [
      {
        "id": "opt-01",
        "text": "Promises the compiler that pointers do not alias overlapping memory",
        "explanation": "Incorrect. Refers to '__restrict__' (CUDA): Enables read-only cache loads and better scheduling."
      },
      {
        "id": "opt-02",
        "text": "Device selector instructing a SYCL queue to target an available GPU accelerator",
        "explanation": "Correct definition of sycl::gpu_selector_v."
      },
      {
        "id": "opt-03",
        "text": "2D execution range specifying global range and local work-group size for tiled kernels",
        "explanation": "Incorrect. Refers to 'sycl::nd_range<2>' (SYCL): Enables local_accessor shared-memory tiling in matrix multiply."
      },
      {
        "id": "opt-04",
        "text": "Core parallel compute block in an NVIDIA GPU with CUDA cores, Tensor cores, registers, and shared memory",
        "explanation": "Incorrect. Refers to 'Streaming Multiprocessor (SM)' (NVIDIA Architecture): Executes one or more resident thread blocks concurrently."
      },
      {
        "id": "opt-05",
        "text": "Processor optimizing single-thread speed using large caches, branch predictors, and out-of-order execution",
        "explanation": "Incorrect. Refers to 'Latency-Oriented CPU' (Accelerator Architecture): Best for OS scheduling, serial logic, and branch-heavy control code."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "sycl::gpu_selector_v (SYCL): Device selector instructing a SYCL queue to target an available GPU accelerator Practical use: Selects heterogeneous hardware portably at runtime.",
    "example": "Selects heterogeneous hardware portably at runtime",
    "examTrap": "Throws if no GPU runtime backend is available",
    "keyTakeaway": "sycl::gpu_selector_v: Device selector instructing a SYCL queue to target an available GPU accelerator",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q052",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-memory-model"
    ],
    "topic": "SYCL",
    "subtopic": "Memory Model",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **SYCL USM** in SYCL?",
    "options": [
      {
        "id": "opt-01",
        "text": "OS allocates physical memory pages on the NUMA node of the thread first writing them",
        "explanation": "Incorrect. Refers to 'NUMA First-Touch Policy' (Optimization): Initialize arrays in parallel with compute thread binding."
      },
      {
        "id": "opt-02",
        "text": "Host RAM allocated via cudaMallocHost that cannot be paged out to disk",
        "explanation": "Incorrect. Refers to 'Pinned Host Memory' (CUDA): Enables faster PCIe DMA and true async stream overlap."
      },
      {
        "id": "opt-03",
        "text": "Pins threaded processes to specific physical CPU cores to prevent migration",
        "explanation": "Incorrect. Refers to 'likwid-pin' (Benchmarking): Eliminates cache thrashing and stabilizes timings."
      },
      {
        "id": "opt-04",
        "text": "Enables aggressive loop optimization, auto-vectorization, and host-specific SIMD instructions",
        "explanation": "Incorrect. Refers to 'GCC -O3 & -march=native' (Optimization): First low-effort step for AVX2/AVX-512 performance."
      },
      {
        "id": "opt-05",
        "text": "Pointer-based memory model allowing host/device sharing via malloc_device/host/shared",
        "explanation": "Correct definition of SYCL USM."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "SYCL USM (SYCL): Pointer-based memory model allowing host/device sharing via malloc_device/host/shared Practical use: Simplifies porting pointer-heavy C++/CUDA code to SYCL.",
    "example": "Simplifies porting pointer-heavy C++/CUDA code to SYCL",
    "examTrap": "USM requires explicit event dependencies unlike buffer DAGs",
    "keyTakeaway": "SYCL USM: Pointer-based memory model allowing host/device sharing via malloc_device/host/shared",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q053",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-parallelism"
    ],
    "topic": "SYCL",
    "subtopic": "Parallelism",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **sycl::nd_range<2>** in SYCL?",
    "options": [
      {
        "id": "opt-01",
        "text": "Enables aggressive loop optimization, auto-vectorization, and host-specific SIMD instructions",
        "explanation": "Incorrect. Refers to 'GCC -O3 & -march=native' (Optimization): First low-effort step for AVX2/AVX-512 performance."
      },
      {
        "id": "opt-02",
        "text": "Prints active call stack frames at the point of a crash or breakpoint",
        "explanation": "Incorrect. Refers to 'GDB bt (backtrace)' (Debugging): Pinpoints the exact source line causing a segfault."
      },
      {
        "id": "opt-03",
        "text": "Exchanges register values directly between threads inside the same warp",
        "explanation": "Incorrect. Refers to '__shfl_down_sync' (CUDA): Enables ultra-fast warp-level tree reductions."
      },
      {
        "id": "opt-04",
        "text": "AMD high-bandwidth coherent interconnect linking CPUs, GPUs, and chiplets within HPC nodes",
        "explanation": "Incorrect. Refers to 'AMD Infinity Fabric' (AMD Architecture): Speeds up multi-GPU collectives and CPU-GPU unified access."
      },
      {
        "id": "opt-05",
        "text": "2D execution range specifying global range and local work-group size for tiled kernels",
        "explanation": "Correct definition of sycl::nd_range<2>."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "sycl::nd_range<2> (SYCL): 2D execution range specifying global range and local work-group size for tiled kernels Practical use: Enables local_accessor shared-memory tiling in matrix multiply.",
    "example": "Enables local_accessor shared-memory tiling in matrix multiply",
    "examTrap": "Global range must be divisible by local range",
    "keyTakeaway": "sycl::nd_range<2>: 2D execution range specifying global range and local work-group size for tiled kernels",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q054",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-synchronization"
    ],
    "topic": "SYCL",
    "subtopic": "Synchronization",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **sycl::local_accessor** in SYCL?",
    "options": [
      {
        "id": "opt-01",
        "text": "Models speedup when problem size scales with processor count while work per processor stays fixed",
        "explanation": "Incorrect. Refers to 'Gustafson's Law (Weak Scaling)' (Performance Modeling): Runs higher-resolution simulations in constant wall-clock time."
      },
      {
        "id": "opt-02",
        "text": "Pauses execution only when a boolean expression evaluates true (break 42 if i==999)",
        "explanation": "Incorrect. Refers to 'GDB Conditional Breakpoint' (Debugging): Debugs rare loop bugs without stepping thousands of times."
      },
      {
        "id": "opt-03",
        "text": "Pointer-based memory model allowing host/device sharing via malloc_device/host/shared",
        "explanation": "Incorrect. Refers to 'SYCL USM' (SYCL): Simplifies porting pointer-heavy C++/CUDA code to SYCL."
      },
      {
        "id": "opt-04",
        "text": "Transfers data synchronously between host RAM and device VRAM with direction flags",
        "explanation": "Incorrect. Refers to 'cudaMemcpy' (CUDA): Uses cudaMemcpyHostToDevice and cudaMemcpyDeviceToHost."
      },
      {
        "id": "opt-05",
        "text": "SYCL 2020 accessor allocating fast work-group local scratchpad memory",
        "explanation": "Correct definition of sycl::local_accessor."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "sycl::local_accessor (SYCL): SYCL 2020 accessor allocating fast work-group local scratchpad memory Practical use: Reuses input matrix sub-tiles across work-items.",
    "example": "Reuses input matrix sub-tiles across work-items",
    "examTrap": "Call item.barrier() after loading a tile before reading",
    "keyTakeaway": "sycl::local_accessor: SYCL 2020 accessor allocating fast work-group local scratchpad memory",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q055",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-execution"
    ],
    "topic": "SYCL",
    "subtopic": "Execution",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **command_group handler** in SYCL?",
    "options": [
      {
        "id": "opt-01",
        "text": "Fast on-chip scratchpad shared among work-items within the same work-group",
        "explanation": "Incorrect. Refers to 'OpenCL __local Memory' (OpenCL): Stores reused tiles during matrix multiply to cut DRAM traffic."
      },
      {
        "id": "opt-02",
        "text": "Structured data region directive keeping arrays resident on device across multiple compute regions",
        "explanation": "Incorrect. Refers to '#pragma acc data' (OpenACC): Eliminates redundant host-device copies between consecutive loops."
      },
      {
        "id": "opt-03",
        "text": "Linear Algebra Package providing dense factorizations (LU, QR, Cholesky, SVD) atop BLAS",
        "explanation": "Incorrect. Refers to 'LAPACK Library' (Math Libraries): Solves linear systems and eigenvalue problems efficiently."
      },
      {
        "id": "opt-04",
        "text": "Object passed to queue.submit lambda to register accessors and launch parallel_for",
        "explanation": "Correct definition of command_group handler."
      },
      {
        "id": "opt-05",
        "text": "Periodically saves simulation state to storage to resume after node failure",
        "explanation": "Incorrect. Refers to 'Application Checkpointing' (Optimization): Essential for multi-day petascale/exascale runs."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "command_group handler (SYCL): Object passed to queue.submit lambda to register accessors and launch parallel_for Practical use: Declares exact data read/write requirements to the scheduler.",
    "example": "Declares exact data read/write requirements to the scheduler",
    "examTrap": "Cannot perform arbitrary host I/O inside device kernel lambda",
    "keyTakeaway": "command_group handler: Object passed to queue.submit lambda to register accessors and launch parallel_for",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q056",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-host-api"
    ],
    "topic": "CUDA",
    "subtopic": "Host API",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **cudaMalloc & cudaFree** in CUDA?",
    "options": [
      {
        "id": "opt-01",
        "text": "Coarsest level of parallelism in OpenACC, roughly equivalent to a CUDA thread block",
        "explanation": "Incorrect. Refers to 'OpenACC Gang' (OpenACC): Distributed across GPU SMs/CUs without cross-gang synchronization."
      },
      {
        "id": "opt-02",
        "text": "CUDA runtime functions allocating and releasing device global memory (VRAM)",
        "explanation": "Correct definition of cudaMalloc & cudaFree."
      },
      {
        "id": "opt-03",
        "text": "Middle level of parallelism inside a gang, corresponding roughly to a warp",
        "explanation": "Incorrect. Refers to 'OpenACC Worker' (OpenACC): Schedules independent work inside a gang to maximize occupancy."
      },
      {
        "id": "opt-04",
        "text": "Linear Algebra Package providing dense factorizations (LU, QR, Cholesky, SVD) atop BLAS",
        "explanation": "Incorrect. Refers to 'LAPACK Library' (Math Libraries): Solves linear systems and eigenvalue problems efficiently."
      },
      {
        "id": "opt-05",
        "text": "CLI displaying CPU sockets, cores, hyperthreads, NUMA domains, and caches",
        "explanation": "Incorrect. Refers to 'likwid-topology' (Benchmarking): Guides thread pinning and NUMA-aware allocation."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "cudaMalloc & cudaFree (CUDA): CUDA runtime functions allocating and releasing device global memory (VRAM) Practical use: Allocates GPU input/output arrays from host C/C++ code.",
    "example": "Allocates GPU input/output arrays from host C/C++ code",
    "examTrap": "Passing a host pointer to a non-UM GPU kernel crashes",
    "keyTakeaway": "cudaMalloc & cudaFree: CUDA runtime functions allocating and releasing device global memory (VRAM)",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 11-12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q057",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-host-api"
    ],
    "topic": "CUDA",
    "subtopic": "Host API",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **cudaMemcpy** in CUDA?",
    "options": [
      {
        "id": "opt-01",
        "text": "Multiple threads in a warp access distinct addresses mapping to the same bank simultaneously",
        "explanation": "Incorrect. Refers to 'Shared Memory Bank Conflicts' (CUDA): Resolved by padding 2D shared arrays like tile[32][33]."
      },
      {
        "id": "opt-02",
        "text": "Finest SIMD/SIMT level of parallelism executing in lockstep inside a worker",
        "explanation": "Incorrect. Refers to 'OpenACC Vector' (OpenACC): Applied to innermost contiguous loops for coalesced memory access."
      },
      {
        "id": "opt-03",
        "text": "Transfers data synchronously between host RAM and device VRAM with direction flags",
        "explanation": "Correct definition of cudaMemcpy."
      },
      {
        "id": "opt-04",
        "text": "Single Instruction Multiple Threads where one instruction executes across all threads in a warp or wavefront",
        "explanation": "Incorrect. Refers to 'SIMT Execution Model' (Accelerator Architecture): Maps scalar-style thread code onto wide SIMD GPU hardware."
      },
      {
        "id": "opt-05",
        "text": "Pauses execution only when a boolean expression evaluates true (break 42 if i==999)",
        "explanation": "Incorrect. Refers to 'GDB Conditional Breakpoint' (Debugging): Debugs rare loop bugs without stepping thousands of times."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "cudaMemcpy (CUDA): Transfers data synchronously between host RAM and device VRAM with direction flags Practical use: Uses cudaMemcpyHostToDevice and cudaMemcpyDeviceToHost.",
    "example": "Uses cudaMemcpyHostToDevice and cudaMemcpyDeviceToHost",
    "examTrap": "Synchronous copy blocks host thread until complete",
    "keyTakeaway": "cudaMemcpy: Transfers data synchronously between host RAM and device VRAM with direction flags",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 11-12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q058",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-memory"
    ],
    "topic": "CUDA",
    "subtopic": "Memory",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Pinned Host Memory** in CUDA?",
    "options": [
      {
        "id": "opt-01",
        "text": "Indivisible read-modify-write addition on shared or global memory",
        "explanation": "Incorrect. Refers to 'atomicAdd' (CUDA): Prevents lost updates in histograms and parallel sums."
      },
      {
        "id": "opt-02",
        "text": "Single pointer accessible by CPU and GPU via cudaMallocManaged with driver migration",
        "explanation": "Incorrect. Refers to 'Unified Memory' (CUDA): Simplifies initial code porting and prototyping."
      },
      {
        "id": "opt-03",
        "text": "Host RAM allocated via cudaMallocHost that cannot be paged out to disk",
        "explanation": "Correct definition of Pinned Host Memory."
      },
      {
        "id": "opt-04",
        "text": "Work-item is a single thread; work-group is a block of work-items sharing local memory",
        "explanation": "Incorrect. Refers to 'Work-Item & Work-Group' (OpenCL): Enables tiled matrix multiplication with local memory reuse."
      },
      {
        "id": "opt-05",
        "text": "Ratio of FLOPs performed to bytes transferred from off-chip memory (FLOP/byte)",
        "explanation": "Incorrect. Refers to 'Arithmetic Intensity (AI)' (Performance Modeling): Determines whether a kernel is compute-bound or memory-bound."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Pinned Host Memory (CUDA): Host RAM allocated via cudaMallocHost that cannot be paged out to disk Practical use: Enables faster PCIe DMA and true async stream overlap.",
    "example": "Enables faster PCIe DMA and true async stream overlap",
    "examTrap": "Over-allocating pinned memory degrades host OS performance",
    "keyTakeaway": "Pinned Host Memory: Host RAM allocated via cudaMallocHost that cannot be paged out to disk",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 13-14"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q059",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-memory"
    ],
    "topic": "CUDA",
    "subtopic": "Memory",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Unified Memory** in CUDA?",
    "options": [
      {
        "id": "opt-01",
        "text": "Promises the compiler that pointers do not alias overlapping memory",
        "explanation": "Incorrect. Refers to '__restrict__' (CUDA): Enables read-only cache loads and better scheduling."
      },
      {
        "id": "opt-02",
        "text": "SYCL 2020 accessor allocating fast work-group local scratchpad memory",
        "explanation": "Incorrect. Refers to 'sycl::local_accessor' (SYCL): Reuses input matrix sub-tiles across work-items."
      },
      {
        "id": "opt-03",
        "text": "Single Instruction Multiple Threads where one instruction executes across all threads in a warp or wavefront",
        "explanation": "Incorrect. Refers to 'SIMT Execution Model' (Accelerator Architecture): Maps scalar-style thread code onto wide SIMD GPU hardware."
      },
      {
        "id": "opt-04",
        "text": "Single pointer accessible by CPU and GPU via cudaMallocManaged with driver migration",
        "explanation": "Correct definition of Unified Memory."
      },
      {
        "id": "opt-05",
        "text": "Indivisible read-modify-write addition on shared or global memory",
        "explanation": "Incorrect. Refers to 'atomicAdd' (CUDA): Prevents lost updates in histograms and parallel sums."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Unified Memory (CUDA): Single pointer accessible by CPU and GPU via cudaMallocManaged with driver migration Practical use: Simplifies initial code porting and prototyping.",
    "example": "Simplifies initial code porting and prototyping",
    "examTrap": "Alternating CPU/GPU access triggers costly page thrashing",
    "keyTakeaway": "Unified Memory: Single pointer accessible by CPU and GPU via cudaMallocManaged with driver migration",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 13-14"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q060",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-memory"
    ],
    "topic": "CUDA",
    "subtopic": "Memory",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Shared Memory Bank Conflicts** in CUDA?",
    "options": [
      {
        "id": "opt-01",
        "text": "Running untimed iterations before timing to warm caches and stabilize clocks",
        "explanation": "Incorrect. Refers to 'Benchmark Warm-up' (Benchmarking): Ensures reproducible HPC performance measurements."
      },
      {
        "id": "opt-02",
        "text": "Core parallel compute block in an NVIDIA GPU with CUDA cores, Tensor cores, registers, and shared memory",
        "explanation": "Incorrect. Refers to 'Streaming Multiprocessor (SM)' (NVIDIA Architecture): Executes one or more resident thread blocks concurrently."
      },
      {
        "id": "opt-03",
        "text": "Prints active call stack frames at the point of a crash or breakpoint",
        "explanation": "Incorrect. Refers to 'GDB bt (backtrace)' (Debugging): Pinpoints the exact source line causing a segfault."
      },
      {
        "id": "opt-04",
        "text": "Ratio of FLOPs performed to bytes transferred from off-chip memory (FLOP/byte)",
        "explanation": "Incorrect. Refers to 'Arithmetic Intensity (AI)' (Performance Modeling): Determines whether a kernel is compute-bound or memory-bound."
      },
      {
        "id": "opt-05",
        "text": "Multiple threads in a warp access distinct addresses mapping to the same bank simultaneously",
        "explanation": "Correct definition of Shared Memory Bank Conflicts."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Shared Memory Bank Conflicts (CUDA): Multiple threads in a warp access distinct addresses mapping to the same bank simultaneously Practical use: Resolved by padding 2D shared arrays like tile[32][33].",
    "example": "Resolved by padding 2D shared arrays like tile[32][33]",
    "examTrap": "Broadcasting the exact same address is NOT a bank conflict",
    "keyTakeaway": "Shared Memory Bank Conflicts: Multiple threads in a warp access distinct addresses mapping to the same bank simultaneously",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 13-14"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q061",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-execution"
    ],
    "topic": "CUDA",
    "subtopic": "Execution",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **CUDA Streams** in CUDA?",
    "options": [
      {
        "id": "opt-01",
        "text": "Ordered sequence of GPU operations that may overlap with other streams",
        "explanation": "Correct definition of CUDA Streams."
      },
      {
        "id": "opt-02",
        "text": "Allocates uninitialized device workspace memory with no H2D or D2H transfers",
        "explanation": "Incorrect. Refers to 'create(arr[0:n])' (OpenACC): Ideal for temporary scratch buffers between GPU kernels."
      },
      {
        "id": "opt-03",
        "text": "Launches OpenACC kernels or transfers asynchronously on queue q and syncs with wait",
        "explanation": "Incorrect. Refers to 'async(q) & wait(q)' (OpenACC): Overlaps CPU work, PCIe transfers, and GPU compute."
      },
      {
        "id": "opt-04",
        "text": "Flattens k tightly nested loops into a single larger iteration space",
        "explanation": "Incorrect. Refers to 'collapse(k)' (OpenACC): Exposes more parallelism for 2D/3D stencil and matrix loops."
      },
      {
        "id": "opt-05",
        "text": "High-speed direct GPU-to-GPU interconnect offering higher bandwidth and lower latency than PCIe",
        "explanation": "Incorrect. Refers to 'NVIDIA NVLink' (Interconnects): Accelerates multi-GPU AllReduce and peer-to-peer transfers."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "CUDA Streams (CUDA): Ordered sequence of GPU operations that may overlap with other streams Practical use: Pipelines H2D copy, compute, and D2H copy for data chunks.",
    "example": "Pipelines H2D copy, compute, and D2H copy for data chunks",
    "examTrap": "Default stream 0 can serialize non-blocking streams",
    "keyTakeaway": "CUDA Streams: Ordered sequence of GPU operations that may overlap with other streams",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 13-14"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q062",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-memory"
    ],
    "topic": "CUDA",
    "subtopic": "Memory",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **__constant__ Memory** in CUDA?",
    "options": [
      {
        "id": "opt-01",
        "text": "Running untimed iterations before timing to warm caches and stabilize clocks",
        "explanation": "Incorrect. Refers to 'Benchmark Warm-up' (Benchmarking): Ensures reproducible HPC performance measurements."
      },
      {
        "id": "opt-02",
        "text": "Models speedup when problem size scales with processor count while work per processor stays fixed",
        "explanation": "Incorrect. Refers to 'Gustafson's Law (Weak Scaling)' (Performance Modeling): Runs higher-resolution simulations in constant wall-clock time."
      },
      {
        "id": "opt-03",
        "text": "Pauses execution only when a boolean expression evaluates true (break 42 if i==999)",
        "explanation": "Incorrect. Refers to 'GDB Conditional Breakpoint' (Debugging): Debugs rare loop bugs without stepping thousands of times."
      },
      {
        "id": "opt-04",
        "text": "Read-only memory backed by a per-SM constant cache optimized for uniform warp broadcasts",
        "explanation": "Correct definition of __constant__ Memory."
      },
      {
        "id": "opt-05",
        "text": "Periodically saves simulation state to storage to resume after node failure",
        "explanation": "Incorrect. Refers to 'Application Checkpointing' (Optimization): Essential for multi-day petascale/exascale runs."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "__constant__ Memory (CUDA): Read-only memory backed by a per-SM constant cache optimized for uniform warp broadcasts Practical use: Stores filter weights, lookup constants, and parameters.",
    "example": "Stores filter weights, lookup constants, and parameters",
    "examTrap": "Divergent addresses serialize constant-cache reads",
    "keyTakeaway": "__constant__ Memory: Read-only memory backed by a per-SM constant cache optimized for uniform warp broadcasts",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 13-14"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q063",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-atomics"
    ],
    "topic": "CUDA",
    "subtopic": "Atomics",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **atomicAdd** in CUDA?",
    "options": [
      {
        "id": "opt-01",
        "text": "Finest SIMD/SIMT level of parallelism executing in lockstep inside a worker",
        "explanation": "Incorrect. Refers to 'OpenACC Vector' (OpenACC): Applied to innermost contiguous loops for coalesced memory access."
      },
      {
        "id": "opt-02",
        "text": "Indivisible read-modify-write addition on shared or global memory",
        "explanation": "Correct definition of atomicAdd."
      },
      {
        "id": "opt-03",
        "text": "Allocates uninitialized device workspace memory with no H2D or D2H transfers",
        "explanation": "Incorrect. Refers to 'create(arr[0:n])' (OpenACC): Ideal for temporary scratch buffers between GPU kernels."
      },
      {
        "id": "opt-04",
        "text": "Environment object managing devices, command queues, memory buffers, and compiled kernels",
        "explanation": "Incorrect. Refers to 'OpenCL Context' (OpenCL): Groups resources on a selected CPU/GPU/FPGA platform."
      },
      {
        "id": "opt-05",
        "text": "CUDA runtime functions allocating and releasing device global memory (VRAM)",
        "explanation": "Incorrect. Refers to 'cudaMalloc & cudaFree' (CUDA): Allocates GPU input/output arrays from host C/C++ code."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "atomicAdd (CUDA): Indivisible read-modify-write addition on shared or global memory Practical use: Prevents lost updates in histograms and parallel sums.",
    "example": "Prevents lost updates in histograms and parallel sums",
    "examTrap": "Heavy contention on one address severely serializes warps",
    "keyTakeaway": "atomicAdd: Indivisible read-modify-write addition on shared or global memory",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 13-14"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q064",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-error-handling"
    ],
    "topic": "CUDA",
    "subtopic": "Error Handling",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **cudaGetLastError** in CUDA?",
    "options": [
      {
        "id": "opt-01",
        "text": "SYCL 2020 accessor allocating fast work-group local scratchpad memory",
        "explanation": "Incorrect. Refers to 'sycl::local_accessor' (SYCL): Reuses input matrix sub-tiles across work-items."
      },
      {
        "id": "opt-02",
        "text": "Explicitly synchronizes modified array data between host and device inside a data region",
        "explanation": "Incorrect. Refers to '#pragma acc update' (OpenACC): Use update device(a) or update self(a) to refresh selectively."
      },
      {
        "id": "opt-03",
        "text": "Finest SIMD/SIMT level of parallelism executing in lockstep inside a worker",
        "explanation": "Incorrect. Refers to 'OpenACC Vector' (OpenACC): Applied to innermost contiguous loops for coalesced memory access."
      },
      {
        "id": "opt-04",
        "text": "Transfers data synchronously between host RAM and device VRAM with direction flags",
        "explanation": "Incorrect. Refers to 'cudaMemcpy' (CUDA): Uses cudaMemcpyHostToDevice and cudaMemcpyDeviceToHost."
      },
      {
        "id": "opt-05",
        "text": "Checks synchronous kernel launch errors and asynchronous execution failures",
        "explanation": "Correct definition of cudaGetLastError."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "cudaGetLastError (CUDA): Checks synchronous kernel launch errors and asynchronous execution failures Practical use: Wrap CUDA calls with an error-checking macro.",
    "example": "Wrap CUDA calls with an error-checking macro",
    "examTrap": "Kernel launches are async; sync to catch execution errors",
    "keyTakeaway": "cudaGetLastError: Checks synchronous kernel launch errors and asynchronous execution failures",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 11-14"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q065",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-warp-primitives"
    ],
    "topic": "CUDA",
    "subtopic": "Warp Primitives",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **__shfl_down_sync** in CUDA?",
    "options": [
      {
        "id": "opt-01",
        "text": "Launches OpenACC kernels or transfers asynchronously on queue q and syncs with wait",
        "explanation": "Incorrect. Refers to 'async(q) & wait(q)' (OpenACC): Overlaps CPU work, PCIe transfers, and GPU compute."
      },
      {
        "id": "opt-02",
        "text": "Allocates on GPU on entry and copies computed results back to host on exit",
        "explanation": "Incorrect. Refers to 'copyout(arr[0:n])' (OpenACC): Used for write-only output arrays to avoid H2D transfer."
      },
      {
        "id": "opt-03",
        "text": "Asserts that an array is already allocated and valid on the accelerator device",
        "explanation": "Incorrect. Refers to 'present(arr[0:n])' (OpenACC): Prevents duplicate copies inside nested helper functions."
      },
      {
        "id": "opt-04",
        "text": "Single pointer accessible by CPU and GPU via cudaMallocManaged with driver migration",
        "explanation": "Incorrect. Refers to 'Unified Memory' (CUDA): Simplifies initial code porting and prototyping."
      },
      {
        "id": "opt-05",
        "text": "Exchanges register values directly between threads inside the same warp",
        "explanation": "Correct definition of __shfl_down_sync."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "__shfl_down_sync (CUDA): Exchanges register values directly between threads inside the same warp Practical use: Enables ultra-fast warp-level tree reductions.",
    "example": "Enables ultra-fast warp-level tree reductions",
    "examTrap": "Requires an explicit active thread mask",
    "keyTakeaway": "__shfl_down_sync: Exchanges register values directly between threads inside the same warp",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 13-14"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q066",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-qualifiers"
    ],
    "topic": "CUDA",
    "subtopic": "Qualifiers",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **__restrict__** in CUDA?",
    "options": [
      {
        "id": "opt-01",
        "text": "Promises the compiler that pointers do not alias overlapping memory",
        "explanation": "Correct definition of __restrict__."
      },
      {
        "id": "opt-02",
        "text": "CLI displaying CPU sockets, cores, hyperthreads, NUMA domains, and caches",
        "explanation": "Incorrect. Refers to 'likwid-topology' (Benchmarking): Guides thread pinning and NUMA-aware allocation."
      },
      {
        "id": "opt-03",
        "text": "Indivisible read-modify-write addition on shared or global memory",
        "explanation": "Incorrect. Refers to 'atomicAdd' (CUDA): Prevents lost updates in histograms and parallel sums."
      },
      {
        "id": "opt-04",
        "text": "Vendor-tuned math library implementing BLAS, LAPACK, FFT, and sparse solvers",
        "explanation": "Incorrect. Refers to 'Intel oneMKL' (Math Libraries): Drops in as a high-speed backend for C/C++/Python apps."
      },
      {
        "id": "opt-05",
        "text": "Linear Algebra Package providing dense factorizations (LU, QR, Cholesky, SVD) atop BLAS",
        "explanation": "Incorrect. Refers to 'LAPACK Library' (Math Libraries): Solves linear systems and eigenvalue problems efficiently."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "__restrict__ (CUDA): Promises the compiler that pointers do not alias overlapping memory Practical use: Enables read-only cache loads and better scheduling.",
    "example": "Enables read-only cache loads and better scheduling",
    "examTrap": "Lying about aliasing causes undefined results",
    "keyTakeaway": "__restrict__: Promises the compiler that pointers do not alias overlapping memory",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 13-14"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q067",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-compiler-flags"
    ],
    "topic": "Optimization",
    "subtopic": "Compiler Flags",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **GCC -O3 & -march=native** in Optimization?",
    "options": [
      {
        "id": "opt-01",
        "text": "Vendor-tuned math library implementing BLAS, LAPACK, FFT, and sparse solvers",
        "explanation": "Incorrect. Refers to 'Intel oneMKL' (Math Libraries): Drops in as a high-speed backend for C/C++/Python apps."
      },
      {
        "id": "opt-02",
        "text": "Launches OpenACC kernels or transfers asynchronously on queue q and syncs with wait",
        "explanation": "Incorrect. Refers to 'async(q) & wait(q)' (OpenACC): Overlaps CPU work, PCIe transfers, and GPU compute."
      },
      {
        "id": "opt-03",
        "text": "Object passed to queue.submit lambda to register accessors and launch parallel_for",
        "explanation": "Incorrect. Refers to 'command_group handler' (SYCL): Declares exact data read/write requirements to the scheduler."
      },
      {
        "id": "opt-04",
        "text": "Core parallel compute block in an NVIDIA GPU with CUDA cores, Tensor cores, registers, and shared memory",
        "explanation": "Incorrect. Refers to 'Streaming Multiprocessor (SM)' (NVIDIA Architecture): Executes one or more resident thread blocks concurrently."
      },
      {
        "id": "opt-05",
        "text": "Enables aggressive loop optimization, auto-vectorization, and host-specific SIMD instructions",
        "explanation": "Correct definition of GCC -O3 & -march=native."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "GCC -O3 & -march=native (Optimization): Enables aggressive loop optimization, auto-vectorization, and host-specific SIMD instructions Practical use: First low-effort step for AVX2/AVX-512 performance.",
    "example": "First low-effort step for AVX2/AVX-512 performance",
    "examTrap": "Binaries built with -march=native may fail on older CPUs",
    "keyTakeaway": "GCC -O3 & -march=native: Enables aggressive loop optimization, auto-vectorization, and host-specific SIMD instructions",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 16"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q068",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-lapack"
    ],
    "topic": "Math Libraries",
    "subtopic": "LAPACK",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **LAPACK Library** in Math Libraries?",
    "options": [
      {
        "id": "opt-01",
        "text": "Per-work-item private storage typically mapped to fast hardware registers",
        "explanation": "Incorrect. Refers to 'OpenCL __private Memory' (OpenCL): Holds loop counters and local scalar accumulators."
      },
      {
        "id": "opt-02",
        "text": "Single Instruction Multiple Threads where one instruction executes across all threads in a warp or wavefront",
        "explanation": "Incorrect. Refers to 'SIMT Execution Model' (Accelerator Architecture): Maps scalar-style thread code onto wide SIMD GPU hardware."
      },
      {
        "id": "opt-03",
        "text": "Environment object managing devices, command queues, memory buffers, and compiled kernels",
        "explanation": "Incorrect. Refers to 'OpenCL Context' (OpenCL): Groups resources on a selected CPU/GPU/FPGA platform."
      },
      {
        "id": "opt-04",
        "text": "CUDA runtime functions allocating and releasing device global memory (VRAM)",
        "explanation": "Incorrect. Refers to 'cudaMalloc & cudaFree' (CUDA): Allocates GPU input/output arrays from host C/C++ code."
      },
      {
        "id": "opt-05",
        "text": "Linear Algebra Package providing dense factorizations (LU, QR, Cholesky, SVD) atop BLAS",
        "explanation": "Correct definition of LAPACK Library."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "LAPACK Library (Math Libraries): Linear Algebra Package providing dense factorizations (LU, QR, Cholesky, SVD) atop BLAS Practical use: Solves linear systems and eigenvalue problems efficiently.",
    "example": "Solves linear systems and eigenvalue problems efficiently",
    "examTrap": "Avoid naive triple-nested LU loops instead of LAPACK",
    "keyTakeaway": "LAPACK Library: Linear Algebra Package providing dense factorizations (LU, QR, Cholesky, SVD) atop BLAS",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 16"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q069",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-intel-mkl"
    ],
    "topic": "Math Libraries",
    "subtopic": "Intel MKL",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Intel oneMKL** in Math Libraries?",
    "options": [
      {
        "id": "opt-01",
        "text": "Processor optimizing single-thread speed using large caches, branch predictors, and out-of-order execution",
        "explanation": "Incorrect. Refers to 'Latency-Oriented CPU' (Accelerator Architecture): Best for OS scheduling, serial logic, and branch-heavy control code."
      },
      {
        "id": "opt-02",
        "text": "Transfers data synchronously between host RAM and device VRAM with direction flags",
        "explanation": "Incorrect. Refers to 'cudaMemcpy' (CUDA): Uses cudaMemcpyHostToDevice and cudaMemcpyDeviceToHost."
      },
      {
        "id": "opt-03",
        "text": "Environment object managing devices, command queues, memory buffers, and compiled kernels",
        "explanation": "Incorrect. Refers to 'OpenCL Context' (OpenCL): Groups resources on a selected CPU/GPU/FPGA platform."
      },
      {
        "id": "opt-04",
        "text": "Vendor-tuned math library implementing BLAS, LAPACK, FFT, and sparse solvers",
        "explanation": "Correct definition of Intel oneMKL."
      },
      {
        "id": "opt-05",
        "text": "Ratio of FLOPs performed to bytes transferred from off-chip memory (FLOP/byte)",
        "explanation": "Incorrect. Refers to 'Arithmetic Intensity (AI)' (Performance Modeling): Determines whether a kernel is compute-bound or memory-bound."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Intel oneMKL (Math Libraries): Vendor-tuned math library implementing BLAS, LAPACK, FFT, and sparse solvers Practical use: Drops in as a high-speed backend for C/C++/Python apps.",
    "example": "Drops in as a high-speed backend for C/C++/Python apps",
    "examTrap": "Link the threading layer matching your OpenMP runtime",
    "keyTakeaway": "Intel oneMKL: Vendor-tuned math library implementing BLAS, LAPACK, FFT, and sparse solvers",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 16"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q070",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-gprof"
    ],
    "topic": "Profiling",
    "subtopic": "gprof",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **gprof Call Graph** in Profiling?",
    "options": [
      {
        "id": "opt-01",
        "text": "Periodically saves simulation state to storage to resume after node failure",
        "explanation": "Incorrect. Refers to 'Application Checkpointing' (Optimization): Essential for multi-day petascale/exascale runs."
      },
      {
        "id": "opt-02",
        "text": "Shows parent-child call relationships and inclusive execution time per function",
        "explanation": "Correct definition of gprof Call Graph."
      },
      {
        "id": "opt-03",
        "text": "Pointer-based memory model allowing host/device sharing via malloc_device/host/shared",
        "explanation": "Incorrect. Refers to 'SYCL USM' (SYCL): Simplifies porting pointer-heavy C++/CUDA code to SYCL."
      },
      {
        "id": "opt-04",
        "text": "Prints active call stack frames at the point of a crash or breakpoint",
        "explanation": "Incorrect. Refers to 'GDB bt (backtrace)' (Debugging): Pinpoints the exact source line causing a segfault."
      },
      {
        "id": "opt-05",
        "text": "Linear Algebra Package providing dense factorizations (LU, QR, Cholesky, SVD) atop BLAS",
        "explanation": "Incorrect. Refers to 'LAPACK Library' (Math Libraries): Solves linear systems and eigenvalue problems efficiently."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "gprof Call Graph (Profiling): Shows parent-child call relationships and inclusive execution time per function Practical use: Identifies which caller triggers an expensive leaf routine.",
    "example": "Identifies which caller triggers an expensive leaf routine",
    "examTrap": "gprof does not measure GPU kernel execution time",
    "keyTakeaway": "gprof Call Graph: Shows parent-child call relationships and inclusive execution time per function",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 15"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q071",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-gdb"
    ],
    "topic": "Debugging",
    "subtopic": "GDB",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **GDB bt (backtrace)** in Debugging?",
    "options": [
      {
        "id": "opt-01",
        "text": "Prints active call stack frames at the point of a crash or breakpoint",
        "explanation": "Correct definition of GDB bt (backtrace)."
      },
      {
        "id": "opt-02",
        "text": "Flattens k tightly nested loops into a single larger iteration space",
        "explanation": "Incorrect. Refers to 'collapse(k)' (OpenACC): Exposes more parallelism for 2D/3D stencil and matrix loops."
      },
      {
        "id": "opt-03",
        "text": "Checks synchronous kernel launch errors and asynchronous execution failures",
        "explanation": "Incorrect. Refers to 'cudaGetLastError' (CUDA): Wrap CUDA calls with an error-checking macro."
      },
      {
        "id": "opt-04",
        "text": "Device selector instructing a SYCL queue to target an available GPU accelerator",
        "explanation": "Incorrect. Refers to 'sycl::gpu_selector_v' (SYCL): Selects heterogeneous hardware portably at runtime."
      },
      {
        "id": "opt-05",
        "text": "Vendor-tuned math library implementing BLAS, LAPACK, FFT, and sparse solvers",
        "explanation": "Incorrect. Refers to 'Intel oneMKL' (Math Libraries): Drops in as a high-speed backend for C/C++/Python apps."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "GDB bt (backtrace) (Debugging): Prints active call stack frames at the point of a crash or breakpoint Practical use: Pinpoints the exact source line causing a segfault.",
    "example": "Pinpoints the exact source line causing a segfault",
    "examTrap": "Requires compiling with -g for line numbers",
    "keyTakeaway": "GDB bt (backtrace): Prints active call stack frames at the point of a crash or breakpoint",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 15"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q072",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-gdb"
    ],
    "topic": "Debugging",
    "subtopic": "GDB",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **GDB Conditional Breakpoint** in Debugging?",
    "options": [
      {
        "id": "opt-01",
        "text": "Launches OpenACC kernels or transfers asynchronously on queue q and syncs with wait",
        "explanation": "Incorrect. Refers to 'async(q) & wait(q)' (OpenACC): Overlaps CPU work, PCIe transfers, and GPU compute."
      },
      {
        "id": "opt-02",
        "text": "Pointer-based memory model allowing host/device sharing via malloc_device/host/shared",
        "explanation": "Incorrect. Refers to 'SYCL USM' (SYCL): Simplifies porting pointer-heavy C++/CUDA code to SYCL."
      },
      {
        "id": "opt-03",
        "text": "Allocates on GPU on entry and copies computed results back to host on exit",
        "explanation": "Incorrect. Refers to 'copyout(arr[0:n])' (OpenACC): Used for write-only output arrays to avoid H2D transfer."
      },
      {
        "id": "opt-04",
        "text": "Single pointer accessible by CPU and GPU via cudaMallocManaged with driver migration",
        "explanation": "Incorrect. Refers to 'Unified Memory' (CUDA): Simplifies initial code porting and prototyping."
      },
      {
        "id": "opt-05",
        "text": "Pauses execution only when a boolean expression evaluates true (break 42 if i==999)",
        "explanation": "Correct definition of GDB Conditional Breakpoint."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "GDB Conditional Breakpoint (Debugging): Pauses execution only when a boolean expression evaluates true (break 42 if i==999) Practical use: Debugs rare loop bugs without stepping thousands of times.",
    "example": "Debugs rare loop bugs without stepping thousands of times",
    "examTrap": "Do not confuse = with == in condition",
    "keyTakeaway": "GDB Conditional Breakpoint: Pauses execution only when a boolean expression evaluates true (break 42 if i==999)",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 15"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q073",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-likwid"
    ],
    "topic": "Benchmarking",
    "subtopic": "LIKWID",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **likwid-topology** in Benchmarking?",
    "options": [
      {
        "id": "opt-01",
        "text": "CLI displaying CPU sockets, cores, hyperthreads, NUMA domains, and caches",
        "explanation": "Correct definition of likwid-topology."
      },
      {
        "id": "opt-02",
        "text": "Shows parent-child call relationships and inclusive execution time per function",
        "explanation": "Incorrect. Refers to 'gprof Call Graph' (Profiling): Identifies which caller triggers an expensive leaf routine."
      },
      {
        "id": "opt-03",
        "text": "Prints active call stack frames at the point of a crash or breakpoint",
        "explanation": "Incorrect. Refers to 'GDB bt (backtrace)' (Debugging): Pinpoints the exact source line causing a segfault."
      },
      {
        "id": "opt-04",
        "text": "Processor optimizing single-thread speed using large caches, branch predictors, and out-of-order execution",
        "explanation": "Incorrect. Refers to 'Latency-Oriented CPU' (Accelerator Architecture): Best for OS scheduling, serial logic, and branch-heavy control code."
      },
      {
        "id": "opt-05",
        "text": "Running untimed iterations before timing to warm caches and stabilize clocks",
        "explanation": "Incorrect. Refers to 'Benchmark Warm-up' (Benchmarking): Ensures reproducible HPC performance measurements."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "likwid-topology (Benchmarking): CLI displaying CPU sockets, cores, hyperthreads, NUMA domains, and caches Practical use: Guides thread pinning and NUMA-aware allocation.",
    "example": "Guides thread pinning and NUMA-aware allocation",
    "examTrap": "Ignoring NUMA harms multi-socket memory bandwidth",
    "keyTakeaway": "likwid-topology: CLI displaying CPU sockets, cores, hyperthreads, NUMA domains, and caches",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 17"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q074",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-likwid"
    ],
    "topic": "Benchmarking",
    "subtopic": "LIKWID",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **likwid-pin** in Benchmarking?",
    "options": [
      {
        "id": "opt-01",
        "text": "Flattens k tightly nested loops into a single larger iteration space",
        "explanation": "Incorrect. Refers to 'collapse(k)' (OpenACC): Exposes more parallelism for 2D/3D stencil and matrix loops."
      },
      {
        "id": "opt-02",
        "text": "Per-work-item private storage typically mapped to fast hardware registers",
        "explanation": "Incorrect. Refers to 'OpenCL __private Memory' (OpenCL): Holds loop counters and local scalar accumulators."
      },
      {
        "id": "opt-03",
        "text": "Pins threaded processes to specific physical CPU cores to prevent migration",
        "explanation": "Correct definition of likwid-pin."
      },
      {
        "id": "opt-04",
        "text": "Exchanges register values directly between threads inside the same warp",
        "explanation": "Incorrect. Refers to '__shfl_down_sync' (CUDA): Enables ultra-fast warp-level tree reductions."
      },
      {
        "id": "opt-05",
        "text": "Ratio of FLOPs performed to bytes transferred from off-chip memory (FLOP/byte)",
        "explanation": "Incorrect. Refers to 'Arithmetic Intensity (AI)' (Performance Modeling): Determines whether a kernel is compute-bound or memory-bound."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "likwid-pin (Benchmarking): Pins threaded processes to specific physical CPU cores to prevent migration Practical use: Eliminates cache thrashing and stabilizes timings.",
    "example": "Eliminates cache thrashing and stabilizes timings",
    "examTrap": "Oversubscribing one socket slows parallel scaling",
    "keyTakeaway": "likwid-pin: Pins threaded processes to specific physical CPU cores to prevent migration",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 17"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q075",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-warm-up"
    ],
    "topic": "Benchmarking",
    "subtopic": "Warm-up",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Benchmark Warm-up** in Benchmarking?",
    "options": [
      {
        "id": "opt-01",
        "text": "CLI displaying CPU sockets, cores, hyperthreads, NUMA domains, and caches",
        "explanation": "Incorrect. Refers to 'likwid-topology' (Benchmarking): Guides thread pinning and NUMA-aware allocation."
      },
      {
        "id": "opt-02",
        "text": "Lockstep SIMT execution group of 64 threads on AMD GCN/CDNA GPUs (32 or 64 on RDNA)",
        "explanation": "Incorrect. Refers to 'AMD Wavefront' (AMD Architecture): Hardware scheduling equivalent of an NVIDIA 32-thread warp."
      },
      {
        "id": "opt-03",
        "text": "Running untimed iterations before timing to warm caches and stabilize clocks",
        "explanation": "Correct definition of Benchmark Warm-up."
      },
      {
        "id": "opt-04",
        "text": "Environment object managing devices, command queues, memory buffers, and compiled kernels",
        "explanation": "Incorrect. Refers to 'OpenCL Context' (OpenCL): Groups resources on a selected CPU/GPU/FPGA platform."
      },
      {
        "id": "opt-05",
        "text": "High-speed direct GPU-to-GPU interconnect offering higher bandwidth and lower latency than PCIe",
        "explanation": "Incorrect. Refers to 'NVIDIA NVLink' (Interconnects): Accelerates multi-GPU AllReduce and peer-to-peer transfers."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Benchmark Warm-up (Benchmarking): Running untimed iterations before timing to warm caches and stabilize clocks Practical use: Ensures reproducible HPC performance measurements.",
    "example": "Ensures reproducible HPC performance measurements",
    "examTrap": "Timing the first iteration inflates cold-start latency",
    "keyTakeaway": "Benchmark Warm-up: Running untimed iterations before timing to warm caches and stabilize clocks",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 17"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q076",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-vectorization"
    ],
    "topic": "Optimization",
    "subtopic": "Vectorization",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **SIMD Auto-Vectorization** in Optimization?",
    "options": [
      {
        "id": "opt-01",
        "text": "Fast on-chip scratchpad shared among work-items within the same work-group",
        "explanation": "Incorrect. Refers to 'OpenCL __local Memory' (OpenCL): Stores reused tiles during matrix multiply to cut DRAM traffic."
      },
      {
        "id": "opt-02",
        "text": "Object passed to queue.submit lambda to register accessors and launch parallel_for",
        "explanation": "Incorrect. Refers to 'command_group handler' (SYCL): Declares exact data read/write requirements to the scheduler."
      },
      {
        "id": "opt-03",
        "text": "Packs multiple loop iterations into wide vector registers (AVX/AVX-512)",
        "explanation": "Correct definition of SIMD Auto-Vectorization."
      },
      {
        "id": "opt-04",
        "text": "Vendor-tuned math library implementing BLAS, LAPACK, FFT, and sparse solvers",
        "explanation": "Incorrect. Refers to 'Intel oneMKL' (Math Libraries): Drops in as a high-speed backend for C/C++/Python apps."
      },
      {
        "id": "opt-05",
        "text": "Explicitly synchronizes modified array data between host and device inside a data region",
        "explanation": "Incorrect. Refers to '#pragma acc update' (OpenACC): Use update device(a) or update self(a) to refresh selectively."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "SIMD Auto-Vectorization (Optimization): Packs multiple loop iterations into wide vector registers (AVX/AVX-512) Practical use: Multiplies per-core FLOP throughput on unit-stride loops.",
    "example": "Multiplies per-core FLOP throughput on unit-stride loops",
    "examTrap": "Pointer aliasing and dependencies block vectorization",
    "keyTakeaway": "SIMD Auto-Vectorization: Packs multiple loop iterations into wide vector registers (AVX/AVX-512)",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 16 & 18"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q077",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-checkpointing"
    ],
    "topic": "Optimization",
    "subtopic": "Checkpointing",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Application Checkpointing** in Optimization?",
    "options": [
      {
        "id": "opt-01",
        "text": "Pins threaded processes to specific physical CPU cores to prevent migration",
        "explanation": "Incorrect. Refers to 'likwid-pin' (Benchmarking): Eliminates cache thrashing and stabilizes timings."
      },
      {
        "id": "opt-02",
        "text": "Prints active call stack frames at the point of a crash or breakpoint",
        "explanation": "Incorrect. Refers to 'GDB bt (backtrace)' (Debugging): Pinpoints the exact source line causing a segfault."
      },
      {
        "id": "opt-03",
        "text": "Periodically saves simulation state to storage to resume after node failure",
        "explanation": "Correct definition of Application Checkpointing."
      },
      {
        "id": "opt-04",
        "text": "Host RAM allocated via cudaMallocHost that cannot be paged out to disk",
        "explanation": "Incorrect. Refers to 'Pinned Host Memory' (CUDA): Enables faster PCIe DMA and true async stream overlap."
      },
      {
        "id": "opt-05",
        "text": "Multiple threads in a warp access distinct addresses mapping to the same bank simultaneously",
        "explanation": "Incorrect. Refers to 'Shared Memory Bank Conflicts' (CUDA): Resolved by padding 2D shared arrays like tile[32][33]."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Application Checkpointing (Optimization): Periodically saves simulation state to storage to resume after node failure Practical use: Essential for multi-day petascale/exascale runs.",
    "example": "Essential for multi-day petascale/exascale runs",
    "examTrap": "Over-frequent checkpointing bottlenecks on filesystem I/O",
    "keyTakeaway": "Application Checkpointing: Periodically saves simulation state to storage to resume after node failure",
    "sourceReferences": [
      "ACC HPC AI Syllabus.pdf, Mod 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q078",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-memory"
    ],
    "topic": "Optimization",
    "subtopic": "Memory",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **NUMA First-Touch Policy** in Optimization?",
    "options": [
      {
        "id": "opt-01",
        "text": "CLI displaying CPU sockets, cores, hyperthreads, NUMA domains, and caches",
        "explanation": "Incorrect. Refers to 'likwid-topology' (Benchmarking): Guides thread pinning and NUMA-aware allocation."
      },
      {
        "id": "opt-02",
        "text": "High-speed direct GPU-to-GPU interconnect offering higher bandwidth and lower latency than PCIe",
        "explanation": "Incorrect. Refers to 'NVIDIA NVLink' (Interconnects): Accelerates multi-GPU AllReduce and peer-to-peer transfers."
      },
      {
        "id": "opt-03",
        "text": "Indivisible read-modify-write addition on shared or global memory",
        "explanation": "Incorrect. Refers to 'atomicAdd' (CUDA): Prevents lost updates in histograms and parallel sums."
      },
      {
        "id": "opt-04",
        "text": "Per-work-item private storage typically mapped to fast hardware registers",
        "explanation": "Incorrect. Refers to 'OpenCL __private Memory' (OpenCL): Holds loop counters and local scalar accumulators."
      },
      {
        "id": "opt-05",
        "text": "OS allocates physical memory pages on the NUMA node of the thread first writing them",
        "explanation": "Correct definition of NUMA First-Touch Policy."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "NUMA First-Touch Policy (Optimization): OS allocates physical memory pages on the NUMA node of the thread first writing them Practical use: Initialize arrays in parallel with compute thread binding.",
    "example": "Initialize arrays in parallel with compute thread binding",
    "examTrap": "Serial init by thread 0 puts all data on socket 0",
    "keyTakeaway": "NUMA First-Touch Policy: OS allocates physical memory pages on the NUMA node of the thread first writing them",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 16"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q079",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-gpu-vs-cpu"
    ],
    "topic": "Accelerator Architecture",
    "subtopic": "GPU vs CPU",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Processor optimizing single-thread speed using large caches, branch predictors, and out-of-order execution'?",
    "options": [
      {
        "id": "opt-01",
        "text": "__constant__ Memory",
        "explanation": "Incorrect. Refers to '__constant__ Memory' (CUDA): Stores filter weights, lookup constants, and parameters."
      },
      {
        "id": "opt-02",
        "text": "Latency-Oriented CPU",
        "explanation": "Correct. Latency-Oriented CPU matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "likwid-topology",
        "explanation": "Incorrect. Refers to 'likwid-topology' (Benchmarking): Guides thread pinning and NUMA-aware allocation."
      },
      {
        "id": "opt-04",
        "text": "Shared Memory Bank Conflicts",
        "explanation": "Incorrect. Refers to 'Shared Memory Bank Conflicts' (CUDA): Resolved by padding 2D shared arrays like tile[32][33]."
      },
      {
        "id": "opt-05",
        "text": "Gustafson's Law (Weak Scaling)",
        "explanation": "Incorrect. Refers to 'Gustafson's Law (Weak Scaling)' (Performance Modeling): Runs higher-resolution simulations in constant wall-clock time."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is Latency-Oriented CPU: Processor optimizing single-thread speed using large caches, branch predictors, and out-of-order execution.",
    "example": "Best for OS scheduling, serial logic, and branch-heavy control code",
    "examTrap": "Do not assume CPU cores have higher raw FLOPS than GPUs",
    "keyTakeaway": "Latency-Oriented CPU: Processor optimizing single-thread speed using large caches, branch predictors, and out-of-order execution",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 1-2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q080",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-gpu-vs-cpu"
    ],
    "topic": "Accelerator Architecture",
    "subtopic": "GPU vs CPU",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Processor dedicating most die area to thousands of lightweight ALUs to maximize parallel work per second'?",
    "options": [
      {
        "id": "opt-01",
        "text": "__constant__ Memory",
        "explanation": "Incorrect. Refers to '__constant__ Memory' (CUDA): Stores filter weights, lookup constants, and parameters."
      },
      {
        "id": "opt-02",
        "text": "Gustafson's Law (Weak Scaling)",
        "explanation": "Incorrect. Refers to 'Gustafson's Law (Weak Scaling)' (Performance Modeling): Runs higher-resolution simulations in constant wall-clock time."
      },
      {
        "id": "opt-03",
        "text": "Throughput-Oriented GPU",
        "explanation": "Correct. Throughput-Oriented GPU matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "AMD Wavefront",
        "explanation": "Incorrect. Refers to 'AMD Wavefront' (AMD Architecture): Hardware scheduling equivalent of an NVIDIA 32-thread warp."
      },
      {
        "id": "opt-05",
        "text": "#pragma acc data",
        "explanation": "Incorrect. Refers to '#pragma acc data' (OpenACC): Eliminates redundant host-device copies between consecutive loops."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is Throughput-Oriented GPU: Processor dedicating most die area to thousands of lightweight ALUs to maximize parallel work per second.",
    "example": "Best for dense matrix math, simulations, and DL",
    "examTrap": "GPUs hide latency via massive multithreading rather than huge caches",
    "keyTakeaway": "Throughput-Oriented GPU: Processor dedicating most die area to thousands of lightweight ALUs to maximize parallel work per second",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 1-2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q081",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-simt"
    ],
    "topic": "Accelerator Architecture",
    "subtopic": "SIMT",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Single Instruction Multiple Threads where one instruction executes across all threads in a warp or wavefront'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Pinned Host Memory",
        "explanation": "Incorrect. Refers to 'Pinned Host Memory' (CUDA): Enables faster PCIe DMA and true async stream overlap."
      },
      {
        "id": "opt-02",
        "text": "OpenCL NDRange",
        "explanation": "Incorrect. Refers to 'OpenCL NDRange' (OpenCL): Maps 1D, 2D, or 3D scientific grids onto parallel device threads."
      },
      {
        "id": "opt-03",
        "text": "SIMT Execution Model",
        "explanation": "Correct. SIMT Execution Model matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "OpenACC Vector",
        "explanation": "Incorrect. Refers to 'OpenACC Vector' (OpenACC): Applied to innermost contiguous loops for coalesced memory access."
      },
      {
        "id": "opt-05",
        "text": "cudaMemcpy",
        "explanation": "Incorrect. Refers to 'cudaMemcpy' (CUDA): Uses cudaMemcpyHostToDevice and cudaMemcpyDeviceToHost."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is SIMT Execution Model: Single Instruction Multiple Threads where one instruction executes across all threads in a warp or wavefront.",
    "example": "Maps scalar-style thread code onto wide SIMD GPU hardware",
    "examTrap": "Divergent branches within a warp serialize both paths",
    "keyTakeaway": "SIMT Execution Model: Single Instruction Multiple Threads where one instruction executes across all threads in a warp or wavefront",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 2-3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q082",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-sm"
    ],
    "topic": "NVIDIA Architecture",
    "subtopic": "SM",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Core parallel compute block in an NVIDIA GPU with CUDA cores, Tensor cores, registers, and shared memory'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Application Checkpointing",
        "explanation": "Incorrect. Refers to 'Application Checkpointing' (Optimization): Essential for multi-day petascale/exascale runs."
      },
      {
        "id": "opt-02",
        "text": "AMD Wavefront",
        "explanation": "Incorrect. Refers to 'AMD Wavefront' (AMD Architecture): Hardware scheduling equivalent of an NVIDIA 32-thread warp."
      },
      {
        "id": "opt-03",
        "text": "Streaming Multiprocessor (SM)",
        "explanation": "Correct. Streaming Multiprocessor (SM) matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "cudaMemcpy",
        "explanation": "Incorrect. Refers to 'cudaMemcpy' (CUDA): Uses cudaMemcpyHostToDevice and cudaMemcpyDeviceToHost."
      },
      {
        "id": "opt-05",
        "text": "sycl::local_accessor",
        "explanation": "Incorrect. Refers to 'sycl::local_accessor' (SYCL): Reuses input matrix sub-tiles across work-items."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is Streaming Multiprocessor (SM): Core parallel compute block in an NVIDIA GPU with CUDA cores, Tensor cores, registers, and shared memory.",
    "example": "Executes one or more resident thread blocks concurrently",
    "examTrap": "Do not confuse an SM with a single scalar CUDA core",
    "keyTakeaway": "Streaming Multiprocessor (SM): Core parallel compute block in an NVIDIA GPU with CUDA cores, Tensor cores, registers, and shared memory",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q083",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-wavefront"
    ],
    "topic": "AMD Architecture",
    "subtopic": "Wavefront",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Lockstep SIMT execution group of 64 threads on AMD GCN/CDNA GPUs (32 or 64 on RDNA)'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Intel oneMKL",
        "explanation": "Incorrect. Refers to 'Intel oneMKL' (Math Libraries): Drops in as a high-speed backend for C/C++/Python apps."
      },
      {
        "id": "opt-02",
        "text": "Work-Item & Work-Group",
        "explanation": "Incorrect. Refers to 'Work-Item & Work-Group' (OpenCL): Enables tiled matrix multiplication with local memory reuse."
      },
      {
        "id": "opt-03",
        "text": "Latency-Oriented CPU",
        "explanation": "Incorrect. Refers to 'Latency-Oriented CPU' (Accelerator Architecture): Best for OS scheduling, serial logic, and branch-heavy control code."
      },
      {
        "id": "opt-04",
        "text": "OpenACC Vector",
        "explanation": "Incorrect. Refers to 'OpenACC Vector' (OpenACC): Applied to innermost contiguous loops for coalesced memory access."
      },
      {
        "id": "opt-05",
        "text": "AMD Wavefront",
        "explanation": "Correct. AMD Wavefront matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is AMD Wavefront: Lockstep SIMT execution group of 64 threads on AMD GCN/CDNA GPUs (32 or 64 on RDNA).",
    "example": "Hardware scheduling equivalent of an NVIDIA 32-thread warp",
    "examTrap": "Hardcoding warp width 32 breaks portability on 64-wide AMD CDNA GPUs",
    "keyTakeaway": "AMD Wavefront: Lockstep SIMT execution group of 64 threads on AMD GCN/CDNA GPUs (32 or 64 on RDNA)",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q084",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-hbm"
    ],
    "topic": "GPU Memory",
    "subtopic": "HBM",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: '3D-stacked DRAM on a wide interposer bus delivering terabytes per second of GPU memory bandwidth'?",
    "options": [
      {
        "id": "opt-01",
        "text": "OpenACC Worker",
        "explanation": "Incorrect. Refers to 'OpenACC Worker' (OpenACC): Schedules independent work inside a gang to maximize occupancy."
      },
      {
        "id": "opt-02",
        "text": "High Bandwidth Memory (HBM)",
        "explanation": "Correct. High Bandwidth Memory (HBM) matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "likwid-topology",
        "explanation": "Incorrect. Refers to 'likwid-topology' (Benchmarking): Guides thread pinning and NUMA-aware allocation."
      },
      {
        "id": "opt-04",
        "text": "sycl::nd_range<2>",
        "explanation": "Incorrect. Refers to 'sycl::nd_range<2>' (SYCL): Enables local_accessor shared-memory tiling in matrix multiply."
      },
      {
        "id": "opt-05",
        "text": "GCC -O3 & -march=native",
        "explanation": "Incorrect. Refers to 'GCC -O3 & -march=native' (Optimization): First low-effort step for AVX2/AVX-512 performance."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is High Bandwidth Memory (HBM): 3D-stacked DRAM on a wide interposer bus delivering terabytes per second of GPU memory bandwidth.",
    "example": "Feeds compute-dense data-center GPUs to overcome the memory wall",
    "examTrap": "HBM is volatile DRAM, not persistent NVMe storage",
    "keyTakeaway": "High Bandwidth Memory (HBM): 3D-stacked DRAM on a wide interposer bus delivering terabytes per second of GPU memory bandwidth",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q085",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-nvlink"
    ],
    "topic": "Interconnects",
    "subtopic": "NVLink",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'High-speed direct GPU-to-GPU interconnect offering higher bandwidth and lower latency than PCIe'?",
    "options": [
      {
        "id": "opt-01",
        "text": "OpenCL __private Memory",
        "explanation": "Incorrect. Refers to 'OpenCL __private Memory' (OpenCL): Holds loop counters and local scalar accumulators."
      },
      {
        "id": "opt-02",
        "text": "SIMD Auto-Vectorization",
        "explanation": "Incorrect. Refers to 'SIMD Auto-Vectorization' (Optimization): Multiplies per-core FLOP throughput on unit-stride loops."
      },
      {
        "id": "opt-03",
        "text": "NVIDIA NVLink",
        "explanation": "Correct. NVIDIA NVLink matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "cudaGetLastError",
        "explanation": "Incorrect. Refers to 'cudaGetLastError' (CUDA): Wrap CUDA calls with an error-checking macro."
      },
      {
        "id": "opt-05",
        "text": "OpenCL __local Memory",
        "explanation": "Incorrect. Refers to 'OpenCL __local Memory' (OpenCL): Stores reused tiles during matrix multiply to cut DRAM traffic."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is NVIDIA NVLink: High-speed direct GPU-to-GPU interconnect offering higher bandwidth and lower latency than PCIe.",
    "example": "Accelerates multi-GPU AllReduce and peer-to-peer transfers",
    "examTrap": "Do not confuse intra-node NVLink with host-to-GPU PCIe",
    "keyTakeaway": "NVIDIA NVLink: High-speed direct GPU-to-GPU interconnect offering higher bandwidth and lower latency than PCIe",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q086",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-infinity-fabric"
    ],
    "topic": "AMD Architecture",
    "subtopic": "Infinity Fabric",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'AMD high-bandwidth coherent interconnect linking CPUs, GPUs, and chiplets within HPC nodes'?",
    "options": [
      {
        "id": "opt-01",
        "text": "sycl::local_accessor",
        "explanation": "Incorrect. Refers to 'sycl::local_accessor' (SYCL): Reuses input matrix sub-tiles across work-items."
      },
      {
        "id": "opt-02",
        "text": "AMD Infinity Fabric",
        "explanation": "Correct. AMD Infinity Fabric matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "Shared Memory Bank Conflicts",
        "explanation": "Incorrect. Refers to 'Shared Memory Bank Conflicts' (CUDA): Resolved by padding 2D shared arrays like tile[32][33]."
      },
      {
        "id": "opt-04",
        "text": "Application Checkpointing",
        "explanation": "Incorrect. Refers to 'Application Checkpointing' (Optimization): Essential for multi-day petascale/exascale runs."
      },
      {
        "id": "opt-05",
        "text": "async(q) & wait(q)",
        "explanation": "Incorrect. Refers to 'async(q) & wait(q)' (OpenACC): Overlaps CPU work, PCIe transfers, and GPU compute."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is AMD Infinity Fabric: AMD high-bandwidth coherent interconnect linking CPUs, GPUs, and chiplets within HPC nodes.",
    "example": "Speeds up multi-GPU collectives and CPU-GPU unified access",
    "examTrap": "Infinity Fabric is AMD's equivalent of NVLink, not Ethernet",
    "keyTakeaway": "AMD Infinity Fabric: AMD high-bandwidth coherent interconnect linking CPUs, GPUs, and chiplets within HPC nodes",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q087",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-arithmetic-intensi"
    ],
    "topic": "Performance Modeling",
    "subtopic": "Arithmetic Intensity",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Ratio of FLOPs performed to bytes transferred from off-chip memory (FLOP/byte)'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Shared Memory Bank Conflicts",
        "explanation": "Incorrect. Refers to 'Shared Memory Bank Conflicts' (CUDA): Resolved by padding 2D shared arrays like tile[32][33]."
      },
      {
        "id": "opt-02",
        "text": "sycl::local_accessor",
        "explanation": "Incorrect. Refers to 'sycl::local_accessor' (SYCL): Reuses input matrix sub-tiles across work-items."
      },
      {
        "id": "opt-03",
        "text": "Arithmetic Intensity (AI)",
        "explanation": "Correct. Arithmetic Intensity (AI) matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "NVIDIA NVLink",
        "explanation": "Incorrect. Refers to 'NVIDIA NVLink' (Interconnects): Accelerates multi-GPU AllReduce and peer-to-peer transfers."
      },
      {
        "id": "opt-05",
        "text": "sycl::gpu_selector_v",
        "explanation": "Incorrect. Refers to 'sycl::gpu_selector_v' (SYCL): Selects heterogeneous hardware portably at runtime."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is Arithmetic Intensity (AI): Ratio of FLOPs performed to bytes transferred from off-chip memory (FLOP/byte).",
    "example": "Determines whether a kernel is compute-bound or memory-bound",
    "examTrap": "Do not confuse total FLOPS with FLOP/byte",
    "keyTakeaway": "Arithmetic Intensity (AI): Ratio of FLOPs performed to bytes transferred from off-chip memory (FLOP/byte)",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q088",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-scaling"
    ],
    "topic": "Performance Modeling",
    "subtopic": "Scaling",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Models speedup when problem size scales with processor count while work per processor stays fixed'?",
    "options": [
      {
        "id": "opt-01",
        "text": "copyout(arr[0:n])",
        "explanation": "Incorrect. Refers to 'copyout(arr[0:n])' (OpenACC): Used for write-only output arrays to avoid H2D transfer."
      },
      {
        "id": "opt-02",
        "text": "atomicAdd",
        "explanation": "Incorrect. Refers to 'atomicAdd' (CUDA): Prevents lost updates in histograms and parallel sums."
      },
      {
        "id": "opt-03",
        "text": "Pinned Host Memory",
        "explanation": "Incorrect. Refers to 'Pinned Host Memory' (CUDA): Enables faster PCIe DMA and true async stream overlap."
      },
      {
        "id": "opt-04",
        "text": "Arithmetic Intensity (AI)",
        "explanation": "Incorrect. Refers to 'Arithmetic Intensity (AI)' (Performance Modeling): Determines whether a kernel is compute-bound or memory-bound."
      },
      {
        "id": "opt-05",
        "text": "Gustafson's Law (Weak Scaling)",
        "explanation": "Correct. Gustafson's Law (Weak Scaling) matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is Gustafson's Law (Weak Scaling): Models speedup when problem size scales with processor count while work per processor stays fixed.",
    "example": "Runs higher-resolution simulations in constant wall-clock time",
    "examTrap": "Do not confuse weak scaling with strong scaling",
    "keyTakeaway": "Gustafson's Law (Weak Scaling): Models speedup when problem size scales with processor count while work per processor stays fixed",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q089",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-execution-hierarch"
    ],
    "topic": "OpenACC",
    "subtopic": "Execution Hierarchy",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Coarsest level of parallelism in OpenACC, roughly equivalent to a CUDA thread block'?",
    "options": [
      {
        "id": "opt-01",
        "text": "OpenACC Gang",
        "explanation": "Correct. OpenACC Gang matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "OpenCL NDRange",
        "explanation": "Incorrect. Refers to 'OpenCL NDRange' (OpenCL): Maps 1D, 2D, or 3D scientific grids onto parallel device threads."
      },
      {
        "id": "opt-03",
        "text": "Latency-Oriented CPU",
        "explanation": "Incorrect. Refers to 'Latency-Oriented CPU' (Accelerator Architecture): Best for OS scheduling, serial logic, and branch-heavy control code."
      },
      {
        "id": "opt-04",
        "text": "SIMD Auto-Vectorization",
        "explanation": "Incorrect. Refers to 'SIMD Auto-Vectorization' (Optimization): Multiplies per-core FLOP throughput on unit-stride loops."
      },
      {
        "id": "opt-05",
        "text": "OpenACC Vector",
        "explanation": "Incorrect. Refers to 'OpenACC Vector' (OpenACC): Applied to innermost contiguous loops for coalesced memory access."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is OpenACC Gang: Coarsest level of parallelism in OpenACC, roughly equivalent to a CUDA thread block.",
    "example": "Distributed across GPU SMs/CUs without cross-gang synchronization",
    "examTrap": "Gangs cannot synchronize mid-kernel like threads in one block",
    "keyTakeaway": "OpenACC Gang: Coarsest level of parallelism in OpenACC, roughly equivalent to a CUDA thread block",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 4-5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q090",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-execution-hierarch"
    ],
    "topic": "OpenACC",
    "subtopic": "Execution Hierarchy",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Middle level of parallelism inside a gang, corresponding roughly to a warp'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Streaming Multiprocessor (SM)",
        "explanation": "Incorrect. Refers to 'Streaming Multiprocessor (SM)' (NVIDIA Architecture): Executes one or more resident thread blocks concurrently."
      },
      {
        "id": "opt-02",
        "text": "__restrict__",
        "explanation": "Incorrect. Refers to '__restrict__' (CUDA): Enables read-only cache loads and better scheduling."
      },
      {
        "id": "opt-03",
        "text": "GDB Conditional Breakpoint",
        "explanation": "Incorrect. Refers to 'GDB Conditional Breakpoint' (Debugging): Debugs rare loop bugs without stepping thousands of times."
      },
      {
        "id": "opt-04",
        "text": "OpenACC Worker",
        "explanation": "Correct. OpenACC Worker matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "OpenCL __private Memory",
        "explanation": "Incorrect. Refers to 'OpenCL __private Memory' (OpenCL): Holds loop counters and local scalar accumulators."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is OpenACC Worker: Middle level of parallelism inside a gang, corresponding roughly to a warp.",
    "example": "Schedules independent work inside a gang to maximize occupancy",
    "examTrap": "Do not confuse Worker with Gang or Vector",
    "keyTakeaway": "OpenACC Worker: Middle level of parallelism inside a gang, corresponding roughly to a warp",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 4-5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q091",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-execution-hierarch"
    ],
    "topic": "OpenACC",
    "subtopic": "Execution Hierarchy",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Finest SIMD/SIMT level of parallelism executing in lockstep inside a worker'?",
    "options": [
      {
        "id": "opt-01",
        "text": "copyout(arr[0:n])",
        "explanation": "Incorrect. Refers to 'copyout(arr[0:n])' (OpenACC): Used for write-only output arrays to avoid H2D transfer."
      },
      {
        "id": "opt-02",
        "text": "gprof Call Graph",
        "explanation": "Incorrect. Refers to 'gprof Call Graph' (Profiling): Identifies which caller triggers an expensive leaf routine."
      },
      {
        "id": "opt-03",
        "text": "__constant__ Memory",
        "explanation": "Incorrect. Refers to '__constant__ Memory' (CUDA): Stores filter weights, lookup constants, and parameters."
      },
      {
        "id": "opt-04",
        "text": "OpenACC Vector",
        "explanation": "Correct. OpenACC Vector matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "Application Checkpointing",
        "explanation": "Incorrect. Refers to 'Application Checkpointing' (Optimization): Essential for multi-day petascale/exascale runs."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is OpenACC Vector: Finest SIMD/SIMT level of parallelism executing in lockstep inside a worker.",
    "example": "Applied to innermost contiguous loops for coalesced memory access",
    "examTrap": "Vector length maps closely to hardware warp/wavefront lanes",
    "keyTakeaway": "OpenACC Vector: Finest SIMD/SIMT level of parallelism executing in lockstep inside a worker",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 4-5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q092",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-data-management"
    ],
    "topic": "OpenACC",
    "subtopic": "Data Management",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Structured data region directive keeping arrays resident on device across multiple compute regions'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Unified Memory",
        "explanation": "Incorrect. Refers to 'Unified Memory' (CUDA): Simplifies initial code porting and prototyping."
      },
      {
        "id": "opt-02",
        "text": "#pragma acc data",
        "explanation": "Correct. #pragma acc data matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "OpenCL Context",
        "explanation": "Incorrect. Refers to 'OpenCL Context' (OpenCL): Groups resources on a selected CPU/GPU/FPGA platform."
      },
      {
        "id": "opt-04",
        "text": "GDB Conditional Breakpoint",
        "explanation": "Incorrect. Refers to 'GDB Conditional Breakpoint' (Debugging): Debugs rare loop bugs without stepping thousands of times."
      },
      {
        "id": "opt-05",
        "text": "sycl::gpu_selector_v",
        "explanation": "Incorrect. Refers to 'sycl::gpu_selector_v' (SYCL): Selects heterogeneous hardware portably at runtime."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is #pragma acc data: Structured data region directive keeping arrays resident on device across multiple compute regions.",
    "example": "Eliminates redundant host-device copies between consecutive loops",
    "examTrap": "Omitting data regions causes repeated PCIe transfers per loop",
    "keyTakeaway": "#pragma acc data: Structured data region directive keeping arrays resident on device across multiple compute regions",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q093",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-data-clauses"
    ],
    "topic": "OpenACC",
    "subtopic": "Data Clauses",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Allocates on GPU on entry and copies computed results back to host on exit'?",
    "options": [
      {
        "id": "opt-01",
        "text": "NUMA First-Touch Policy",
        "explanation": "Incorrect. Refers to 'NUMA First-Touch Policy' (Optimization): Initialize arrays in parallel with compute thread binding."
      },
      {
        "id": "opt-02",
        "text": "OpenACC Worker",
        "explanation": "Incorrect. Refers to 'OpenACC Worker' (OpenACC): Schedules independent work inside a gang to maximize occupancy."
      },
      {
        "id": "opt-03",
        "text": "create(arr[0:n])",
        "explanation": "Incorrect. Refers to 'create(arr[0:n])' (OpenACC): Ideal for temporary scratch buffers between GPU kernels."
      },
      {
        "id": "opt-04",
        "text": "OpenCL Context",
        "explanation": "Incorrect. Refers to 'OpenCL Context' (OpenCL): Groups resources on a selected CPU/GPU/FPGA platform."
      },
      {
        "id": "opt-05",
        "text": "copyout(arr[0:n])",
        "explanation": "Correct. copyout(arr[0:n]) matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is copyout(arr[0:n]): Allocates on GPU on entry and copies computed results back to host on exit.",
    "example": "Used for write-only output arrays to avoid H2D transfer",
    "examTrap": "Do not use copyout when initial host values must be read",
    "keyTakeaway": "copyout(arr[0:n]): Allocates on GPU on entry and copies computed results back to host on exit",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q094",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-data-clauses"
    ],
    "topic": "OpenACC",
    "subtopic": "Data Clauses",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Allocates uninitialized device workspace memory with no H2D or D2H transfers'?",
    "options": [
      {
        "id": "opt-01",
        "text": "command_group handler",
        "explanation": "Incorrect. Refers to 'command_group handler' (SYCL): Declares exact data read/write requirements to the scheduler."
      },
      {
        "id": "opt-02",
        "text": "create(arr[0:n])",
        "explanation": "Correct. create(arr[0:n]) matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "OpenCL NDRange",
        "explanation": "Incorrect. Refers to 'OpenCL NDRange' (OpenCL): Maps 1D, 2D, or 3D scientific grids onto parallel device threads."
      },
      {
        "id": "opt-04",
        "text": "AMD Wavefront",
        "explanation": "Incorrect. Refers to 'AMD Wavefront' (AMD Architecture): Hardware scheduling equivalent of an NVIDIA 32-thread warp."
      },
      {
        "id": "opt-05",
        "text": "Work-Item & Work-Group",
        "explanation": "Incorrect. Refers to 'Work-Item & Work-Group' (OpenCL): Enables tiled matrix multiplication with local memory reuse."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is create(arr[0:n]): Allocates uninitialized device workspace memory with no H2D or D2H transfers.",
    "example": "Ideal for temporary scratch buffers between GPU kernels",
    "examTrap": "Reading uninitialized create() memory yields garbage results",
    "keyTakeaway": "create(arr[0:n]): Allocates uninitialized device workspace memory with no H2D or D2H transfers",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q095",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-data-clauses"
    ],
    "topic": "OpenACC",
    "subtopic": "Data Clauses",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Asserts that an array is already allocated and valid on the accelerator device'?",
    "options": [
      {
        "id": "opt-01",
        "text": "OpenCL __private Memory",
        "explanation": "Incorrect. Refers to 'OpenCL __private Memory' (OpenCL): Holds loop counters and local scalar accumulators."
      },
      {
        "id": "opt-02",
        "text": "GCC -O3 & -march=native",
        "explanation": "Incorrect. Refers to 'GCC -O3 & -march=native' (Optimization): First low-effort step for AVX2/AVX-512 performance."
      },
      {
        "id": "opt-03",
        "text": "GDB bt (backtrace)",
        "explanation": "Incorrect. Refers to 'GDB bt (backtrace)' (Debugging): Pinpoints the exact source line causing a segfault."
      },
      {
        "id": "opt-04",
        "text": "Pinned Host Memory",
        "explanation": "Incorrect. Refers to 'Pinned Host Memory' (CUDA): Enables faster PCIe DMA and true async stream overlap."
      },
      {
        "id": "opt-05",
        "text": "present(arr[0:n])",
        "explanation": "Correct. present(arr[0:n]) matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is present(arr[0:n]): Asserts that an array is already allocated and valid on the accelerator device.",
    "example": "Prevents duplicate copies inside nested helper functions",
    "examTrap": "Program aborts at runtime if present() data was never mapped",
    "keyTakeaway": "present(arr[0:n]): Asserts that an array is already allocated and valid on the accelerator device",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q096",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-data-sync"
    ],
    "topic": "OpenACC",
    "subtopic": "Data Sync",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Explicitly synchronizes modified array data between host and device inside a data region'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Streaming Multiprocessor (SM)",
        "explanation": "Incorrect. Refers to 'Streaming Multiprocessor (SM)' (NVIDIA Architecture): Executes one or more resident thread blocks concurrently."
      },
      {
        "id": "opt-02",
        "text": "Work-Item & Work-Group",
        "explanation": "Incorrect. Refers to 'Work-Item & Work-Group' (OpenCL): Enables tiled matrix multiplication with local memory reuse."
      },
      {
        "id": "opt-03",
        "text": "atomicAdd",
        "explanation": "Incorrect. Refers to 'atomicAdd' (CUDA): Prevents lost updates in histograms and parallel sums."
      },
      {
        "id": "opt-04",
        "text": "AMD Wavefront",
        "explanation": "Incorrect. Refers to 'AMD Wavefront' (AMD Architecture): Hardware scheduling equivalent of an NVIDIA 32-thread warp."
      },
      {
        "id": "opt-05",
        "text": "#pragma acc update",
        "explanation": "Correct. #pragma acc update matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is #pragma acc update: Explicitly synchronizes modified array data between host and device inside a data region.",
    "example": "Use update device(a) or update self(a) to refresh selectively",
    "examTrap": "Do not exit and re-enter a data region just to refresh one array",
    "keyTakeaway": "#pragma acc update: Explicitly synchronizes modified array data between host and device inside a data region",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q097",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-loop-clauses"
    ],
    "topic": "OpenACC",
    "subtopic": "Loop Clauses",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Flattens k tightly nested loops into a single larger iteration space'?",
    "options": [
      {
        "id": "opt-01",
        "text": "#pragma acc update",
        "explanation": "Incorrect. Refers to '#pragma acc update' (OpenACC): Use update device(a) or update self(a) to refresh selectively."
      },
      {
        "id": "opt-02",
        "text": "NUMA First-Touch Policy",
        "explanation": "Incorrect. Refers to 'NUMA First-Touch Policy' (Optimization): Initialize arrays in parallel with compute thread binding."
      },
      {
        "id": "opt-03",
        "text": "collapse(k)",
        "explanation": "Correct. collapse(k) matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "#pragma acc data",
        "explanation": "Incorrect. Refers to '#pragma acc data' (OpenACC): Eliminates redundant host-device copies between consecutive loops."
      },
      {
        "id": "opt-05",
        "text": "copyout(arr[0:n])",
        "explanation": "Incorrect. Refers to 'copyout(arr[0:n])' (OpenACC): Used for write-only output arrays to avoid H2D transfer."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is collapse(k): Flattens k tightly nested loops into a single larger iteration space.",
    "example": "Exposes more parallelism for 2D/3D stencil and matrix loops",
    "examTrap": "Only valid on tightly nested loops with no intervening code",
    "keyTakeaway": "collapse(k): Flattens k tightly nested loops into a single larger iteration space",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q098",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-async-execution"
    ],
    "topic": "OpenACC",
    "subtopic": "Async Execution",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Launches OpenACC kernels or transfers asynchronously on queue q and syncs with wait'?",
    "options": [
      {
        "id": "opt-01",
        "text": "NVIDIA NVLink",
        "explanation": "Incorrect. Refers to 'NVIDIA NVLink' (Interconnects): Accelerates multi-GPU AllReduce and peer-to-peer transfers."
      },
      {
        "id": "opt-02",
        "text": "async(q) & wait(q)",
        "explanation": "Correct. async(q) & wait(q) matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "cudaGetLastError",
        "explanation": "Incorrect. Refers to 'cudaGetLastError' (CUDA): Wrap CUDA calls with an error-checking macro."
      },
      {
        "id": "opt-04",
        "text": "Application Checkpointing",
        "explanation": "Incorrect. Refers to 'Application Checkpointing' (Optimization): Essential for multi-day petascale/exascale runs."
      },
      {
        "id": "opt-05",
        "text": "#pragma acc update",
        "explanation": "Incorrect. Refers to '#pragma acc update' (OpenACC): Use update device(a) or update self(a) to refresh selectively."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is async(q) & wait(q): Launches OpenACC kernels or transfers asynchronously on queue q and syncs with wait.",
    "example": "Overlaps CPU work, PCIe transfers, and GPU compute",
    "examTrap": "Forgetting wait() before host read creates a race condition",
    "keyTakeaway": "async(q) & wait(q): Launches OpenACC kernels or transfers asynchronously on queue q and syncs with wait",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q099",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-hierarchy"
    ],
    "topic": "OpenCL",
    "subtopic": "Hierarchy",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'N-dimensional index space defining the total grid of work-items executed by an OpenCL kernel'?",
    "options": [
      {
        "id": "opt-01",
        "text": "OpenCL NDRange",
        "explanation": "Correct. OpenCL NDRange matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "sycl::nd_range<2>",
        "explanation": "Incorrect. Refers to 'sycl::nd_range<2>' (SYCL): Enables local_accessor shared-memory tiling in matrix multiply."
      },
      {
        "id": "opt-03",
        "text": "OpenACC Worker",
        "explanation": "Incorrect. Refers to 'OpenACC Worker' (OpenACC): Schedules independent work inside a gang to maximize occupancy."
      },
      {
        "id": "opt-04",
        "text": "Intel oneMKL",
        "explanation": "Incorrect. Refers to 'Intel oneMKL' (Math Libraries): Drops in as a high-speed backend for C/C++/Python apps."
      },
      {
        "id": "opt-05",
        "text": "__restrict__",
        "explanation": "Incorrect. Refers to '__restrict__' (CUDA): Enables read-only cache loads and better scheduling."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is OpenCL NDRange: N-dimensional index space defining the total grid of work-items executed by an OpenCL kernel.",
    "example": "Maps 1D, 2D, or 3D scientific grids onto parallel device threads",
    "examTrap": "Do not confuse global work size with local workgroup size",
    "keyTakeaway": "OpenCL NDRange: N-dimensional index space defining the total grid of work-items executed by an OpenCL kernel",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q100",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-hierarchy"
    ],
    "topic": "OpenCL",
    "subtopic": "Hierarchy",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Work-item is a single thread; work-group is a block of work-items sharing local memory'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Gustafson's Law (Weak Scaling)",
        "explanation": "Incorrect. Refers to 'Gustafson's Law (Weak Scaling)' (Performance Modeling): Runs higher-resolution simulations in constant wall-clock time."
      },
      {
        "id": "opt-02",
        "text": "Work-Item & Work-Group",
        "explanation": "Correct. Work-Item & Work-Group matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "sycl::nd_range<2>",
        "explanation": "Incorrect. Refers to 'sycl::nd_range<2>' (SYCL): Enables local_accessor shared-memory tiling in matrix multiply."
      },
      {
        "id": "opt-04",
        "text": "likwid-pin",
        "explanation": "Incorrect. Refers to 'likwid-pin' (Benchmarking): Eliminates cache thrashing and stabilizes timings."
      },
      {
        "id": "opt-05",
        "text": "Intel oneMKL",
        "explanation": "Incorrect. Refers to 'Intel oneMKL' (Math Libraries): Drops in as a high-speed backend for C/C++/Python apps."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is Work-Item & Work-Group: Work-item is a single thread; work-group is a block of work-items sharing local memory.",
    "example": "Enables tiled matrix multiplication with local memory reuse",
    "examTrap": "barrier() only synchronizes within the same work-group",
    "keyTakeaway": "Work-Item & Work-Group: Work-item is a single thread; work-group is a block of work-items sharing local memory",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q101",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-memory-model"
    ],
    "topic": "OpenCL",
    "subtopic": "Memory Model",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Fast on-chip scratchpad shared among work-items within the same work-group'?",
    "options": [
      {
        "id": "opt-01",
        "text": "OpenACC Vector",
        "explanation": "Incorrect. Refers to 'OpenACC Vector' (OpenACC): Applied to innermost contiguous loops for coalesced memory access."
      },
      {
        "id": "opt-02",
        "text": "OpenCL Context",
        "explanation": "Incorrect. Refers to 'OpenCL Context' (OpenCL): Groups resources on a selected CPU/GPU/FPGA platform."
      },
      {
        "id": "opt-03",
        "text": "OpenCL __local Memory",
        "explanation": "Correct. OpenCL __local Memory matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "async(q) & wait(q)",
        "explanation": "Incorrect. Refers to 'async(q) & wait(q)' (OpenACC): Overlaps CPU work, PCIe transfers, and GPU compute."
      },
      {
        "id": "opt-05",
        "text": "Throughput-Oriented GPU",
        "explanation": "Incorrect. Refers to 'Throughput-Oriented GPU' (Accelerator Architecture): Best for dense matrix math, simulations, and DL."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is OpenCL __local Memory: Fast on-chip scratchpad shared among work-items within the same work-group.",
    "example": "Stores reused tiles during matrix multiply to cut DRAM traffic",
    "examTrap": "Not visible to work-items in other work-groups",
    "keyTakeaway": "OpenCL __local Memory: Fast on-chip scratchpad shared among work-items within the same work-group",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q102",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-memory-model"
    ],
    "topic": "OpenCL",
    "subtopic": "Memory Model",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Per-work-item private storage typically mapped to fast hardware registers'?",
    "options": [
      {
        "id": "opt-01",
        "text": "CUDA Streams",
        "explanation": "Incorrect. Refers to 'CUDA Streams' (CUDA): Pipelines H2D copy, compute, and D2H copy for data chunks."
      },
      {
        "id": "opt-02",
        "text": "OpenCL __private Memory",
        "explanation": "Correct. OpenCL __private Memory matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "High Bandwidth Memory (HBM)",
        "explanation": "Incorrect. Refers to 'High Bandwidth Memory (HBM)' (GPU Memory): Feeds compute-dense data-center GPUs to overcome the memory wall."
      },
      {
        "id": "opt-04",
        "text": "gprof Call Graph",
        "explanation": "Incorrect. Refers to 'gprof Call Graph' (Profiling): Identifies which caller triggers an expensive leaf routine."
      },
      {
        "id": "opt-05",
        "text": "async(q) & wait(q)",
        "explanation": "Incorrect. Refers to 'async(q) & wait(q)' (OpenACC): Overlaps CPU work, PCIe transfers, and GPU compute."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is OpenCL __private Memory: Per-work-item private storage typically mapped to fast hardware registers.",
    "example": "Holds loop counters and local scalar accumulators",
    "examTrap": "Excessive private arrays spill to slow global memory",
    "keyTakeaway": "OpenCL __private Memory: Per-work-item private storage typically mapped to fast hardware registers",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q103",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-runtime"
    ],
    "topic": "OpenCL",
    "subtopic": "Runtime",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Environment object managing devices, command queues, memory buffers, and compiled kernels'?",
    "options": [
      {
        "id": "opt-01",
        "text": "create(arr[0:n])",
        "explanation": "Incorrect. Refers to 'create(arr[0:n])' (OpenACC): Ideal for temporary scratch buffers between GPU kernels."
      },
      {
        "id": "opt-02",
        "text": "copyout(arr[0:n])",
        "explanation": "Incorrect. Refers to 'copyout(arr[0:n])' (OpenACC): Used for write-only output arrays to avoid H2D transfer."
      },
      {
        "id": "opt-03",
        "text": "likwid-topology",
        "explanation": "Incorrect. Refers to 'likwid-topology' (Benchmarking): Guides thread pinning and NUMA-aware allocation."
      },
      {
        "id": "opt-04",
        "text": "GDB bt (backtrace)",
        "explanation": "Incorrect. Refers to 'GDB bt (backtrace)' (Debugging): Pinpoints the exact source line causing a segfault."
      },
      {
        "id": "opt-05",
        "text": "OpenCL Context",
        "explanation": "Correct. OpenCL Context matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is OpenCL Context: Environment object managing devices, command queues, memory buffers, and compiled kernels.",
    "example": "Groups resources on a selected CPU/GPU/FPGA platform",
    "examTrap": "Buffers cannot be shared across unrelated contexts directly",
    "keyTakeaway": "OpenCL Context: Environment object managing devices, command queues, memory buffers, and compiled kernels",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q104",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-device-selection"
    ],
    "topic": "SYCL",
    "subtopic": "Device Selection",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Device selector instructing a SYCL queue to target an available GPU accelerator'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Benchmark Warm-up",
        "explanation": "Incorrect. Refers to 'Benchmark Warm-up' (Benchmarking): Ensures reproducible HPC performance measurements."
      },
      {
        "id": "opt-02",
        "text": "cudaMalloc & cudaFree",
        "explanation": "Incorrect. Refers to 'cudaMalloc & cudaFree' (CUDA): Allocates GPU input/output arrays from host C/C++ code."
      },
      {
        "id": "opt-03",
        "text": "High Bandwidth Memory (HBM)",
        "explanation": "Incorrect. Refers to 'High Bandwidth Memory (HBM)' (GPU Memory): Feeds compute-dense data-center GPUs to overcome the memory wall."
      },
      {
        "id": "opt-04",
        "text": "Work-Item & Work-Group",
        "explanation": "Incorrect. Refers to 'Work-Item & Work-Group' (OpenCL): Enables tiled matrix multiplication with local memory reuse."
      },
      {
        "id": "opt-05",
        "text": "sycl::gpu_selector_v",
        "explanation": "Correct. sycl::gpu_selector_v matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is sycl::gpu_selector_v: Device selector instructing a SYCL queue to target an available GPU accelerator.",
    "example": "Selects heterogeneous hardware portably at runtime",
    "examTrap": "Throws if no GPU runtime backend is available",
    "keyTakeaway": "sycl::gpu_selector_v: Device selector instructing a SYCL queue to target an available GPU accelerator",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q105",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-memory-model"
    ],
    "topic": "SYCL",
    "subtopic": "Memory Model",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Pointer-based memory model allowing host/device sharing via malloc_device/host/shared'?",
    "options": [
      {
        "id": "opt-01",
        "text": "likwid-topology",
        "explanation": "Incorrect. Refers to 'likwid-topology' (Benchmarking): Guides thread pinning and NUMA-aware allocation."
      },
      {
        "id": "opt-02",
        "text": "Work-Item & Work-Group",
        "explanation": "Incorrect. Refers to 'Work-Item & Work-Group' (OpenCL): Enables tiled matrix multiplication with local memory reuse."
      },
      {
        "id": "opt-03",
        "text": "GDB Conditional Breakpoint",
        "explanation": "Incorrect. Refers to 'GDB Conditional Breakpoint' (Debugging): Debugs rare loop bugs without stepping thousands of times."
      },
      {
        "id": "opt-04",
        "text": "sycl::nd_range<2>",
        "explanation": "Incorrect. Refers to 'sycl::nd_range<2>' (SYCL): Enables local_accessor shared-memory tiling in matrix multiply."
      },
      {
        "id": "opt-05",
        "text": "SYCL USM",
        "explanation": "Correct. SYCL USM matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is SYCL USM: Pointer-based memory model allowing host/device sharing via malloc_device/host/shared.",
    "example": "Simplifies porting pointer-heavy C++/CUDA code to SYCL",
    "examTrap": "USM requires explicit event dependencies unlike buffer DAGs",
    "keyTakeaway": "SYCL USM: Pointer-based memory model allowing host/device sharing via malloc_device/host/shared",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q106",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-parallelism"
    ],
    "topic": "SYCL",
    "subtopic": "Parallelism",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: '2D execution range specifying global range and local work-group size for tiled kernels'?",
    "options": [
      {
        "id": "opt-01",
        "text": "__constant__ Memory",
        "explanation": "Incorrect. Refers to '__constant__ Memory' (CUDA): Stores filter weights, lookup constants, and parameters."
      },
      {
        "id": "opt-02",
        "text": "cudaMemcpy",
        "explanation": "Incorrect. Refers to 'cudaMemcpy' (CUDA): Uses cudaMemcpyHostToDevice and cudaMemcpyDeviceToHost."
      },
      {
        "id": "opt-03",
        "text": "likwid-topology",
        "explanation": "Incorrect. Refers to 'likwid-topology' (Benchmarking): Guides thread pinning and NUMA-aware allocation."
      },
      {
        "id": "opt-04",
        "text": "SIMD Auto-Vectorization",
        "explanation": "Incorrect. Refers to 'SIMD Auto-Vectorization' (Optimization): Multiplies per-core FLOP throughput on unit-stride loops."
      },
      {
        "id": "opt-05",
        "text": "sycl::nd_range<2>",
        "explanation": "Correct. sycl::nd_range<2> matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is sycl::nd_range<2>: 2D execution range specifying global range and local work-group size for tiled kernels.",
    "example": "Enables local_accessor shared-memory tiling in matrix multiply",
    "examTrap": "Global range must be divisible by local range",
    "keyTakeaway": "sycl::nd_range<2>: 2D execution range specifying global range and local work-group size for tiled kernels",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q107",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-synchronization"
    ],
    "topic": "SYCL",
    "subtopic": "Synchronization",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'SYCL 2020 accessor allocating fast work-group local scratchpad memory'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Throughput-Oriented GPU",
        "explanation": "Incorrect. Refers to 'Throughput-Oriented GPU' (Accelerator Architecture): Best for dense matrix math, simulations, and DL."
      },
      {
        "id": "opt-02",
        "text": "Pinned Host Memory",
        "explanation": "Incorrect. Refers to 'Pinned Host Memory' (CUDA): Enables faster PCIe DMA and true async stream overlap."
      },
      {
        "id": "opt-03",
        "text": "copyout(arr[0:n])",
        "explanation": "Incorrect. Refers to 'copyout(arr[0:n])' (OpenACC): Used for write-only output arrays to avoid H2D transfer."
      },
      {
        "id": "opt-04",
        "text": "OpenACC Gang",
        "explanation": "Incorrect. Refers to 'OpenACC Gang' (OpenACC): Distributed across GPU SMs/CUs without cross-gang synchronization."
      },
      {
        "id": "opt-05",
        "text": "sycl::local_accessor",
        "explanation": "Correct. sycl::local_accessor matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is sycl::local_accessor: SYCL 2020 accessor allocating fast work-group local scratchpad memory.",
    "example": "Reuses input matrix sub-tiles across work-items",
    "examTrap": "Call item.barrier() after loading a tile before reading",
    "keyTakeaway": "sycl::local_accessor: SYCL 2020 accessor allocating fast work-group local scratchpad memory",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q108",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-execution"
    ],
    "topic": "SYCL",
    "subtopic": "Execution",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Object passed to queue.submit lambda to register accessors and launch parallel_for'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Shared Memory Bank Conflicts",
        "explanation": "Incorrect. Refers to 'Shared Memory Bank Conflicts' (CUDA): Resolved by padding 2D shared arrays like tile[32][33]."
      },
      {
        "id": "opt-02",
        "text": "cudaGetLastError",
        "explanation": "Incorrect. Refers to 'cudaGetLastError' (CUDA): Wrap CUDA calls with an error-checking macro."
      },
      {
        "id": "opt-03",
        "text": "command_group handler",
        "explanation": "Correct. command_group handler matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "OpenACC Vector",
        "explanation": "Incorrect. Refers to 'OpenACC Vector' (OpenACC): Applied to innermost contiguous loops for coalesced memory access."
      },
      {
        "id": "opt-05",
        "text": "collapse(k)",
        "explanation": "Incorrect. Refers to 'collapse(k)' (OpenACC): Exposes more parallelism for 2D/3D stencil and matrix loops."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is command_group handler: Object passed to queue.submit lambda to register accessors and launch parallel_for.",
    "example": "Declares exact data read/write requirements to the scheduler",
    "examTrap": "Cannot perform arbitrary host I/O inside device kernel lambda",
    "keyTakeaway": "command_group handler: Object passed to queue.submit lambda to register accessors and launch parallel_for",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q109",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-host-api"
    ],
    "topic": "CUDA",
    "subtopic": "Host API",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'CUDA runtime functions allocating and releasing device global memory (VRAM)'?",
    "options": [
      {
        "id": "opt-01",
        "text": "OpenACC Gang",
        "explanation": "Incorrect. Refers to 'OpenACC Gang' (OpenACC): Distributed across GPU SMs/CUs without cross-gang synchronization."
      },
      {
        "id": "opt-02",
        "text": "gprof Call Graph",
        "explanation": "Incorrect. Refers to 'gprof Call Graph' (Profiling): Identifies which caller triggers an expensive leaf routine."
      },
      {
        "id": "opt-03",
        "text": "Work-Item & Work-Group",
        "explanation": "Incorrect. Refers to 'Work-Item & Work-Group' (OpenCL): Enables tiled matrix multiplication with local memory reuse."
      },
      {
        "id": "opt-04",
        "text": "collapse(k)",
        "explanation": "Incorrect. Refers to 'collapse(k)' (OpenACC): Exposes more parallelism for 2D/3D stencil and matrix loops."
      },
      {
        "id": "opt-05",
        "text": "cudaMalloc & cudaFree",
        "explanation": "Correct. cudaMalloc & cudaFree matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is cudaMalloc & cudaFree: CUDA runtime functions allocating and releasing device global memory (VRAM).",
    "example": "Allocates GPU input/output arrays from host C/C++ code",
    "examTrap": "Passing a host pointer to a non-UM GPU kernel crashes",
    "keyTakeaway": "cudaMalloc & cudaFree: CUDA runtime functions allocating and releasing device global memory (VRAM)",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 11-12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q110",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-host-api"
    ],
    "topic": "CUDA",
    "subtopic": "Host API",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Transfers data synchronously between host RAM and device VRAM with direction flags'?",
    "options": [
      {
        "id": "opt-01",
        "text": "OpenACC Worker",
        "explanation": "Incorrect. Refers to 'OpenACC Worker' (OpenACC): Schedules independent work inside a gang to maximize occupancy."
      },
      {
        "id": "opt-02",
        "text": "GDB Conditional Breakpoint",
        "explanation": "Incorrect. Refers to 'GDB Conditional Breakpoint' (Debugging): Debugs rare loop bugs without stepping thousands of times."
      },
      {
        "id": "opt-03",
        "text": "SIMT Execution Model",
        "explanation": "Incorrect. Refers to 'SIMT Execution Model' (Accelerator Architecture): Maps scalar-style thread code onto wide SIMD GPU hardware."
      },
      {
        "id": "opt-04",
        "text": "cudaMemcpy",
        "explanation": "Correct. cudaMemcpy matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "likwid-topology",
        "explanation": "Incorrect. Refers to 'likwid-topology' (Benchmarking): Guides thread pinning and NUMA-aware allocation."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is cudaMemcpy: Transfers data synchronously between host RAM and device VRAM with direction flags.",
    "example": "Uses cudaMemcpyHostToDevice and cudaMemcpyDeviceToHost",
    "examTrap": "Synchronous copy blocks host thread until complete",
    "keyTakeaway": "cudaMemcpy: Transfers data synchronously between host RAM and device VRAM with direction flags",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 11-12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q111",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-memory"
    ],
    "topic": "CUDA",
    "subtopic": "Memory",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Host RAM allocated via cudaMallocHost that cannot be paged out to disk'?",
    "options": [
      {
        "id": "opt-01",
        "text": "SYCL USM",
        "explanation": "Incorrect. Refers to 'SYCL USM' (SYCL): Simplifies porting pointer-heavy C++/CUDA code to SYCL."
      },
      {
        "id": "opt-02",
        "text": "OpenACC Gang",
        "explanation": "Incorrect. Refers to 'OpenACC Gang' (OpenACC): Distributed across GPU SMs/CUs without cross-gang synchronization."
      },
      {
        "id": "opt-03",
        "text": "Shared Memory Bank Conflicts",
        "explanation": "Incorrect. Refers to 'Shared Memory Bank Conflicts' (CUDA): Resolved by padding 2D shared arrays like tile[32][33]."
      },
      {
        "id": "opt-04",
        "text": "Intel oneMKL",
        "explanation": "Incorrect. Refers to 'Intel oneMKL' (Math Libraries): Drops in as a high-speed backend for C/C++/Python apps."
      },
      {
        "id": "opt-05",
        "text": "Pinned Host Memory",
        "explanation": "Correct. Pinned Host Memory matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is Pinned Host Memory: Host RAM allocated via cudaMallocHost that cannot be paged out to disk.",
    "example": "Enables faster PCIe DMA and true async stream overlap",
    "examTrap": "Over-allocating pinned memory degrades host OS performance",
    "keyTakeaway": "Pinned Host Memory: Host RAM allocated via cudaMallocHost that cannot be paged out to disk",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 13-14"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q112",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-memory"
    ],
    "topic": "CUDA",
    "subtopic": "Memory",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Single pointer accessible by CPU and GPU via cudaMallocManaged with driver migration'?",
    "options": [
      {
        "id": "opt-01",
        "text": "High Bandwidth Memory (HBM)",
        "explanation": "Incorrect. Refers to 'High Bandwidth Memory (HBM)' (GPU Memory): Feeds compute-dense data-center GPUs to overcome the memory wall."
      },
      {
        "id": "opt-02",
        "text": "OpenCL Context",
        "explanation": "Incorrect. Refers to 'OpenCL Context' (OpenCL): Groups resources on a selected CPU/GPU/FPGA platform."
      },
      {
        "id": "opt-03",
        "text": "Unified Memory",
        "explanation": "Correct. Unified Memory matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "likwid-topology",
        "explanation": "Incorrect. Refers to 'likwid-topology' (Benchmarking): Guides thread pinning and NUMA-aware allocation."
      },
      {
        "id": "opt-05",
        "text": "cudaMalloc & cudaFree",
        "explanation": "Incorrect. Refers to 'cudaMalloc & cudaFree' (CUDA): Allocates GPU input/output arrays from host C/C++ code."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is Unified Memory: Single pointer accessible by CPU and GPU via cudaMallocManaged with driver migration.",
    "example": "Simplifies initial code porting and prototyping",
    "examTrap": "Alternating CPU/GPU access triggers costly page thrashing",
    "keyTakeaway": "Unified Memory: Single pointer accessible by CPU and GPU via cudaMallocManaged with driver migration",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 13-14"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q113",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-memory"
    ],
    "topic": "CUDA",
    "subtopic": "Memory",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Multiple threads in a warp access distinct addresses mapping to the same bank simultaneously'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Unified Memory",
        "explanation": "Incorrect. Refers to 'Unified Memory' (CUDA): Simplifies initial code porting and prototyping."
      },
      {
        "id": "opt-02",
        "text": "__restrict__",
        "explanation": "Incorrect. Refers to '__restrict__' (CUDA): Enables read-only cache loads and better scheduling."
      },
      {
        "id": "opt-03",
        "text": "Work-Item & Work-Group",
        "explanation": "Incorrect. Refers to 'Work-Item & Work-Group' (OpenCL): Enables tiled matrix multiplication with local memory reuse."
      },
      {
        "id": "opt-04",
        "text": "Shared Memory Bank Conflicts",
        "explanation": "Correct. Shared Memory Bank Conflicts matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "NUMA First-Touch Policy",
        "explanation": "Incorrect. Refers to 'NUMA First-Touch Policy' (Optimization): Initialize arrays in parallel with compute thread binding."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is Shared Memory Bank Conflicts: Multiple threads in a warp access distinct addresses mapping to the same bank simultaneously.",
    "example": "Resolved by padding 2D shared arrays like tile[32][33]",
    "examTrap": "Broadcasting the exact same address is NOT a bank conflict",
    "keyTakeaway": "Shared Memory Bank Conflicts: Multiple threads in a warp access distinct addresses mapping to the same bank simultaneously",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 13-14"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q114",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-execution"
    ],
    "topic": "CUDA",
    "subtopic": "Execution",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Ordered sequence of GPU operations that may overlap with other streams'?",
    "options": [
      {
        "id": "opt-01",
        "text": "CUDA Streams",
        "explanation": "Correct. CUDA Streams matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "LAPACK Library",
        "explanation": "Incorrect. Refers to 'LAPACK Library' (Math Libraries): Solves linear systems and eigenvalue problems efficiently."
      },
      {
        "id": "opt-03",
        "text": "Gustafson's Law (Weak Scaling)",
        "explanation": "Incorrect. Refers to 'Gustafson's Law (Weak Scaling)' (Performance Modeling): Runs higher-resolution simulations in constant wall-clock time."
      },
      {
        "id": "opt-04",
        "text": "SYCL USM",
        "explanation": "Incorrect. Refers to 'SYCL USM' (SYCL): Simplifies porting pointer-heavy C++/CUDA code to SYCL."
      },
      {
        "id": "opt-05",
        "text": "Shared Memory Bank Conflicts",
        "explanation": "Incorrect. Refers to 'Shared Memory Bank Conflicts' (CUDA): Resolved by padding 2D shared arrays like tile[32][33]."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is CUDA Streams: Ordered sequence of GPU operations that may overlap with other streams.",
    "example": "Pipelines H2D copy, compute, and D2H copy for data chunks",
    "examTrap": "Default stream 0 can serialize non-blocking streams",
    "keyTakeaway": "CUDA Streams: Ordered sequence of GPU operations that may overlap with other streams",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 13-14"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q115",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-memory"
    ],
    "topic": "CUDA",
    "subtopic": "Memory",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Read-only memory backed by a per-SM constant cache optimized for uniform warp broadcasts'?",
    "options": [
      {
        "id": "opt-01",
        "text": "atomicAdd",
        "explanation": "Incorrect. Refers to 'atomicAdd' (CUDA): Prevents lost updates in histograms and parallel sums."
      },
      {
        "id": "opt-02",
        "text": "CUDA Streams",
        "explanation": "Incorrect. Refers to 'CUDA Streams' (CUDA): Pipelines H2D copy, compute, and D2H copy for data chunks."
      },
      {
        "id": "opt-03",
        "text": "command_group handler",
        "explanation": "Incorrect. Refers to 'command_group handler' (SYCL): Declares exact data read/write requirements to the scheduler."
      },
      {
        "id": "opt-04",
        "text": "Unified Memory",
        "explanation": "Incorrect. Refers to 'Unified Memory' (CUDA): Simplifies initial code porting and prototyping."
      },
      {
        "id": "opt-05",
        "text": "__constant__ Memory",
        "explanation": "Correct. __constant__ Memory matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is __constant__ Memory: Read-only memory backed by a per-SM constant cache optimized for uniform warp broadcasts.",
    "example": "Stores filter weights, lookup constants, and parameters",
    "examTrap": "Divergent addresses serialize constant-cache reads",
    "keyTakeaway": "__constant__ Memory: Read-only memory backed by a per-SM constant cache optimized for uniform warp broadcasts",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 13-14"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q116",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-atomics"
    ],
    "topic": "CUDA",
    "subtopic": "Atomics",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Indivisible read-modify-write addition on shared or global memory'?",
    "options": [
      {
        "id": "opt-01",
        "text": "OpenACC Vector",
        "explanation": "Incorrect. Refers to 'OpenACC Vector' (OpenACC): Applied to innermost contiguous loops for coalesced memory access."
      },
      {
        "id": "opt-02",
        "text": "OpenACC Worker",
        "explanation": "Incorrect. Refers to 'OpenACC Worker' (OpenACC): Schedules independent work inside a gang to maximize occupancy."
      },
      {
        "id": "opt-03",
        "text": "GDB bt (backtrace)",
        "explanation": "Incorrect. Refers to 'GDB bt (backtrace)' (Debugging): Pinpoints the exact source line causing a segfault."
      },
      {
        "id": "opt-04",
        "text": "copyout(arr[0:n])",
        "explanation": "Incorrect. Refers to 'copyout(arr[0:n])' (OpenACC): Used for write-only output arrays to avoid H2D transfer."
      },
      {
        "id": "opt-05",
        "text": "atomicAdd",
        "explanation": "Correct. atomicAdd matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is atomicAdd: Indivisible read-modify-write addition on shared or global memory.",
    "example": "Prevents lost updates in histograms and parallel sums",
    "examTrap": "Heavy contention on one address severely serializes warps",
    "keyTakeaway": "atomicAdd: Indivisible read-modify-write addition on shared or global memory",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 13-14"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q117",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-error-handling"
    ],
    "topic": "CUDA",
    "subtopic": "Error Handling",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Checks synchronous kernel launch errors and asynchronous execution failures'?",
    "options": [
      {
        "id": "opt-01",
        "text": "#pragma acc data",
        "explanation": "Incorrect. Refers to '#pragma acc data' (OpenACC): Eliminates redundant host-device copies between consecutive loops."
      },
      {
        "id": "opt-02",
        "text": "Work-Item & Work-Group",
        "explanation": "Incorrect. Refers to 'Work-Item & Work-Group' (OpenCL): Enables tiled matrix multiplication with local memory reuse."
      },
      {
        "id": "opt-03",
        "text": "create(arr[0:n])",
        "explanation": "Incorrect. Refers to 'create(arr[0:n])' (OpenACC): Ideal for temporary scratch buffers between GPU kernels."
      },
      {
        "id": "opt-04",
        "text": "cudaMalloc & cudaFree",
        "explanation": "Incorrect. Refers to 'cudaMalloc & cudaFree' (CUDA): Allocates GPU input/output arrays from host C/C++ code."
      },
      {
        "id": "opt-05",
        "text": "cudaGetLastError",
        "explanation": "Correct. cudaGetLastError matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is cudaGetLastError: Checks synchronous kernel launch errors and asynchronous execution failures.",
    "example": "Wrap CUDA calls with an error-checking macro",
    "examTrap": "Kernel launches are async; sync to catch execution errors",
    "keyTakeaway": "cudaGetLastError: Checks synchronous kernel launch errors and asynchronous execution failures",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 11-14"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q118",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-warp-primitives"
    ],
    "topic": "CUDA",
    "subtopic": "Warp Primitives",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Exchanges register values directly between threads inside the same warp'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Benchmark Warm-up",
        "explanation": "Incorrect. Refers to 'Benchmark Warm-up' (Benchmarking): Ensures reproducible HPC performance measurements."
      },
      {
        "id": "opt-02",
        "text": "__restrict__",
        "explanation": "Incorrect. Refers to '__restrict__' (CUDA): Enables read-only cache loads and better scheduling."
      },
      {
        "id": "opt-03",
        "text": "__shfl_down_sync",
        "explanation": "Correct. __shfl_down_sync matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "create(arr[0:n])",
        "explanation": "Incorrect. Refers to 'create(arr[0:n])' (OpenACC): Ideal for temporary scratch buffers between GPU kernels."
      },
      {
        "id": "opt-05",
        "text": "GCC -O3 & -march=native",
        "explanation": "Incorrect. Refers to 'GCC -O3 & -march=native' (Optimization): First low-effort step for AVX2/AVX-512 performance."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is __shfl_down_sync: Exchanges register values directly between threads inside the same warp.",
    "example": "Enables ultra-fast warp-level tree reductions",
    "examTrap": "Requires an explicit active thread mask",
    "keyTakeaway": "__shfl_down_sync: Exchanges register values directly between threads inside the same warp",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 13-14"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q119",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-qualifiers"
    ],
    "topic": "CUDA",
    "subtopic": "Qualifiers",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Promises the compiler that pointers do not alias overlapping memory'?",
    "options": [
      {
        "id": "opt-01",
        "text": "OpenCL NDRange",
        "explanation": "Incorrect. Refers to 'OpenCL NDRange' (OpenCL): Maps 1D, 2D, or 3D scientific grids onto parallel device threads."
      },
      {
        "id": "opt-02",
        "text": "create(arr[0:n])",
        "explanation": "Incorrect. Refers to 'create(arr[0:n])' (OpenACC): Ideal for temporary scratch buffers between GPU kernels."
      },
      {
        "id": "opt-03",
        "text": "__restrict__",
        "explanation": "Correct. __restrict__ matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "SIMD Auto-Vectorization",
        "explanation": "Incorrect. Refers to 'SIMD Auto-Vectorization' (Optimization): Multiplies per-core FLOP throughput on unit-stride loops."
      },
      {
        "id": "opt-05",
        "text": "AMD Wavefront",
        "explanation": "Incorrect. Refers to 'AMD Wavefront' (AMD Architecture): Hardware scheduling equivalent of an NVIDIA 32-thread warp."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is __restrict__: Promises the compiler that pointers do not alias overlapping memory.",
    "example": "Enables read-only cache loads and better scheduling",
    "examTrap": "Lying about aliasing causes undefined results",
    "keyTakeaway": "__restrict__: Promises the compiler that pointers do not alias overlapping memory",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 13-14"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q120",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-compiler-flags"
    ],
    "topic": "Optimization",
    "subtopic": "Compiler Flags",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Enables aggressive loop optimization, auto-vectorization, and host-specific SIMD instructions'?",
    "options": [
      {
        "id": "opt-01",
        "text": "OpenACC Worker",
        "explanation": "Incorrect. Refers to 'OpenACC Worker' (OpenACC): Schedules independent work inside a gang to maximize occupancy."
      },
      {
        "id": "opt-02",
        "text": "#pragma acc update",
        "explanation": "Incorrect. Refers to '#pragma acc update' (OpenACC): Use update device(a) or update self(a) to refresh selectively."
      },
      {
        "id": "opt-03",
        "text": "cudaGetLastError",
        "explanation": "Incorrect. Refers to 'cudaGetLastError' (CUDA): Wrap CUDA calls with an error-checking macro."
      },
      {
        "id": "opt-04",
        "text": "AMD Wavefront",
        "explanation": "Incorrect. Refers to 'AMD Wavefront' (AMD Architecture): Hardware scheduling equivalent of an NVIDIA 32-thread warp."
      },
      {
        "id": "opt-05",
        "text": "GCC -O3 & -march=native",
        "explanation": "Correct. GCC -O3 & -march=native matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is GCC -O3 & -march=native: Enables aggressive loop optimization, auto-vectorization, and host-specific SIMD instructions.",
    "example": "First low-effort step for AVX2/AVX-512 performance",
    "examTrap": "Binaries built with -march=native may fail on older CPUs",
    "keyTakeaway": "GCC -O3 & -march=native: Enables aggressive loop optimization, auto-vectorization, and host-specific SIMD instructions",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 16"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q121",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-lapack"
    ],
    "topic": "Math Libraries",
    "subtopic": "LAPACK",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Linear Algebra Package providing dense factorizations (LU, QR, Cholesky, SVD) atop BLAS'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Arithmetic Intensity (AI)",
        "explanation": "Incorrect. Refers to 'Arithmetic Intensity (AI)' (Performance Modeling): Determines whether a kernel is compute-bound or memory-bound."
      },
      {
        "id": "opt-02",
        "text": "LAPACK Library",
        "explanation": "Correct. LAPACK Library matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "AMD Wavefront",
        "explanation": "Incorrect. Refers to 'AMD Wavefront' (AMD Architecture): Hardware scheduling equivalent of an NVIDIA 32-thread warp."
      },
      {
        "id": "opt-04",
        "text": "__restrict__",
        "explanation": "Incorrect. Refers to '__restrict__' (CUDA): Enables read-only cache loads and better scheduling."
      },
      {
        "id": "opt-05",
        "text": "GDB Conditional Breakpoint",
        "explanation": "Incorrect. Refers to 'GDB Conditional Breakpoint' (Debugging): Debugs rare loop bugs without stepping thousands of times."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is LAPACK Library: Linear Algebra Package providing dense factorizations (LU, QR, Cholesky, SVD) atop BLAS.",
    "example": "Solves linear systems and eigenvalue problems efficiently",
    "examTrap": "Avoid naive triple-nested LU loops instead of LAPACK",
    "keyTakeaway": "LAPACK Library: Linear Algebra Package providing dense factorizations (LU, QR, Cholesky, SVD) atop BLAS",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 16"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q122",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-intel-mkl"
    ],
    "topic": "Math Libraries",
    "subtopic": "Intel MKL",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Vendor-tuned math library implementing BLAS, LAPACK, FFT, and sparse solvers'?",
    "options": [
      {
        "id": "opt-01",
        "text": "SIMD Auto-Vectorization",
        "explanation": "Incorrect. Refers to 'SIMD Auto-Vectorization' (Optimization): Multiplies per-core FLOP throughput on unit-stride loops."
      },
      {
        "id": "opt-02",
        "text": "NUMA First-Touch Policy",
        "explanation": "Incorrect. Refers to 'NUMA First-Touch Policy' (Optimization): Initialize arrays in parallel with compute thread binding."
      },
      {
        "id": "opt-03",
        "text": "Streaming Multiprocessor (SM)",
        "explanation": "Incorrect. Refers to 'Streaming Multiprocessor (SM)' (NVIDIA Architecture): Executes one or more resident thread blocks concurrently."
      },
      {
        "id": "opt-04",
        "text": "Intel oneMKL",
        "explanation": "Correct. Intel oneMKL matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "__restrict__",
        "explanation": "Incorrect. Refers to '__restrict__' (CUDA): Enables read-only cache loads and better scheduling."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is Intel oneMKL: Vendor-tuned math library implementing BLAS, LAPACK, FFT, and sparse solvers.",
    "example": "Drops in as a high-speed backend for C/C++/Python apps",
    "examTrap": "Link the threading layer matching your OpenMP runtime",
    "keyTakeaway": "Intel oneMKL: Vendor-tuned math library implementing BLAS, LAPACK, FFT, and sparse solvers",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 16"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q123",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-gprof"
    ],
    "topic": "Profiling",
    "subtopic": "gprof",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Shows parent-child call relationships and inclusive execution time per function'?",
    "options": [
      {
        "id": "opt-01",
        "text": "#pragma acc update",
        "explanation": "Incorrect. Refers to '#pragma acc update' (OpenACC): Use update device(a) or update self(a) to refresh selectively."
      },
      {
        "id": "opt-02",
        "text": "NUMA First-Touch Policy",
        "explanation": "Incorrect. Refers to 'NUMA First-Touch Policy' (Optimization): Initialize arrays in parallel with compute thread binding."
      },
      {
        "id": "opt-03",
        "text": "GCC -O3 & -march=native",
        "explanation": "Incorrect. Refers to 'GCC -O3 & -march=native' (Optimization): First low-effort step for AVX2/AVX-512 performance."
      },
      {
        "id": "opt-04",
        "text": "SIMD Auto-Vectorization",
        "explanation": "Incorrect. Refers to 'SIMD Auto-Vectorization' (Optimization): Multiplies per-core FLOP throughput on unit-stride loops."
      },
      {
        "id": "opt-05",
        "text": "gprof Call Graph",
        "explanation": "Correct. gprof Call Graph matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is gprof Call Graph: Shows parent-child call relationships and inclusive execution time per function.",
    "example": "Identifies which caller triggers an expensive leaf routine",
    "examTrap": "gprof does not measure GPU kernel execution time",
    "keyTakeaway": "gprof Call Graph: Shows parent-child call relationships and inclusive execution time per function",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 15"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q124",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-gdb"
    ],
    "topic": "Debugging",
    "subtopic": "GDB",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Prints active call stack frames at the point of a crash or breakpoint'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Work-Item & Work-Group",
        "explanation": "Incorrect. Refers to 'Work-Item & Work-Group' (OpenCL): Enables tiled matrix multiplication with local memory reuse."
      },
      {
        "id": "opt-02",
        "text": "GDB bt (backtrace)",
        "explanation": "Correct. GDB bt (backtrace) matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "sycl::local_accessor",
        "explanation": "Incorrect. Refers to 'sycl::local_accessor' (SYCL): Reuses input matrix sub-tiles across work-items."
      },
      {
        "id": "opt-04",
        "text": "GDB Conditional Breakpoint",
        "explanation": "Incorrect. Refers to 'GDB Conditional Breakpoint' (Debugging): Debugs rare loop bugs without stepping thousands of times."
      },
      {
        "id": "opt-05",
        "text": "__constant__ Memory",
        "explanation": "Incorrect. Refers to '__constant__ Memory' (CUDA): Stores filter weights, lookup constants, and parameters."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is GDB bt (backtrace): Prints active call stack frames at the point of a crash or breakpoint.",
    "example": "Pinpoints the exact source line causing a segfault",
    "examTrap": "Requires compiling with -g for line numbers",
    "keyTakeaway": "GDB bt (backtrace): Prints active call stack frames at the point of a crash or breakpoint",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 15"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q125",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-gdb"
    ],
    "topic": "Debugging",
    "subtopic": "GDB",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Pauses execution only when a boolean expression evaluates true (break 42 if i==999)'?",
    "options": [
      {
        "id": "opt-01",
        "text": "OpenACC Worker",
        "explanation": "Incorrect. Refers to 'OpenACC Worker' (OpenACC): Schedules independent work inside a gang to maximize occupancy."
      },
      {
        "id": "opt-02",
        "text": "sycl::local_accessor",
        "explanation": "Incorrect. Refers to 'sycl::local_accessor' (SYCL): Reuses input matrix sub-tiles across work-items."
      },
      {
        "id": "opt-03",
        "text": "sycl::nd_range<2>",
        "explanation": "Incorrect. Refers to 'sycl::nd_range<2>' (SYCL): Enables local_accessor shared-memory tiling in matrix multiply."
      },
      {
        "id": "opt-04",
        "text": "GDB Conditional Breakpoint",
        "explanation": "Correct. GDB Conditional Breakpoint matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "__restrict__",
        "explanation": "Incorrect. Refers to '__restrict__' (CUDA): Enables read-only cache loads and better scheduling."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is GDB Conditional Breakpoint: Pauses execution only when a boolean expression evaluates true (break 42 if i==999).",
    "example": "Debugs rare loop bugs without stepping thousands of times",
    "examTrap": "Do not confuse = with == in condition",
    "keyTakeaway": "GDB Conditional Breakpoint: Pauses execution only when a boolean expression evaluates true (break 42 if i==999)",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 15"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q126",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-likwid"
    ],
    "topic": "Benchmarking",
    "subtopic": "LIKWID",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'CLI displaying CPU sockets, cores, hyperthreads, NUMA domains, and caches'?",
    "options": [
      {
        "id": "opt-01",
        "text": "likwid-topology",
        "explanation": "Correct. likwid-topology matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "NUMA First-Touch Policy",
        "explanation": "Incorrect. Refers to 'NUMA First-Touch Policy' (Optimization): Initialize arrays in parallel with compute thread binding."
      },
      {
        "id": "opt-03",
        "text": "SIMT Execution Model",
        "explanation": "Incorrect. Refers to 'SIMT Execution Model' (Accelerator Architecture): Maps scalar-style thread code onto wide SIMD GPU hardware."
      },
      {
        "id": "opt-04",
        "text": "Application Checkpointing",
        "explanation": "Incorrect. Refers to 'Application Checkpointing' (Optimization): Essential for multi-day petascale/exascale runs."
      },
      {
        "id": "opt-05",
        "text": "OpenACC Vector",
        "explanation": "Incorrect. Refers to 'OpenACC Vector' (OpenACC): Applied to innermost contiguous loops for coalesced memory access."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is likwid-topology: CLI displaying CPU sockets, cores, hyperthreads, NUMA domains, and caches.",
    "example": "Guides thread pinning and NUMA-aware allocation",
    "examTrap": "Ignoring NUMA harms multi-socket memory bandwidth",
    "keyTakeaway": "likwid-topology: CLI displaying CPU sockets, cores, hyperthreads, NUMA domains, and caches",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 17"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q127",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-likwid"
    ],
    "topic": "Benchmarking",
    "subtopic": "LIKWID",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Pins threaded processes to specific physical CPU cores to prevent migration'?",
    "options": [
      {
        "id": "opt-01",
        "text": "likwid-pin",
        "explanation": "Correct. likwid-pin matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "AMD Infinity Fabric",
        "explanation": "Incorrect. Refers to 'AMD Infinity Fabric' (AMD Architecture): Speeds up multi-GPU collectives and CPU-GPU unified access."
      },
      {
        "id": "opt-03",
        "text": "CUDA Streams",
        "explanation": "Incorrect. Refers to 'CUDA Streams' (CUDA): Pipelines H2D copy, compute, and D2H copy for data chunks."
      },
      {
        "id": "opt-04",
        "text": "Shared Memory Bank Conflicts",
        "explanation": "Incorrect. Refers to 'Shared Memory Bank Conflicts' (CUDA): Resolved by padding 2D shared arrays like tile[32][33]."
      },
      {
        "id": "opt-05",
        "text": "collapse(k)",
        "explanation": "Incorrect. Refers to 'collapse(k)' (OpenACC): Exposes more parallelism for 2D/3D stencil and matrix loops."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is likwid-pin: Pins threaded processes to specific physical CPU cores to prevent migration.",
    "example": "Eliminates cache thrashing and stabilizes timings",
    "examTrap": "Oversubscribing one socket slows parallel scaling",
    "keyTakeaway": "likwid-pin: Pins threaded processes to specific physical CPU cores to prevent migration",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 17"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q128",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-warm-up"
    ],
    "topic": "Benchmarking",
    "subtopic": "Warm-up",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Running untimed iterations before timing to warm caches and stabilize clocks'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Work-Item & Work-Group",
        "explanation": "Incorrect. Refers to 'Work-Item & Work-Group' (OpenCL): Enables tiled matrix multiplication with local memory reuse."
      },
      {
        "id": "opt-02",
        "text": "create(arr[0:n])",
        "explanation": "Incorrect. Refers to 'create(arr[0:n])' (OpenACC): Ideal for temporary scratch buffers between GPU kernels."
      },
      {
        "id": "opt-03",
        "text": "Benchmark Warm-up",
        "explanation": "Correct. Benchmark Warm-up matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "SYCL USM",
        "explanation": "Incorrect. Refers to 'SYCL USM' (SYCL): Simplifies porting pointer-heavy C++/CUDA code to SYCL."
      },
      {
        "id": "opt-05",
        "text": "present(arr[0:n])",
        "explanation": "Incorrect. Refers to 'present(arr[0:n])' (OpenACC): Prevents duplicate copies inside nested helper functions."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is Benchmark Warm-up: Running untimed iterations before timing to warm caches and stabilize clocks.",
    "example": "Ensures reproducible HPC performance measurements",
    "examTrap": "Timing the first iteration inflates cold-start latency",
    "keyTakeaway": "Benchmark Warm-up: Running untimed iterations before timing to warm caches and stabilize clocks",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 17"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q129",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-vectorization"
    ],
    "topic": "Optimization",
    "subtopic": "Vectorization",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Packs multiple loop iterations into wide vector registers (AVX/AVX-512)'?",
    "options": [
      {
        "id": "opt-01",
        "text": "copyout(arr[0:n])",
        "explanation": "Incorrect. Refers to 'copyout(arr[0:n])' (OpenACC): Used for write-only output arrays to avoid H2D transfer."
      },
      {
        "id": "opt-02",
        "text": "OpenCL NDRange",
        "explanation": "Incorrect. Refers to 'OpenCL NDRange' (OpenCL): Maps 1D, 2D, or 3D scientific grids onto parallel device threads."
      },
      {
        "id": "opt-03",
        "text": "SIMD Auto-Vectorization",
        "explanation": "Correct. SIMD Auto-Vectorization matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "NVIDIA NVLink",
        "explanation": "Incorrect. Refers to 'NVIDIA NVLink' (Interconnects): Accelerates multi-GPU AllReduce and peer-to-peer transfers."
      },
      {
        "id": "opt-05",
        "text": "SYCL USM",
        "explanation": "Incorrect. Refers to 'SYCL USM' (SYCL): Simplifies porting pointer-heavy C++/CUDA code to SYCL."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is SIMD Auto-Vectorization: Packs multiple loop iterations into wide vector registers (AVX/AVX-512).",
    "example": "Multiplies per-core FLOP throughput on unit-stride loops",
    "examTrap": "Pointer aliasing and dependencies block vectorization",
    "keyTakeaway": "SIMD Auto-Vectorization: Packs multiple loop iterations into wide vector registers (AVX/AVX-512)",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 16 & 18"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q130",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-checkpointing"
    ],
    "topic": "Optimization",
    "subtopic": "Checkpointing",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Periodically saves simulation state to storage to resume after node failure'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Benchmark Warm-up",
        "explanation": "Incorrect. Refers to 'Benchmark Warm-up' (Benchmarking): Ensures reproducible HPC performance measurements."
      },
      {
        "id": "opt-02",
        "text": "present(arr[0:n])",
        "explanation": "Incorrect. Refers to 'present(arr[0:n])' (OpenACC): Prevents duplicate copies inside nested helper functions."
      },
      {
        "id": "opt-03",
        "text": "create(arr[0:n])",
        "explanation": "Incorrect. Refers to 'create(arr[0:n])' (OpenACC): Ideal for temporary scratch buffers between GPU kernels."
      },
      {
        "id": "opt-04",
        "text": "Unified Memory",
        "explanation": "Incorrect. Refers to 'Unified Memory' (CUDA): Simplifies initial code porting and prototyping."
      },
      {
        "id": "opt-05",
        "text": "Application Checkpointing",
        "explanation": "Correct. Application Checkpointing matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is Application Checkpointing: Periodically saves simulation state to storage to resume after node failure.",
    "example": "Essential for multi-day petascale/exascale runs",
    "examTrap": "Over-frequent checkpointing bottlenecks on filesystem I/O",
    "keyTakeaway": "Application Checkpointing: Periodically saves simulation state to storage to resume after node failure",
    "sourceReferences": [
      "ACC HPC AI Syllabus.pdf, Mod 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q131",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-memory"
    ],
    "topic": "Optimization",
    "subtopic": "Memory",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'OS allocates physical memory pages on the NUMA node of the thread first writing them'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Unified Memory",
        "explanation": "Incorrect. Refers to 'Unified Memory' (CUDA): Simplifies initial code porting and prototyping."
      },
      {
        "id": "opt-02",
        "text": "#pragma acc data",
        "explanation": "Incorrect. Refers to '#pragma acc data' (OpenACC): Eliminates redundant host-device copies between consecutive loops."
      },
      {
        "id": "opt-03",
        "text": "GDB bt (backtrace)",
        "explanation": "Incorrect. Refers to 'GDB bt (backtrace)' (Debugging): Pinpoints the exact source line causing a segfault."
      },
      {
        "id": "opt-04",
        "text": "sycl::nd_range<2>",
        "explanation": "Incorrect. Refers to 'sycl::nd_range<2>' (SYCL): Enables local_accessor shared-memory tiling in matrix multiply."
      },
      {
        "id": "opt-05",
        "text": "NUMA First-Touch Policy",
        "explanation": "Correct. NUMA First-Touch Policy matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is NUMA First-Touch Policy: OS allocates physical memory pages on the NUMA node of the thread first writing them.",
    "example": "Initialize arrays in parallel with compute thread binding",
    "examTrap": "Serial init by thread 0 puts all data on socket 0",
    "keyTakeaway": "NUMA First-Touch Policy: OS allocates physical memory pages on the NUMA node of the thread first writing them",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 16"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q132",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-gpu-vs-cpu"
    ],
    "topic": "Accelerator Architecture",
    "subtopic": "GPU vs CPU",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Accelerator Architecture workflow, why or when is **Latency-Oriented CPU** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Best for OS scheduling, serial logic, and branch-heavy control code",
        "explanation": "Correct practical application of Latency-Oriented CPU."
      },
      {
        "id": "opt-02",
        "text": "Best for dense matrix math, simulations, and DL",
        "explanation": "Incorrect. Refers to 'Throughput-Oriented GPU' (Accelerator Architecture): Best for dense matrix math, simulations, and DL."
      },
      {
        "id": "opt-03",
        "text": "Guides thread pinning and NUMA-aware allocation",
        "explanation": "Incorrect. Refers to 'likwid-topology' (Benchmarking): Guides thread pinning and NUMA-aware allocation."
      },
      {
        "id": "opt-04",
        "text": "Exposes more parallelism for 2D/3D stencil and matrix loops",
        "explanation": "Incorrect. Refers to 'collapse(k)' (OpenACC): Exposes more parallelism for 2D/3D stencil and matrix loops."
      },
      {
        "id": "opt-05",
        "text": "Runs higher-resolution simulations in constant wall-clock time",
        "explanation": "Incorrect. Refers to 'Gustafson's Law (Weak Scaling)' (Performance Modeling): Runs higher-resolution simulations in constant wall-clock time."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, Latency-Oriented CPU is used for: Best for OS scheduling, serial logic, and branch-heavy control code.",
    "example": "Best for OS scheduling, serial logic, and branch-heavy control code",
    "examTrap": "Do not assume CPU cores have higher raw FLOPS than GPUs",
    "keyTakeaway": "Latency-Oriented CPU: Processor optimizing single-thread speed using large caches, branch predictors, and out-of-order execution",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 1-2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q133",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-gpu-vs-cpu"
    ],
    "topic": "Accelerator Architecture",
    "subtopic": "GPU vs CPU",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Accelerator Architecture workflow, why or when is **Throughput-Oriented GPU** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Stores filter weights, lookup constants, and parameters",
        "explanation": "Incorrect. Refers to '__constant__ Memory' (CUDA): Stores filter weights, lookup constants, and parameters."
      },
      {
        "id": "opt-02",
        "text": "Best for dense matrix math, simulations, and DL",
        "explanation": "Correct practical application of Throughput-Oriented GPU."
      },
      {
        "id": "opt-03",
        "text": "Speeds up multi-GPU collectives and CPU-GPU unified access",
        "explanation": "Incorrect. Refers to 'AMD Infinity Fabric' (AMD Architecture): Speeds up multi-GPU collectives and CPU-GPU unified access."
      },
      {
        "id": "opt-04",
        "text": "Pipelines H2D copy, compute, and D2H copy for data chunks",
        "explanation": "Incorrect. Refers to 'CUDA Streams' (CUDA): Pipelines H2D copy, compute, and D2H copy for data chunks."
      },
      {
        "id": "opt-05",
        "text": "Feeds compute-dense data-center GPUs to overcome the memory wall",
        "explanation": "Incorrect. Refers to 'High Bandwidth Memory (HBM)' (GPU Memory): Feeds compute-dense data-center GPUs to overcome the memory wall."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, Throughput-Oriented GPU is used for: Best for dense matrix math, simulations, and DL.",
    "example": "Best for dense matrix math, simulations, and DL",
    "examTrap": "GPUs hide latency via massive multithreading rather than huge caches",
    "keyTakeaway": "Throughput-Oriented GPU: Processor dedicating most die area to thousands of lightweight ALUs to maximize parallel work per second",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 1-2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q134",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-simt"
    ],
    "topic": "Accelerator Architecture",
    "subtopic": "SIMT",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Accelerator Architecture workflow, why or when is **SIMT Execution Model** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Prevents duplicate copies inside nested helper functions",
        "explanation": "Incorrect. Refers to 'present(arr[0:n])' (OpenACC): Prevents duplicate copies inside nested helper functions."
      },
      {
        "id": "opt-02",
        "text": "Accelerates multi-GPU AllReduce and peer-to-peer transfers",
        "explanation": "Incorrect. Refers to 'NVIDIA NVLink' (Interconnects): Accelerates multi-GPU AllReduce and peer-to-peer transfers."
      },
      {
        "id": "opt-03",
        "text": "Applied to innermost contiguous loops for coalesced memory access",
        "explanation": "Incorrect. Refers to 'OpenACC Vector' (OpenACC): Applied to innermost contiguous loops for coalesced memory access."
      },
      {
        "id": "opt-04",
        "text": "Enables faster PCIe DMA and true async stream overlap",
        "explanation": "Incorrect. Refers to 'Pinned Host Memory' (CUDA): Enables faster PCIe DMA and true async stream overlap."
      },
      {
        "id": "opt-05",
        "text": "Maps scalar-style thread code onto wide SIMD GPU hardware",
        "explanation": "Correct practical application of SIMT Execution Model."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, SIMT Execution Model is used for: Maps scalar-style thread code onto wide SIMD GPU hardware.",
    "example": "Maps scalar-style thread code onto wide SIMD GPU hardware",
    "examTrap": "Divergent branches within a warp serialize both paths",
    "keyTakeaway": "SIMT Execution Model: Single Instruction Multiple Threads where one instruction executes across all threads in a warp or wavefront",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 2-3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q135",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-sm"
    ],
    "topic": "NVIDIA Architecture",
    "subtopic": "SM",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical NVIDIA Architecture workflow, why or when is **Streaming Multiprocessor (SM)** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Executes one or more resident thread blocks concurrently",
        "explanation": "Correct practical application of Streaming Multiprocessor (SM)."
      },
      {
        "id": "opt-02",
        "text": "Pinpoints the exact source line causing a segfault",
        "explanation": "Incorrect. Refers to 'GDB bt (backtrace)' (Debugging): Pinpoints the exact source line causing a segfault."
      },
      {
        "id": "opt-03",
        "text": "Feeds compute-dense data-center GPUs to overcome the memory wall",
        "explanation": "Incorrect. Refers to 'High Bandwidth Memory (HBM)' (GPU Memory): Feeds compute-dense data-center GPUs to overcome the memory wall."
      },
      {
        "id": "opt-04",
        "text": "Enables faster PCIe DMA and true async stream overlap",
        "explanation": "Incorrect. Refers to 'Pinned Host Memory' (CUDA): Enables faster PCIe DMA and true async stream overlap."
      },
      {
        "id": "opt-05",
        "text": "Essential for multi-day petascale/exascale runs",
        "explanation": "Incorrect. Refers to 'Application Checkpointing' (Optimization): Essential for multi-day petascale/exascale runs."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, Streaming Multiprocessor (SM) is used for: Executes one or more resident thread blocks concurrently.",
    "example": "Executes one or more resident thread blocks concurrently",
    "examTrap": "Do not confuse an SM with a single scalar CUDA core",
    "keyTakeaway": "Streaming Multiprocessor (SM): Core parallel compute block in an NVIDIA GPU with CUDA cores, Tensor cores, registers, and shared memory",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q136",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-wavefront"
    ],
    "topic": "AMD Architecture",
    "subtopic": "Wavefront",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical AMD Architecture workflow, why or when is **AMD Wavefront** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Hardware scheduling equivalent of an NVIDIA 32-thread warp",
        "explanation": "Correct practical application of AMD Wavefront."
      },
      {
        "id": "opt-02",
        "text": "Distributed across GPU SMs/CUs without cross-gang synchronization",
        "explanation": "Incorrect. Refers to 'OpenACC Gang' (OpenACC): Distributed across GPU SMs/CUs without cross-gang synchronization."
      },
      {
        "id": "opt-03",
        "text": "Eliminates redundant host-device copies between consecutive loops",
        "explanation": "Incorrect. Refers to '#pragma acc data' (OpenACC): Eliminates redundant host-device copies between consecutive loops."
      },
      {
        "id": "opt-04",
        "text": "Exposes more parallelism for 2D/3D stencil and matrix loops",
        "explanation": "Incorrect. Refers to 'collapse(k)' (OpenACC): Exposes more parallelism for 2D/3D stencil and matrix loops."
      },
      {
        "id": "opt-05",
        "text": "Pipelines H2D copy, compute, and D2H copy for data chunks",
        "explanation": "Incorrect. Refers to 'CUDA Streams' (CUDA): Pipelines H2D copy, compute, and D2H copy for data chunks."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, AMD Wavefront is used for: Hardware scheduling equivalent of an NVIDIA 32-thread warp.",
    "example": "Hardware scheduling equivalent of an NVIDIA 32-thread warp",
    "examTrap": "Hardcoding warp width 32 breaks portability on 64-wide AMD CDNA GPUs",
    "keyTakeaway": "AMD Wavefront: Lockstep SIMT execution group of 64 threads on AMD GCN/CDNA GPUs (32 or 64 on RDNA)",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q137",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-hbm"
    ],
    "topic": "GPU Memory",
    "subtopic": "HBM",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical GPU Memory workflow, why or when is **High Bandwidth Memory (HBM)** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Enables faster PCIe DMA and true async stream overlap",
        "explanation": "Incorrect. Refers to 'Pinned Host Memory' (CUDA): Enables faster PCIe DMA and true async stream overlap."
      },
      {
        "id": "opt-02",
        "text": "Applied to innermost contiguous loops for coalesced memory access",
        "explanation": "Incorrect. Refers to 'OpenACC Vector' (OpenACC): Applied to innermost contiguous loops for coalesced memory access."
      },
      {
        "id": "opt-03",
        "text": "Enables local_accessor shared-memory tiling in matrix multiply",
        "explanation": "Incorrect. Refers to 'sycl::nd_range<2>' (SYCL): Enables local_accessor shared-memory tiling in matrix multiply."
      },
      {
        "id": "opt-04",
        "text": "Pinpoints the exact source line causing a segfault",
        "explanation": "Incorrect. Refers to 'GDB bt (backtrace)' (Debugging): Pinpoints the exact source line causing a segfault."
      },
      {
        "id": "opt-05",
        "text": "Feeds compute-dense data-center GPUs to overcome the memory wall",
        "explanation": "Correct practical application of High Bandwidth Memory (HBM)."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, High Bandwidth Memory (HBM) is used for: Feeds compute-dense data-center GPUs to overcome the memory wall.",
    "example": "Feeds compute-dense data-center GPUs to overcome the memory wall",
    "examTrap": "HBM is volatile DRAM, not persistent NVMe storage",
    "keyTakeaway": "High Bandwidth Memory (HBM): 3D-stacked DRAM on a wide interposer bus delivering terabytes per second of GPU memory bandwidth",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q138",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-nvlink"
    ],
    "topic": "Interconnects",
    "subtopic": "NVLink",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Interconnects workflow, why or when is **NVIDIA NVLink** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Speeds up multi-GPU collectives and CPU-GPU unified access",
        "explanation": "Incorrect. Refers to 'AMD Infinity Fabric' (AMD Architecture): Speeds up multi-GPU collectives and CPU-GPU unified access."
      },
      {
        "id": "opt-02",
        "text": "Initialize arrays in parallel with compute thread binding",
        "explanation": "Incorrect. Refers to 'NUMA First-Touch Policy' (Optimization): Initialize arrays in parallel with compute thread binding."
      },
      {
        "id": "opt-03",
        "text": "Simplifies initial code porting and prototyping",
        "explanation": "Incorrect. Refers to 'Unified Memory' (CUDA): Simplifies initial code porting and prototyping."
      },
      {
        "id": "opt-04",
        "text": "Allocates GPU input/output arrays from host C/C++ code",
        "explanation": "Incorrect. Refers to 'cudaMalloc & cudaFree' (CUDA): Allocates GPU input/output arrays from host C/C++ code."
      },
      {
        "id": "opt-05",
        "text": "Accelerates multi-GPU AllReduce and peer-to-peer transfers",
        "explanation": "Correct practical application of NVIDIA NVLink."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, NVIDIA NVLink is used for: Accelerates multi-GPU AllReduce and peer-to-peer transfers.",
    "example": "Accelerates multi-GPU AllReduce and peer-to-peer transfers",
    "examTrap": "Do not confuse intra-node NVLink with host-to-GPU PCIe",
    "keyTakeaway": "NVIDIA NVLink: High-speed direct GPU-to-GPU interconnect offering higher bandwidth and lower latency than PCIe",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q139",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-infinity-fabric"
    ],
    "topic": "AMD Architecture",
    "subtopic": "Infinity Fabric",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical AMD Architecture workflow, why or when is **AMD Infinity Fabric** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Enables tiled matrix multiplication with local memory reuse",
        "explanation": "Incorrect. Refers to 'Work-Item & Work-Group' (OpenCL): Enables tiled matrix multiplication with local memory reuse."
      },
      {
        "id": "opt-02",
        "text": "Speeds up multi-GPU collectives and CPU-GPU unified access",
        "explanation": "Correct practical application of AMD Infinity Fabric."
      },
      {
        "id": "opt-03",
        "text": "Groups resources on a selected CPU/GPU/FPGA platform",
        "explanation": "Incorrect. Refers to 'OpenCL Context' (OpenCL): Groups resources on a selected CPU/GPU/FPGA platform."
      },
      {
        "id": "opt-04",
        "text": "Pinpoints the exact source line causing a segfault",
        "explanation": "Incorrect. Refers to 'GDB bt (backtrace)' (Debugging): Pinpoints the exact source line causing a segfault."
      },
      {
        "id": "opt-05",
        "text": "Enables ultra-fast warp-level tree reductions",
        "explanation": "Incorrect. Refers to '__shfl_down_sync' (CUDA): Enables ultra-fast warp-level tree reductions."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, AMD Infinity Fabric is used for: Speeds up multi-GPU collectives and CPU-GPU unified access.",
    "example": "Speeds up multi-GPU collectives and CPU-GPU unified access",
    "examTrap": "Infinity Fabric is AMD's equivalent of NVLink, not Ethernet",
    "keyTakeaway": "AMD Infinity Fabric: AMD high-bandwidth coherent interconnect linking CPUs, GPUs, and chiplets within HPC nodes",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q140",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-arithmetic-intensi"
    ],
    "topic": "Performance Modeling",
    "subtopic": "Arithmetic Intensity",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Performance Modeling workflow, why or when is **Arithmetic Intensity (AI)** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Enables tiled matrix multiplication with local memory reuse",
        "explanation": "Incorrect. Refers to 'Work-Item & Work-Group' (OpenCL): Enables tiled matrix multiplication with local memory reuse."
      },
      {
        "id": "opt-02",
        "text": "Runs higher-resolution simulations in constant wall-clock time",
        "explanation": "Incorrect. Refers to 'Gustafson's Law (Weak Scaling)' (Performance Modeling): Runs higher-resolution simulations in constant wall-clock time."
      },
      {
        "id": "opt-03",
        "text": "Essential for multi-day petascale/exascale runs",
        "explanation": "Incorrect. Refers to 'Application Checkpointing' (Optimization): Essential for multi-day petascale/exascale runs."
      },
      {
        "id": "opt-04",
        "text": "Determines whether a kernel is compute-bound or memory-bound",
        "explanation": "Correct practical application of Arithmetic Intensity (AI)."
      },
      {
        "id": "opt-05",
        "text": "Debugs rare loop bugs without stepping thousands of times",
        "explanation": "Incorrect. Refers to 'GDB Conditional Breakpoint' (Debugging): Debugs rare loop bugs without stepping thousands of times."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "In practice, Arithmetic Intensity (AI) is used for: Determines whether a kernel is compute-bound or memory-bound.",
    "example": "Determines whether a kernel is compute-bound or memory-bound",
    "examTrap": "Do not confuse total FLOPS with FLOP/byte",
    "keyTakeaway": "Arithmetic Intensity (AI): Ratio of FLOPs performed to bytes transferred from off-chip memory (FLOP/byte)",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q141",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-scaling"
    ],
    "topic": "Performance Modeling",
    "subtopic": "Scaling",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Performance Modeling workflow, why or when is **Gustafson's Law (Weak Scaling)** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Runs higher-resolution simulations in constant wall-clock time",
        "explanation": "Correct practical application of Gustafson's Law (Weak Scaling)."
      },
      {
        "id": "opt-02",
        "text": "Enables read-only cache loads and better scheduling",
        "explanation": "Incorrect. Refers to '__restrict__' (CUDA): Enables read-only cache loads and better scheduling."
      },
      {
        "id": "opt-03",
        "text": "Initialize arrays in parallel with compute thread binding",
        "explanation": "Incorrect. Refers to 'NUMA First-Touch Policy' (Optimization): Initialize arrays in parallel with compute thread binding."
      },
      {
        "id": "opt-04",
        "text": "Stores filter weights, lookup constants, and parameters",
        "explanation": "Incorrect. Refers to '__constant__ Memory' (CUDA): Stores filter weights, lookup constants, and parameters."
      },
      {
        "id": "opt-05",
        "text": "Solves linear systems and eigenvalue problems efficiently",
        "explanation": "Incorrect. Refers to 'LAPACK Library' (Math Libraries): Solves linear systems and eigenvalue problems efficiently."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, Gustafson's Law (Weak Scaling) is used for: Runs higher-resolution simulations in constant wall-clock time.",
    "example": "Runs higher-resolution simulations in constant wall-clock time",
    "examTrap": "Do not confuse weak scaling with strong scaling",
    "keyTakeaway": "Gustafson's Law (Weak Scaling): Models speedup when problem size scales with processor count while work per processor stays fixed",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q142",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-execution-hierarch"
    ],
    "topic": "OpenACC",
    "subtopic": "Execution Hierarchy",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical OpenACC workflow, why or when is **OpenACC Gang** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Maps 1D, 2D, or 3D scientific grids onto parallel device threads",
        "explanation": "Incorrect. Refers to 'OpenCL NDRange' (OpenCL): Maps 1D, 2D, or 3D scientific grids onto parallel device threads."
      },
      {
        "id": "opt-02",
        "text": "Resolved by padding 2D shared arrays like tile[32][33]",
        "explanation": "Incorrect. Refers to 'Shared Memory Bank Conflicts' (CUDA): Resolved by padding 2D shared arrays like tile[32][33]."
      },
      {
        "id": "opt-03",
        "text": "Use update device(a) or update self(a) to refresh selectively",
        "explanation": "Incorrect. Refers to '#pragma acc update' (OpenACC): Use update device(a) or update self(a) to refresh selectively."
      },
      {
        "id": "opt-04",
        "text": "Distributed across GPU SMs/CUs without cross-gang synchronization",
        "explanation": "Correct practical application of OpenACC Gang."
      },
      {
        "id": "opt-05",
        "text": "Speeds up multi-GPU collectives and CPU-GPU unified access",
        "explanation": "Incorrect. Refers to 'AMD Infinity Fabric' (AMD Architecture): Speeds up multi-GPU collectives and CPU-GPU unified access."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "In practice, OpenACC Gang is used for: Distributed across GPU SMs/CUs without cross-gang synchronization.",
    "example": "Distributed across GPU SMs/CUs without cross-gang synchronization",
    "examTrap": "Gangs cannot synchronize mid-kernel like threads in one block",
    "keyTakeaway": "OpenACC Gang: Coarsest level of parallelism in OpenACC, roughly equivalent to a CUDA thread block",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 4-5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q143",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-execution-hierarch"
    ],
    "topic": "OpenACC",
    "subtopic": "Execution Hierarchy",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical OpenACC workflow, why or when is **OpenACC Worker** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Schedules independent work inside a gang to maximize occupancy",
        "explanation": "Correct practical application of OpenACC Worker."
      },
      {
        "id": "opt-02",
        "text": "Groups resources on a selected CPU/GPU/FPGA platform",
        "explanation": "Incorrect. Refers to 'OpenCL Context' (OpenCL): Groups resources on a selected CPU/GPU/FPGA platform."
      },
      {
        "id": "opt-03",
        "text": "Enables read-only cache loads and better scheduling",
        "explanation": "Incorrect. Refers to '__restrict__' (CUDA): Enables read-only cache loads and better scheduling."
      },
      {
        "id": "opt-04",
        "text": "Enables tiled matrix multiplication with local memory reuse",
        "explanation": "Incorrect. Refers to 'Work-Item & Work-Group' (OpenCL): Enables tiled matrix multiplication with local memory reuse."
      },
      {
        "id": "opt-05",
        "text": "Ideal for temporary scratch buffers between GPU kernels",
        "explanation": "Incorrect. Refers to 'create(arr[0:n])' (OpenACC): Ideal for temporary scratch buffers between GPU kernels."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, OpenACC Worker is used for: Schedules independent work inside a gang to maximize occupancy.",
    "example": "Schedules independent work inside a gang to maximize occupancy",
    "examTrap": "Do not confuse Worker with Gang or Vector",
    "keyTakeaway": "OpenACC Worker: Middle level of parallelism inside a gang, corresponding roughly to a warp",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 4-5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q144",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-execution-hierarch"
    ],
    "topic": "OpenACC",
    "subtopic": "Execution Hierarchy",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical OpenACC workflow, why or when is **OpenACC Vector** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Declares exact data read/write requirements to the scheduler",
        "explanation": "Incorrect. Refers to 'command_group handler' (SYCL): Declares exact data read/write requirements to the scheduler."
      },
      {
        "id": "opt-02",
        "text": "Enables tiled matrix multiplication with local memory reuse",
        "explanation": "Incorrect. Refers to 'Work-Item & Work-Group' (OpenCL): Enables tiled matrix multiplication with local memory reuse."
      },
      {
        "id": "opt-03",
        "text": "Applied to innermost contiguous loops for coalesced memory access",
        "explanation": "Correct practical application of OpenACC Vector."
      },
      {
        "id": "opt-04",
        "text": "Groups resources on a selected CPU/GPU/FPGA platform",
        "explanation": "Incorrect. Refers to 'OpenCL Context' (OpenCL): Groups resources on a selected CPU/GPU/FPGA platform."
      },
      {
        "id": "opt-05",
        "text": "Debugs rare loop bugs without stepping thousands of times",
        "explanation": "Incorrect. Refers to 'GDB Conditional Breakpoint' (Debugging): Debugs rare loop bugs without stepping thousands of times."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, OpenACC Vector is used for: Applied to innermost contiguous loops for coalesced memory access.",
    "example": "Applied to innermost contiguous loops for coalesced memory access",
    "examTrap": "Vector length maps closely to hardware warp/wavefront lanes",
    "keyTakeaway": "OpenACC Vector: Finest SIMD/SIMT level of parallelism executing in lockstep inside a worker",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 4-5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q145",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-data-management"
    ],
    "topic": "OpenACC",
    "subtopic": "Data Management",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical OpenACC workflow, why or when is **#pragma acc data** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Eliminates redundant host-device copies between consecutive loops",
        "explanation": "Correct practical application of #pragma acc data."
      },
      {
        "id": "opt-02",
        "text": "Prevents lost updates in histograms and parallel sums",
        "explanation": "Incorrect. Refers to 'atomicAdd' (CUDA): Prevents lost updates in histograms and parallel sums."
      },
      {
        "id": "opt-03",
        "text": "Identifies which caller triggers an expensive leaf routine",
        "explanation": "Incorrect. Refers to 'gprof Call Graph' (Profiling): Identifies which caller triggers an expensive leaf routine."
      },
      {
        "id": "opt-04",
        "text": "Selects heterogeneous hardware portably at runtime",
        "explanation": "Incorrect. Refers to 'sycl::gpu_selector_v' (SYCL): Selects heterogeneous hardware portably at runtime."
      },
      {
        "id": "opt-05",
        "text": "Pipelines H2D copy, compute, and D2H copy for data chunks",
        "explanation": "Incorrect. Refers to 'CUDA Streams' (CUDA): Pipelines H2D copy, compute, and D2H copy for data chunks."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, #pragma acc data is used for: Eliminates redundant host-device copies between consecutive loops.",
    "example": "Eliminates redundant host-device copies between consecutive loops",
    "examTrap": "Omitting data regions causes repeated PCIe transfers per loop",
    "keyTakeaway": "#pragma acc data: Structured data region directive keeping arrays resident on device across multiple compute regions",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q146",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-data-clauses"
    ],
    "topic": "OpenACC",
    "subtopic": "Data Clauses",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical OpenACC workflow, why or when is **copyout(arr[0:n])** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Used for write-only output arrays to avoid H2D transfer",
        "explanation": "Correct practical application of copyout(arr[0:n])."
      },
      {
        "id": "opt-02",
        "text": "Wrap CUDA calls with an error-checking macro",
        "explanation": "Incorrect. Refers to 'cudaGetLastError' (CUDA): Wrap CUDA calls with an error-checking macro."
      },
      {
        "id": "opt-03",
        "text": "Distributed across GPU SMs/CUs without cross-gang synchronization",
        "explanation": "Incorrect. Refers to 'OpenACC Gang' (OpenACC): Distributed across GPU SMs/CUs without cross-gang synchronization."
      },
      {
        "id": "opt-04",
        "text": "Solves linear systems and eigenvalue problems efficiently",
        "explanation": "Incorrect. Refers to 'LAPACK Library' (Math Libraries): Solves linear systems and eigenvalue problems efficiently."
      },
      {
        "id": "opt-05",
        "text": "Simplifies initial code porting and prototyping",
        "explanation": "Incorrect. Refers to 'Unified Memory' (CUDA): Simplifies initial code porting and prototyping."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, copyout(arr[0:n]) is used for: Used for write-only output arrays to avoid H2D transfer.",
    "example": "Used for write-only output arrays to avoid H2D transfer",
    "examTrap": "Do not use copyout when initial host values must be read",
    "keyTakeaway": "copyout(arr[0:n]): Allocates on GPU on entry and copies computed results back to host on exit",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q147",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-data-clauses"
    ],
    "topic": "OpenACC",
    "subtopic": "Data Clauses",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical OpenACC workflow, why or when is **create(arr[0:n])** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Simplifies initial code porting and prototyping",
        "explanation": "Incorrect. Refers to 'Unified Memory' (CUDA): Simplifies initial code porting and prototyping."
      },
      {
        "id": "opt-02",
        "text": "Ensures reproducible HPC performance measurements",
        "explanation": "Incorrect. Refers to 'Benchmark Warm-up' (Benchmarking): Ensures reproducible HPC performance measurements."
      },
      {
        "id": "opt-03",
        "text": "Ideal for temporary scratch buffers between GPU kernels",
        "explanation": "Correct practical application of create(arr[0:n])."
      },
      {
        "id": "opt-04",
        "text": "Enables read-only cache loads and better scheduling",
        "explanation": "Incorrect. Refers to '__restrict__' (CUDA): Enables read-only cache loads and better scheduling."
      },
      {
        "id": "opt-05",
        "text": "Debugs rare loop bugs without stepping thousands of times",
        "explanation": "Incorrect. Refers to 'GDB Conditional Breakpoint' (Debugging): Debugs rare loop bugs without stepping thousands of times."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, create(arr[0:n]) is used for: Ideal for temporary scratch buffers between GPU kernels.",
    "example": "Ideal for temporary scratch buffers between GPU kernels",
    "examTrap": "Reading uninitialized create() memory yields garbage results",
    "keyTakeaway": "create(arr[0:n]): Allocates uninitialized device workspace memory with no H2D or D2H transfers",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q148",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-data-clauses"
    ],
    "topic": "OpenACC",
    "subtopic": "Data Clauses",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical OpenACC workflow, why or when is **present(arr[0:n])** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Hardware scheduling equivalent of an NVIDIA 32-thread warp",
        "explanation": "Incorrect. Refers to 'AMD Wavefront' (AMD Architecture): Hardware scheduling equivalent of an NVIDIA 32-thread warp."
      },
      {
        "id": "opt-02",
        "text": "Prevents duplicate copies inside nested helper functions",
        "explanation": "Correct practical application of present(arr[0:n])."
      },
      {
        "id": "opt-03",
        "text": "Used for write-only output arrays to avoid H2D transfer",
        "explanation": "Incorrect. Refers to 'copyout(arr[0:n])' (OpenACC): Used for write-only output arrays to avoid H2D transfer."
      },
      {
        "id": "opt-04",
        "text": "Best for OS scheduling, serial logic, and branch-heavy control code",
        "explanation": "Incorrect. Refers to 'Latency-Oriented CPU' (Accelerator Architecture): Best for OS scheduling, serial logic, and branch-heavy control code."
      },
      {
        "id": "opt-05",
        "text": "Accelerates multi-GPU AllReduce and peer-to-peer transfers",
        "explanation": "Incorrect. Refers to 'NVIDIA NVLink' (Interconnects): Accelerates multi-GPU AllReduce and peer-to-peer transfers."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, present(arr[0:n]) is used for: Prevents duplicate copies inside nested helper functions.",
    "example": "Prevents duplicate copies inside nested helper functions",
    "examTrap": "Program aborts at runtime if present() data was never mapped",
    "keyTakeaway": "present(arr[0:n]): Asserts that an array is already allocated and valid on the accelerator device",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q149",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-data-sync"
    ],
    "topic": "OpenACC",
    "subtopic": "Data Sync",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical OpenACC workflow, why or when is **#pragma acc update** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Best for OS scheduling, serial logic, and branch-heavy control code",
        "explanation": "Incorrect. Refers to 'Latency-Oriented CPU' (Accelerator Architecture): Best for OS scheduling, serial logic, and branch-heavy control code."
      },
      {
        "id": "opt-02",
        "text": "Essential for multi-day petascale/exascale runs",
        "explanation": "Incorrect. Refers to 'Application Checkpointing' (Optimization): Essential for multi-day petascale/exascale runs."
      },
      {
        "id": "opt-03",
        "text": "Eliminates cache thrashing and stabilizes timings",
        "explanation": "Incorrect. Refers to 'likwid-pin' (Benchmarking): Eliminates cache thrashing and stabilizes timings."
      },
      {
        "id": "opt-04",
        "text": "Use update device(a) or update self(a) to refresh selectively",
        "explanation": "Correct practical application of #pragma acc update."
      },
      {
        "id": "opt-05",
        "text": "Executes one or more resident thread blocks concurrently",
        "explanation": "Incorrect. Refers to 'Streaming Multiprocessor (SM)' (NVIDIA Architecture): Executes one or more resident thread blocks concurrently."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "In practice, #pragma acc update is used for: Use update device(a) or update self(a) to refresh selectively.",
    "example": "Use update device(a) or update self(a) to refresh selectively",
    "examTrap": "Do not exit and re-enter a data region just to refresh one array",
    "keyTakeaway": "#pragma acc update: Explicitly synchronizes modified array data between host and device inside a data region",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q150",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-loop-clauses"
    ],
    "topic": "OpenACC",
    "subtopic": "Loop Clauses",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical OpenACC workflow, why or when is **collapse(k)** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Enables faster PCIe DMA and true async stream overlap",
        "explanation": "Incorrect. Refers to 'Pinned Host Memory' (CUDA): Enables faster PCIe DMA and true async stream overlap."
      },
      {
        "id": "opt-02",
        "text": "Wrap CUDA calls with an error-checking macro",
        "explanation": "Incorrect. Refers to 'cudaGetLastError' (CUDA): Wrap CUDA calls with an error-checking macro."
      },
      {
        "id": "opt-03",
        "text": "Declares exact data read/write requirements to the scheduler",
        "explanation": "Incorrect. Refers to 'command_group handler' (SYCL): Declares exact data read/write requirements to the scheduler."
      },
      {
        "id": "opt-04",
        "text": "Prevents duplicate copies inside nested helper functions",
        "explanation": "Incorrect. Refers to 'present(arr[0:n])' (OpenACC): Prevents duplicate copies inside nested helper functions."
      },
      {
        "id": "opt-05",
        "text": "Exposes more parallelism for 2D/3D stencil and matrix loops",
        "explanation": "Correct practical application of collapse(k)."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, collapse(k) is used for: Exposes more parallelism for 2D/3D stencil and matrix loops.",
    "example": "Exposes more parallelism for 2D/3D stencil and matrix loops",
    "examTrap": "Only valid on tightly nested loops with no intervening code",
    "keyTakeaway": "collapse(k): Flattens k tightly nested loops into a single larger iteration space",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q151",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-async-execution"
    ],
    "topic": "OpenACC",
    "subtopic": "Async Execution",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical OpenACC workflow, why or when is **async(q) & wait(q)** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Maps scalar-style thread code onto wide SIMD GPU hardware",
        "explanation": "Incorrect. Refers to 'SIMT Execution Model' (Accelerator Architecture): Maps scalar-style thread code onto wide SIMD GPU hardware."
      },
      {
        "id": "opt-02",
        "text": "Overlaps CPU work, PCIe transfers, and GPU compute",
        "explanation": "Correct practical application of async(q) & wait(q)."
      },
      {
        "id": "opt-03",
        "text": "Pipelines H2D copy, compute, and D2H copy for data chunks",
        "explanation": "Incorrect. Refers to 'CUDA Streams' (CUDA): Pipelines H2D copy, compute, and D2H copy for data chunks."
      },
      {
        "id": "opt-04",
        "text": "Prevents lost updates in histograms and parallel sums",
        "explanation": "Incorrect. Refers to 'atomicAdd' (CUDA): Prevents lost updates in histograms and parallel sums."
      },
      {
        "id": "opt-05",
        "text": "Multiplies per-core FLOP throughput on unit-stride loops",
        "explanation": "Incorrect. Refers to 'SIMD Auto-Vectorization' (Optimization): Multiplies per-core FLOP throughput on unit-stride loops."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, async(q) & wait(q) is used for: Overlaps CPU work, PCIe transfers, and GPU compute.",
    "example": "Overlaps CPU work, PCIe transfers, and GPU compute",
    "examTrap": "Forgetting wait() before host read creates a race condition",
    "keyTakeaway": "async(q) & wait(q): Launches OpenACC kernels or transfers asynchronously on queue q and syncs with wait",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q152",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-hierarchy"
    ],
    "topic": "OpenCL",
    "subtopic": "Hierarchy",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical OpenCL workflow, why or when is **OpenCL NDRange** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Pinpoints the exact source line causing a segfault",
        "explanation": "Incorrect. Refers to 'GDB bt (backtrace)' (Debugging): Pinpoints the exact source line causing a segfault."
      },
      {
        "id": "opt-02",
        "text": "Simplifies porting pointer-heavy C++/CUDA code to SYCL",
        "explanation": "Incorrect. Refers to 'SYCL USM' (SYCL): Simplifies porting pointer-heavy C++/CUDA code to SYCL."
      },
      {
        "id": "opt-03",
        "text": "Uses cudaMemcpyHostToDevice and cudaMemcpyDeviceToHost",
        "explanation": "Incorrect. Refers to 'cudaMemcpy' (CUDA): Uses cudaMemcpyHostToDevice and cudaMemcpyDeviceToHost."
      },
      {
        "id": "opt-04",
        "text": "Maps 1D, 2D, or 3D scientific grids onto parallel device threads",
        "explanation": "Correct practical application of OpenCL NDRange."
      },
      {
        "id": "opt-05",
        "text": "Enables local_accessor shared-memory tiling in matrix multiply",
        "explanation": "Incorrect. Refers to 'sycl::nd_range<2>' (SYCL): Enables local_accessor shared-memory tiling in matrix multiply."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "In practice, OpenCL NDRange is used for: Maps 1D, 2D, or 3D scientific grids onto parallel device threads.",
    "example": "Maps 1D, 2D, or 3D scientific grids onto parallel device threads",
    "examTrap": "Do not confuse global work size with local workgroup size",
    "keyTakeaway": "OpenCL NDRange: N-dimensional index space defining the total grid of work-items executed by an OpenCL kernel",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q153",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-hierarchy"
    ],
    "topic": "OpenCL",
    "subtopic": "Hierarchy",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical OpenCL workflow, why or when is **Work-Item & Work-Group** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Pinpoints the exact source line causing a segfault",
        "explanation": "Incorrect. Refers to 'GDB bt (backtrace)' (Debugging): Pinpoints the exact source line causing a segfault."
      },
      {
        "id": "opt-02",
        "text": "Enables tiled matrix multiplication with local memory reuse",
        "explanation": "Correct practical application of Work-Item & Work-Group."
      },
      {
        "id": "opt-03",
        "text": "Speeds up multi-GPU collectives and CPU-GPU unified access",
        "explanation": "Incorrect. Refers to 'AMD Infinity Fabric' (AMD Architecture): Speeds up multi-GPU collectives and CPU-GPU unified access."
      },
      {
        "id": "opt-04",
        "text": "Distributed across GPU SMs/CUs without cross-gang synchronization",
        "explanation": "Incorrect. Refers to 'OpenACC Gang' (OpenACC): Distributed across GPU SMs/CUs without cross-gang synchronization."
      },
      {
        "id": "opt-05",
        "text": "Enables read-only cache loads and better scheduling",
        "explanation": "Incorrect. Refers to '__restrict__' (CUDA): Enables read-only cache loads and better scheduling."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, Work-Item & Work-Group is used for: Enables tiled matrix multiplication with local memory reuse.",
    "example": "Enables tiled matrix multiplication with local memory reuse",
    "examTrap": "barrier() only synchronizes within the same work-group",
    "keyTakeaway": "Work-Item & Work-Group: Work-item is a single thread; work-group is a block of work-items sharing local memory",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q154",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-memory-model"
    ],
    "topic": "OpenCL",
    "subtopic": "Memory Model",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical OpenCL workflow, why or when is **OpenCL __local Memory** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Exposes more parallelism for 2D/3D stencil and matrix loops",
        "explanation": "Incorrect. Refers to 'collapse(k)' (OpenACC): Exposes more parallelism for 2D/3D stencil and matrix loops."
      },
      {
        "id": "opt-02",
        "text": "Enables local_accessor shared-memory tiling in matrix multiply",
        "explanation": "Incorrect. Refers to 'sycl::nd_range<2>' (SYCL): Enables local_accessor shared-memory tiling in matrix multiply."
      },
      {
        "id": "opt-03",
        "text": "Stores reused tiles during matrix multiply to cut DRAM traffic",
        "explanation": "Correct practical application of OpenCL __local Memory."
      },
      {
        "id": "opt-04",
        "text": "First low-effort step for AVX2/AVX-512 performance",
        "explanation": "Incorrect. Refers to 'GCC -O3 & -march=native' (Optimization): First low-effort step for AVX2/AVX-512 performance."
      },
      {
        "id": "opt-05",
        "text": "Essential for multi-day petascale/exascale runs",
        "explanation": "Incorrect. Refers to 'Application Checkpointing' (Optimization): Essential for multi-day petascale/exascale runs."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, OpenCL __local Memory is used for: Stores reused tiles during matrix multiply to cut DRAM traffic.",
    "example": "Stores reused tiles during matrix multiply to cut DRAM traffic",
    "examTrap": "Not visible to work-items in other work-groups",
    "keyTakeaway": "OpenCL __local Memory: Fast on-chip scratchpad shared among work-items within the same work-group",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q155",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-memory-model"
    ],
    "topic": "OpenCL",
    "subtopic": "Memory Model",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical OpenCL workflow, why or when is **OpenCL __private Memory** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Holds loop counters and local scalar accumulators",
        "explanation": "Correct practical application of OpenCL __private Memory."
      },
      {
        "id": "opt-02",
        "text": "Enables read-only cache loads and better scheduling",
        "explanation": "Incorrect. Refers to '__restrict__' (CUDA): Enables read-only cache loads and better scheduling."
      },
      {
        "id": "opt-03",
        "text": "Enables ultra-fast warp-level tree reductions",
        "explanation": "Incorrect. Refers to '__shfl_down_sync' (CUDA): Enables ultra-fast warp-level tree reductions."
      },
      {
        "id": "opt-04",
        "text": "Enables faster PCIe DMA and true async stream overlap",
        "explanation": "Incorrect. Refers to 'Pinned Host Memory' (CUDA): Enables faster PCIe DMA and true async stream overlap."
      },
      {
        "id": "opt-05",
        "text": "Used for write-only output arrays to avoid H2D transfer",
        "explanation": "Incorrect. Refers to 'copyout(arr[0:n])' (OpenACC): Used for write-only output arrays to avoid H2D transfer."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, OpenCL __private Memory is used for: Holds loop counters and local scalar accumulators.",
    "example": "Holds loop counters and local scalar accumulators",
    "examTrap": "Excessive private arrays spill to slow global memory",
    "keyTakeaway": "OpenCL __private Memory: Per-work-item private storage typically mapped to fast hardware registers",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q156",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-runtime"
    ],
    "topic": "OpenCL",
    "subtopic": "Runtime",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical OpenCL workflow, why or when is **OpenCL Context** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Groups resources on a selected CPU/GPU/FPGA platform",
        "explanation": "Correct practical application of OpenCL Context."
      },
      {
        "id": "opt-02",
        "text": "Overlaps CPU work, PCIe transfers, and GPU compute",
        "explanation": "Incorrect. Refers to 'async(q) & wait(q)' (OpenACC): Overlaps CPU work, PCIe transfers, and GPU compute."
      },
      {
        "id": "opt-03",
        "text": "Stores filter weights, lookup constants, and parameters",
        "explanation": "Incorrect. Refers to '__constant__ Memory' (CUDA): Stores filter weights, lookup constants, and parameters."
      },
      {
        "id": "opt-04",
        "text": "Multiplies per-core FLOP throughput on unit-stride loops",
        "explanation": "Incorrect. Refers to 'SIMD Auto-Vectorization' (Optimization): Multiplies per-core FLOP throughput on unit-stride loops."
      },
      {
        "id": "opt-05",
        "text": "Maps 1D, 2D, or 3D scientific grids onto parallel device threads",
        "explanation": "Incorrect. Refers to 'OpenCL NDRange' (OpenCL): Maps 1D, 2D, or 3D scientific grids onto parallel device threads."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, OpenCL Context is used for: Groups resources on a selected CPU/GPU/FPGA platform.",
    "example": "Groups resources on a selected CPU/GPU/FPGA platform",
    "examTrap": "Buffers cannot be shared across unrelated contexts directly",
    "keyTakeaway": "OpenCL Context: Environment object managing devices, command queues, memory buffers, and compiled kernels",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q157",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-device-selection"
    ],
    "topic": "SYCL",
    "subtopic": "Device Selection",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical SYCL workflow, why or when is **sycl::gpu_selector_v** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Selects heterogeneous hardware portably at runtime",
        "explanation": "Correct practical application of sycl::gpu_selector_v."
      },
      {
        "id": "opt-02",
        "text": "Resolved by padding 2D shared arrays like tile[32][33]",
        "explanation": "Incorrect. Refers to 'Shared Memory Bank Conflicts' (CUDA): Resolved by padding 2D shared arrays like tile[32][33]."
      },
      {
        "id": "opt-03",
        "text": "Enables faster PCIe DMA and true async stream overlap",
        "explanation": "Incorrect. Refers to 'Pinned Host Memory' (CUDA): Enables faster PCIe DMA and true async stream overlap."
      },
      {
        "id": "opt-04",
        "text": "First low-effort step for AVX2/AVX-512 performance",
        "explanation": "Incorrect. Refers to 'GCC -O3 & -march=native' (Optimization): First low-effort step for AVX2/AVX-512 performance."
      },
      {
        "id": "opt-05",
        "text": "Prevents duplicate copies inside nested helper functions",
        "explanation": "Incorrect. Refers to 'present(arr[0:n])' (OpenACC): Prevents duplicate copies inside nested helper functions."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, sycl::gpu_selector_v is used for: Selects heterogeneous hardware portably at runtime.",
    "example": "Selects heterogeneous hardware portably at runtime",
    "examTrap": "Throws if no GPU runtime backend is available",
    "keyTakeaway": "sycl::gpu_selector_v: Device selector instructing a SYCL queue to target an available GPU accelerator",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q158",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-memory-model"
    ],
    "topic": "SYCL",
    "subtopic": "Memory Model",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical SYCL workflow, why or when is **SYCL USM** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Applied to innermost contiguous loops for coalesced memory access",
        "explanation": "Incorrect. Refers to 'OpenACC Vector' (OpenACC): Applied to innermost contiguous loops for coalesced memory access."
      },
      {
        "id": "opt-02",
        "text": "Enables local_accessor shared-memory tiling in matrix multiply",
        "explanation": "Incorrect. Refers to 'sycl::nd_range<2>' (SYCL): Enables local_accessor shared-memory tiling in matrix multiply."
      },
      {
        "id": "opt-03",
        "text": "First low-effort step for AVX2/AVX-512 performance",
        "explanation": "Incorrect. Refers to 'GCC -O3 & -march=native' (Optimization): First low-effort step for AVX2/AVX-512 performance."
      },
      {
        "id": "opt-04",
        "text": "Executes one or more resident thread blocks concurrently",
        "explanation": "Incorrect. Refers to 'Streaming Multiprocessor (SM)' (NVIDIA Architecture): Executes one or more resident thread blocks concurrently."
      },
      {
        "id": "opt-05",
        "text": "Simplifies porting pointer-heavy C++/CUDA code to SYCL",
        "explanation": "Correct practical application of SYCL USM."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, SYCL USM is used for: Simplifies porting pointer-heavy C++/CUDA code to SYCL.",
    "example": "Simplifies porting pointer-heavy C++/CUDA code to SYCL",
    "examTrap": "USM requires explicit event dependencies unlike buffer DAGs",
    "keyTakeaway": "SYCL USM: Pointer-based memory model allowing host/device sharing via malloc_device/host/shared",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q159",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-parallelism"
    ],
    "topic": "SYCL",
    "subtopic": "Parallelism",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical SYCL workflow, why or when is **sycl::nd_range<2>** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "First low-effort step for AVX2/AVX-512 performance",
        "explanation": "Incorrect. Refers to 'GCC -O3 & -march=native' (Optimization): First low-effort step for AVX2/AVX-512 performance."
      },
      {
        "id": "opt-02",
        "text": "Enables local_accessor shared-memory tiling in matrix multiply",
        "explanation": "Correct practical application of sycl::nd_range<2>."
      },
      {
        "id": "opt-03",
        "text": "Holds loop counters and local scalar accumulators",
        "explanation": "Incorrect. Refers to 'OpenCL __private Memory' (OpenCL): Holds loop counters and local scalar accumulators."
      },
      {
        "id": "opt-04",
        "text": "Initialize arrays in parallel with compute thread binding",
        "explanation": "Incorrect. Refers to 'NUMA First-Touch Policy' (Optimization): Initialize arrays in parallel with compute thread binding."
      },
      {
        "id": "opt-05",
        "text": "Ensures reproducible HPC performance measurements",
        "explanation": "Incorrect. Refers to 'Benchmark Warm-up' (Benchmarking): Ensures reproducible HPC performance measurements."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, sycl::nd_range<2> is used for: Enables local_accessor shared-memory tiling in matrix multiply.",
    "example": "Enables local_accessor shared-memory tiling in matrix multiply",
    "examTrap": "Global range must be divisible by local range",
    "keyTakeaway": "sycl::nd_range<2>: 2D execution range specifying global range and local work-group size for tiled kernels",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q160",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-synchronization"
    ],
    "topic": "SYCL",
    "subtopic": "Synchronization",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical SYCL workflow, why or when is **sycl::local_accessor** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Use update device(a) or update self(a) to refresh selectively",
        "explanation": "Incorrect. Refers to '#pragma acc update' (OpenACC): Use update device(a) or update self(a) to refresh selectively."
      },
      {
        "id": "opt-02",
        "text": "Exposes more parallelism for 2D/3D stencil and matrix loops",
        "explanation": "Incorrect. Refers to 'collapse(k)' (OpenACC): Exposes more parallelism for 2D/3D stencil and matrix loops."
      },
      {
        "id": "opt-03",
        "text": "Used for write-only output arrays to avoid H2D transfer",
        "explanation": "Incorrect. Refers to 'copyout(arr[0:n])' (OpenACC): Used for write-only output arrays to avoid H2D transfer."
      },
      {
        "id": "opt-04",
        "text": "Best for dense matrix math, simulations, and DL",
        "explanation": "Incorrect. Refers to 'Throughput-Oriented GPU' (Accelerator Architecture): Best for dense matrix math, simulations, and DL."
      },
      {
        "id": "opt-05",
        "text": "Reuses input matrix sub-tiles across work-items",
        "explanation": "Correct practical application of sycl::local_accessor."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, sycl::local_accessor is used for: Reuses input matrix sub-tiles across work-items.",
    "example": "Reuses input matrix sub-tiles across work-items",
    "examTrap": "Call item.barrier() after loading a tile before reading",
    "keyTakeaway": "sycl::local_accessor: SYCL 2020 accessor allocating fast work-group local scratchpad memory",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q161",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-execution"
    ],
    "topic": "SYCL",
    "subtopic": "Execution",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical SYCL workflow, why or when is **command_group handler** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Enables ultra-fast warp-level tree reductions",
        "explanation": "Incorrect. Refers to '__shfl_down_sync' (CUDA): Enables ultra-fast warp-level tree reductions."
      },
      {
        "id": "opt-02",
        "text": "Declares exact data read/write requirements to the scheduler",
        "explanation": "Correct practical application of command_group handler."
      },
      {
        "id": "opt-03",
        "text": "Enables faster PCIe DMA and true async stream overlap",
        "explanation": "Incorrect. Refers to 'Pinned Host Memory' (CUDA): Enables faster PCIe DMA and true async stream overlap."
      },
      {
        "id": "opt-04",
        "text": "Initialize arrays in parallel with compute thread binding",
        "explanation": "Incorrect. Refers to 'NUMA First-Touch Policy' (Optimization): Initialize arrays in parallel with compute thread binding."
      },
      {
        "id": "opt-05",
        "text": "Eliminates cache thrashing and stabilizes timings",
        "explanation": "Incorrect. Refers to 'likwid-pin' (Benchmarking): Eliminates cache thrashing and stabilizes timings."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, command_group handler is used for: Declares exact data read/write requirements to the scheduler.",
    "example": "Declares exact data read/write requirements to the scheduler",
    "examTrap": "Cannot perform arbitrary host I/O inside device kernel lambda",
    "keyTakeaway": "command_group handler: Object passed to queue.submit lambda to register accessors and launch parallel_for",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q162",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-host-api"
    ],
    "topic": "CUDA",
    "subtopic": "Host API",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical CUDA workflow, why or when is **cudaMalloc & cudaFree** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Stores reused tiles during matrix multiply to cut DRAM traffic",
        "explanation": "Incorrect. Refers to 'OpenCL __local Memory' (OpenCL): Stores reused tiles during matrix multiply to cut DRAM traffic."
      },
      {
        "id": "opt-02",
        "text": "Simplifies initial code porting and prototyping",
        "explanation": "Incorrect. Refers to 'Unified Memory' (CUDA): Simplifies initial code porting and prototyping."
      },
      {
        "id": "opt-03",
        "text": "Allocates GPU input/output arrays from host C/C++ code",
        "explanation": "Correct practical application of cudaMalloc & cudaFree."
      },
      {
        "id": "opt-04",
        "text": "Uses cudaMemcpyHostToDevice and cudaMemcpyDeviceToHost",
        "explanation": "Incorrect. Refers to 'cudaMemcpy' (CUDA): Uses cudaMemcpyHostToDevice and cudaMemcpyDeviceToHost."
      },
      {
        "id": "opt-05",
        "text": "Exposes more parallelism for 2D/3D stencil and matrix loops",
        "explanation": "Incorrect. Refers to 'collapse(k)' (OpenACC): Exposes more parallelism for 2D/3D stencil and matrix loops."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, cudaMalloc & cudaFree is used for: Allocates GPU input/output arrays from host C/C++ code.",
    "example": "Allocates GPU input/output arrays from host C/C++ code",
    "examTrap": "Passing a host pointer to a non-UM GPU kernel crashes",
    "keyTakeaway": "cudaMalloc & cudaFree: CUDA runtime functions allocating and releasing device global memory (VRAM)",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 11-12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q163",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-host-api"
    ],
    "topic": "CUDA",
    "subtopic": "Host API",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical CUDA workflow, why or when is **cudaMemcpy** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Maps scalar-style thread code onto wide SIMD GPU hardware",
        "explanation": "Incorrect. Refers to 'SIMT Execution Model' (Accelerator Architecture): Maps scalar-style thread code onto wide SIMD GPU hardware."
      },
      {
        "id": "opt-02",
        "text": "Uses cudaMemcpyHostToDevice and cudaMemcpyDeviceToHost",
        "explanation": "Correct practical application of cudaMemcpy."
      },
      {
        "id": "opt-03",
        "text": "Executes one or more resident thread blocks concurrently",
        "explanation": "Incorrect. Refers to 'Streaming Multiprocessor (SM)' (NVIDIA Architecture): Executes one or more resident thread blocks concurrently."
      },
      {
        "id": "opt-04",
        "text": "Simplifies initial code porting and prototyping",
        "explanation": "Incorrect. Refers to 'Unified Memory' (CUDA): Simplifies initial code porting and prototyping."
      },
      {
        "id": "opt-05",
        "text": "Holds loop counters and local scalar accumulators",
        "explanation": "Incorrect. Refers to 'OpenCL __private Memory' (OpenCL): Holds loop counters and local scalar accumulators."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, cudaMemcpy is used for: Uses cudaMemcpyHostToDevice and cudaMemcpyDeviceToHost.",
    "example": "Uses cudaMemcpyHostToDevice and cudaMemcpyDeviceToHost",
    "examTrap": "Synchronous copy blocks host thread until complete",
    "keyTakeaway": "cudaMemcpy: Transfers data synchronously between host RAM and device VRAM with direction flags",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 11-12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q164",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-memory"
    ],
    "topic": "CUDA",
    "subtopic": "Memory",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical CUDA workflow, why or when is **Pinned Host Memory** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Holds loop counters and local scalar accumulators",
        "explanation": "Incorrect. Refers to 'OpenCL __private Memory' (OpenCL): Holds loop counters and local scalar accumulators."
      },
      {
        "id": "opt-02",
        "text": "Runs higher-resolution simulations in constant wall-clock time",
        "explanation": "Incorrect. Refers to 'Gustafson's Law (Weak Scaling)' (Performance Modeling): Runs higher-resolution simulations in constant wall-clock time."
      },
      {
        "id": "opt-03",
        "text": "Enables faster PCIe DMA and true async stream overlap",
        "explanation": "Correct practical application of Pinned Host Memory."
      },
      {
        "id": "opt-04",
        "text": "Accelerates multi-GPU AllReduce and peer-to-peer transfers",
        "explanation": "Incorrect. Refers to 'NVIDIA NVLink' (Interconnects): Accelerates multi-GPU AllReduce and peer-to-peer transfers."
      },
      {
        "id": "opt-05",
        "text": "First low-effort step for AVX2/AVX-512 performance",
        "explanation": "Incorrect. Refers to 'GCC -O3 & -march=native' (Optimization): First low-effort step for AVX2/AVX-512 performance."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, Pinned Host Memory is used for: Enables faster PCIe DMA and true async stream overlap.",
    "example": "Enables faster PCIe DMA and true async stream overlap",
    "examTrap": "Over-allocating pinned memory degrades host OS performance",
    "keyTakeaway": "Pinned Host Memory: Host RAM allocated via cudaMallocHost that cannot be paged out to disk",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 13-14"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q165",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-memory"
    ],
    "topic": "CUDA",
    "subtopic": "Memory",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical CUDA workflow, why or when is **Unified Memory** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Enables local_accessor shared-memory tiling in matrix multiply",
        "explanation": "Incorrect. Refers to 'sycl::nd_range<2>' (SYCL): Enables local_accessor shared-memory tiling in matrix multiply."
      },
      {
        "id": "opt-02",
        "text": "Simplifies porting pointer-heavy C++/CUDA code to SYCL",
        "explanation": "Incorrect. Refers to 'SYCL USM' (SYCL): Simplifies porting pointer-heavy C++/CUDA code to SYCL."
      },
      {
        "id": "opt-03",
        "text": "Identifies which caller triggers an expensive leaf routine",
        "explanation": "Incorrect. Refers to 'gprof Call Graph' (Profiling): Identifies which caller triggers an expensive leaf routine."
      },
      {
        "id": "opt-04",
        "text": "Best for OS scheduling, serial logic, and branch-heavy control code",
        "explanation": "Incorrect. Refers to 'Latency-Oriented CPU' (Accelerator Architecture): Best for OS scheduling, serial logic, and branch-heavy control code."
      },
      {
        "id": "opt-05",
        "text": "Simplifies initial code porting and prototyping",
        "explanation": "Correct practical application of Unified Memory."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, Unified Memory is used for: Simplifies initial code porting and prototyping.",
    "example": "Simplifies initial code porting and prototyping",
    "examTrap": "Alternating CPU/GPU access triggers costly page thrashing",
    "keyTakeaway": "Unified Memory: Single pointer accessible by CPU and GPU via cudaMallocManaged with driver migration",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 13-14"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q166",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-memory"
    ],
    "topic": "CUDA",
    "subtopic": "Memory",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical CUDA workflow, why or when is **Shared Memory Bank Conflicts** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Eliminates cache thrashing and stabilizes timings",
        "explanation": "Incorrect. Refers to 'likwid-pin' (Benchmarking): Eliminates cache thrashing and stabilizes timings."
      },
      {
        "id": "opt-02",
        "text": "Resolved by padding 2D shared arrays like tile[32][33]",
        "explanation": "Correct practical application of Shared Memory Bank Conflicts."
      },
      {
        "id": "opt-03",
        "text": "Stores reused tiles during matrix multiply to cut DRAM traffic",
        "explanation": "Incorrect. Refers to 'OpenCL __local Memory' (OpenCL): Stores reused tiles during matrix multiply to cut DRAM traffic."
      },
      {
        "id": "opt-04",
        "text": "Groups resources on a selected CPU/GPU/FPGA platform",
        "explanation": "Incorrect. Refers to 'OpenCL Context' (OpenCL): Groups resources on a selected CPU/GPU/FPGA platform."
      },
      {
        "id": "opt-05",
        "text": "Initialize arrays in parallel with compute thread binding",
        "explanation": "Incorrect. Refers to 'NUMA First-Touch Policy' (Optimization): Initialize arrays in parallel with compute thread binding."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, Shared Memory Bank Conflicts is used for: Resolved by padding 2D shared arrays like tile[32][33].",
    "example": "Resolved by padding 2D shared arrays like tile[32][33]",
    "examTrap": "Broadcasting the exact same address is NOT a bank conflict",
    "keyTakeaway": "Shared Memory Bank Conflicts: Multiple threads in a warp access distinct addresses mapping to the same bank simultaneously",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 13-14"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q167",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-execution"
    ],
    "topic": "CUDA",
    "subtopic": "Execution",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical CUDA workflow, why or when is **CUDA Streams** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Declares exact data read/write requirements to the scheduler",
        "explanation": "Incorrect. Refers to 'command_group handler' (SYCL): Declares exact data read/write requirements to the scheduler."
      },
      {
        "id": "opt-02",
        "text": "Reuses input matrix sub-tiles across work-items",
        "explanation": "Incorrect. Refers to 'sycl::local_accessor' (SYCL): Reuses input matrix sub-tiles across work-items."
      },
      {
        "id": "opt-03",
        "text": "Pinpoints the exact source line causing a segfault",
        "explanation": "Incorrect. Refers to 'GDB bt (backtrace)' (Debugging): Pinpoints the exact source line causing a segfault."
      },
      {
        "id": "opt-04",
        "text": "Eliminates cache thrashing and stabilizes timings",
        "explanation": "Incorrect. Refers to 'likwid-pin' (Benchmarking): Eliminates cache thrashing and stabilizes timings."
      },
      {
        "id": "opt-05",
        "text": "Pipelines H2D copy, compute, and D2H copy for data chunks",
        "explanation": "Correct practical application of CUDA Streams."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, CUDA Streams is used for: Pipelines H2D copy, compute, and D2H copy for data chunks.",
    "example": "Pipelines H2D copy, compute, and D2H copy for data chunks",
    "examTrap": "Default stream 0 can serialize non-blocking streams",
    "keyTakeaway": "CUDA Streams: Ordered sequence of GPU operations that may overlap with other streams",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 13-14"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q168",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-memory"
    ],
    "topic": "CUDA",
    "subtopic": "Memory",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical CUDA workflow, why or when is **__constant__ Memory** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Holds loop counters and local scalar accumulators",
        "explanation": "Incorrect. Refers to 'OpenCL __private Memory' (OpenCL): Holds loop counters and local scalar accumulators."
      },
      {
        "id": "opt-02",
        "text": "Eliminates cache thrashing and stabilizes timings",
        "explanation": "Incorrect. Refers to 'likwid-pin' (Benchmarking): Eliminates cache thrashing and stabilizes timings."
      },
      {
        "id": "opt-03",
        "text": "Pinpoints the exact source line causing a segfault",
        "explanation": "Incorrect. Refers to 'GDB bt (backtrace)' (Debugging): Pinpoints the exact source line causing a segfault."
      },
      {
        "id": "opt-04",
        "text": "Reuses input matrix sub-tiles across work-items",
        "explanation": "Incorrect. Refers to 'sycl::local_accessor' (SYCL): Reuses input matrix sub-tiles across work-items."
      },
      {
        "id": "opt-05",
        "text": "Stores filter weights, lookup constants, and parameters",
        "explanation": "Correct practical application of __constant__ Memory."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, __constant__ Memory is used for: Stores filter weights, lookup constants, and parameters.",
    "example": "Stores filter weights, lookup constants, and parameters",
    "examTrap": "Divergent addresses serialize constant-cache reads",
    "keyTakeaway": "__constant__ Memory: Read-only memory backed by a per-SM constant cache optimized for uniform warp broadcasts",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 13-14"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q169",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-atomics"
    ],
    "topic": "CUDA",
    "subtopic": "Atomics",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical CUDA workflow, why or when is **atomicAdd** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Accelerates multi-GPU AllReduce and peer-to-peer transfers",
        "explanation": "Incorrect. Refers to 'NVIDIA NVLink' (Interconnects): Accelerates multi-GPU AllReduce and peer-to-peer transfers."
      },
      {
        "id": "opt-02",
        "text": "Groups resources on a selected CPU/GPU/FPGA platform",
        "explanation": "Incorrect. Refers to 'OpenCL Context' (OpenCL): Groups resources on a selected CPU/GPU/FPGA platform."
      },
      {
        "id": "opt-03",
        "text": "Reuses input matrix sub-tiles across work-items",
        "explanation": "Incorrect. Refers to 'sycl::local_accessor' (SYCL): Reuses input matrix sub-tiles across work-items."
      },
      {
        "id": "opt-04",
        "text": "Prevents lost updates in histograms and parallel sums",
        "explanation": "Correct practical application of atomicAdd."
      },
      {
        "id": "opt-05",
        "text": "Use update device(a) or update self(a) to refresh selectively",
        "explanation": "Incorrect. Refers to '#pragma acc update' (OpenACC): Use update device(a) or update self(a) to refresh selectively."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "In practice, atomicAdd is used for: Prevents lost updates in histograms and parallel sums.",
    "example": "Prevents lost updates in histograms and parallel sums",
    "examTrap": "Heavy contention on one address severely serializes warps",
    "keyTakeaway": "atomicAdd: Indivisible read-modify-write addition on shared or global memory",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 13-14"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q170",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-error-handling"
    ],
    "topic": "CUDA",
    "subtopic": "Error Handling",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical CUDA workflow, why or when is **cudaGetLastError** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Wrap CUDA calls with an error-checking macro",
        "explanation": "Correct practical application of cudaGetLastError."
      },
      {
        "id": "opt-02",
        "text": "Eliminates cache thrashing and stabilizes timings",
        "explanation": "Incorrect. Refers to 'likwid-pin' (Benchmarking): Eliminates cache thrashing and stabilizes timings."
      },
      {
        "id": "opt-03",
        "text": "Guides thread pinning and NUMA-aware allocation",
        "explanation": "Incorrect. Refers to 'likwid-topology' (Benchmarking): Guides thread pinning and NUMA-aware allocation."
      },
      {
        "id": "opt-04",
        "text": "Feeds compute-dense data-center GPUs to overcome the memory wall",
        "explanation": "Incorrect. Refers to 'High Bandwidth Memory (HBM)' (GPU Memory): Feeds compute-dense data-center GPUs to overcome the memory wall."
      },
      {
        "id": "opt-05",
        "text": "Best for dense matrix math, simulations, and DL",
        "explanation": "Incorrect. Refers to 'Throughput-Oriented GPU' (Accelerator Architecture): Best for dense matrix math, simulations, and DL."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, cudaGetLastError is used for: Wrap CUDA calls with an error-checking macro.",
    "example": "Wrap CUDA calls with an error-checking macro",
    "examTrap": "Kernel launches are async; sync to catch execution errors",
    "keyTakeaway": "cudaGetLastError: Checks synchronous kernel launch errors and asynchronous execution failures",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 11-14"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q171",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-warp-primitives"
    ],
    "topic": "CUDA",
    "subtopic": "Warp Primitives",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical CUDA workflow, why or when is **__shfl_down_sync** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Used for write-only output arrays to avoid H2D transfer",
        "explanation": "Incorrect. Refers to 'copyout(arr[0:n])' (OpenACC): Used for write-only output arrays to avoid H2D transfer."
      },
      {
        "id": "opt-02",
        "text": "Guides thread pinning and NUMA-aware allocation",
        "explanation": "Incorrect. Refers to 'likwid-topology' (Benchmarking): Guides thread pinning and NUMA-aware allocation."
      },
      {
        "id": "opt-03",
        "text": "Feeds compute-dense data-center GPUs to overcome the memory wall",
        "explanation": "Incorrect. Refers to 'High Bandwidth Memory (HBM)' (GPU Memory): Feeds compute-dense data-center GPUs to overcome the memory wall."
      },
      {
        "id": "opt-04",
        "text": "Hardware scheduling equivalent of an NVIDIA 32-thread warp",
        "explanation": "Incorrect. Refers to 'AMD Wavefront' (AMD Architecture): Hardware scheduling equivalent of an NVIDIA 32-thread warp."
      },
      {
        "id": "opt-05",
        "text": "Enables ultra-fast warp-level tree reductions",
        "explanation": "Correct practical application of __shfl_down_sync."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, __shfl_down_sync is used for: Enables ultra-fast warp-level tree reductions.",
    "example": "Enables ultra-fast warp-level tree reductions",
    "examTrap": "Requires an explicit active thread mask",
    "keyTakeaway": "__shfl_down_sync: Exchanges register values directly between threads inside the same warp",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 13-14"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q172",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-qualifiers"
    ],
    "topic": "CUDA",
    "subtopic": "Qualifiers",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical CUDA workflow, why or when is **__restrict__** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Enables read-only cache loads and better scheduling",
        "explanation": "Correct practical application of __restrict__."
      },
      {
        "id": "opt-02",
        "text": "Wrap CUDA calls with an error-checking macro",
        "explanation": "Incorrect. Refers to 'cudaGetLastError' (CUDA): Wrap CUDA calls with an error-checking macro."
      },
      {
        "id": "opt-03",
        "text": "Accelerates multi-GPU AllReduce and peer-to-peer transfers",
        "explanation": "Incorrect. Refers to 'NVIDIA NVLink' (Interconnects): Accelerates multi-GPU AllReduce and peer-to-peer transfers."
      },
      {
        "id": "opt-04",
        "text": "Ensures reproducible HPC performance measurements",
        "explanation": "Incorrect. Refers to 'Benchmark Warm-up' (Benchmarking): Ensures reproducible HPC performance measurements."
      },
      {
        "id": "opt-05",
        "text": "Enables tiled matrix multiplication with local memory reuse",
        "explanation": "Incorrect. Refers to 'Work-Item & Work-Group' (OpenCL): Enables tiled matrix multiplication with local memory reuse."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, __restrict__ is used for: Enables read-only cache loads and better scheduling.",
    "example": "Enables read-only cache loads and better scheduling",
    "examTrap": "Lying about aliasing causes undefined results",
    "keyTakeaway": "__restrict__: Promises the compiler that pointers do not alias overlapping memory",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 13-14"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q173",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-compiler-flags"
    ],
    "topic": "Optimization",
    "subtopic": "Compiler Flags",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Optimization workflow, why or when is **GCC -O3 & -march=native** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Schedules independent work inside a gang to maximize occupancy",
        "explanation": "Incorrect. Refers to 'OpenACC Worker' (OpenACC): Schedules independent work inside a gang to maximize occupancy."
      },
      {
        "id": "opt-02",
        "text": "Ideal for temporary scratch buffers between GPU kernels",
        "explanation": "Incorrect. Refers to 'create(arr[0:n])' (OpenACC): Ideal for temporary scratch buffers between GPU kernels."
      },
      {
        "id": "opt-03",
        "text": "Feeds compute-dense data-center GPUs to overcome the memory wall",
        "explanation": "Incorrect. Refers to 'High Bandwidth Memory (HBM)' (GPU Memory): Feeds compute-dense data-center GPUs to overcome the memory wall."
      },
      {
        "id": "opt-04",
        "text": "Multiplies per-core FLOP throughput on unit-stride loops",
        "explanation": "Incorrect. Refers to 'SIMD Auto-Vectorization' (Optimization): Multiplies per-core FLOP throughput on unit-stride loops."
      },
      {
        "id": "opt-05",
        "text": "First low-effort step for AVX2/AVX-512 performance",
        "explanation": "Correct practical application of GCC -O3 & -march=native."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, GCC -O3 & -march=native is used for: First low-effort step for AVX2/AVX-512 performance.",
    "example": "First low-effort step for AVX2/AVX-512 performance",
    "examTrap": "Binaries built with -march=native may fail on older CPUs",
    "keyTakeaway": "GCC -O3 & -march=native: Enables aggressive loop optimization, auto-vectorization, and host-specific SIMD instructions",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 16"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q174",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-lapack"
    ],
    "topic": "Math Libraries",
    "subtopic": "LAPACK",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Math Libraries workflow, why or when is **LAPACK Library** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Solves linear systems and eigenvalue problems efficiently",
        "explanation": "Correct practical application of LAPACK Library."
      },
      {
        "id": "opt-02",
        "text": "Enables local_accessor shared-memory tiling in matrix multiply",
        "explanation": "Incorrect. Refers to 'sycl::nd_range<2>' (SYCL): Enables local_accessor shared-memory tiling in matrix multiply."
      },
      {
        "id": "opt-03",
        "text": "First low-effort step for AVX2/AVX-512 performance",
        "explanation": "Incorrect. Refers to 'GCC -O3 & -march=native' (Optimization): First low-effort step for AVX2/AVX-512 performance."
      },
      {
        "id": "opt-04",
        "text": "Ensures reproducible HPC performance measurements",
        "explanation": "Incorrect. Refers to 'Benchmark Warm-up' (Benchmarking): Ensures reproducible HPC performance measurements."
      },
      {
        "id": "opt-05",
        "text": "Best for OS scheduling, serial logic, and branch-heavy control code",
        "explanation": "Incorrect. Refers to 'Latency-Oriented CPU' (Accelerator Architecture): Best for OS scheduling, serial logic, and branch-heavy control code."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, LAPACK Library is used for: Solves linear systems and eigenvalue problems efficiently.",
    "example": "Solves linear systems and eigenvalue problems efficiently",
    "examTrap": "Avoid naive triple-nested LU loops instead of LAPACK",
    "keyTakeaway": "LAPACK Library: Linear Algebra Package providing dense factorizations (LU, QR, Cholesky, SVD) atop BLAS",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 16"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q175",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-intel-mkl"
    ],
    "topic": "Math Libraries",
    "subtopic": "Intel MKL",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Math Libraries workflow, why or when is **Intel oneMKL** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Accelerates multi-GPU AllReduce and peer-to-peer transfers",
        "explanation": "Incorrect. Refers to 'NVIDIA NVLink' (Interconnects): Accelerates multi-GPU AllReduce and peer-to-peer transfers."
      },
      {
        "id": "opt-02",
        "text": "Drops in as a high-speed backend for C/C++/Python apps",
        "explanation": "Correct practical application of Intel oneMKL."
      },
      {
        "id": "opt-03",
        "text": "Eliminates cache thrashing and stabilizes timings",
        "explanation": "Incorrect. Refers to 'likwid-pin' (Benchmarking): Eliminates cache thrashing and stabilizes timings."
      },
      {
        "id": "opt-04",
        "text": "Stores reused tiles during matrix multiply to cut DRAM traffic",
        "explanation": "Incorrect. Refers to 'OpenCL __local Memory' (OpenCL): Stores reused tiles during matrix multiply to cut DRAM traffic."
      },
      {
        "id": "opt-05",
        "text": "Multiplies per-core FLOP throughput on unit-stride loops",
        "explanation": "Incorrect. Refers to 'SIMD Auto-Vectorization' (Optimization): Multiplies per-core FLOP throughput on unit-stride loops."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, Intel oneMKL is used for: Drops in as a high-speed backend for C/C++/Python apps.",
    "example": "Drops in as a high-speed backend for C/C++/Python apps",
    "examTrap": "Link the threading layer matching your OpenMP runtime",
    "keyTakeaway": "Intel oneMKL: Vendor-tuned math library implementing BLAS, LAPACK, FFT, and sparse solvers",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 16"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q176",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-gprof"
    ],
    "topic": "Profiling",
    "subtopic": "gprof",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Profiling workflow, why or when is **gprof Call Graph** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Enables ultra-fast warp-level tree reductions",
        "explanation": "Incorrect. Refers to '__shfl_down_sync' (CUDA): Enables ultra-fast warp-level tree reductions."
      },
      {
        "id": "opt-02",
        "text": "Groups resources on a selected CPU/GPU/FPGA platform",
        "explanation": "Incorrect. Refers to 'OpenCL Context' (OpenCL): Groups resources on a selected CPU/GPU/FPGA platform."
      },
      {
        "id": "opt-03",
        "text": "Identifies which caller triggers an expensive leaf routine",
        "explanation": "Correct practical application of gprof Call Graph."
      },
      {
        "id": "opt-04",
        "text": "Best for OS scheduling, serial logic, and branch-heavy control code",
        "explanation": "Incorrect. Refers to 'Latency-Oriented CPU' (Accelerator Architecture): Best for OS scheduling, serial logic, and branch-heavy control code."
      },
      {
        "id": "opt-05",
        "text": "Selects heterogeneous hardware portably at runtime",
        "explanation": "Incorrect. Refers to 'sycl::gpu_selector_v' (SYCL): Selects heterogeneous hardware portably at runtime."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, gprof Call Graph is used for: Identifies which caller triggers an expensive leaf routine.",
    "example": "Identifies which caller triggers an expensive leaf routine",
    "examTrap": "gprof does not measure GPU kernel execution time",
    "keyTakeaway": "gprof Call Graph: Shows parent-child call relationships and inclusive execution time per function",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 15"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q177",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-gdb"
    ],
    "topic": "Debugging",
    "subtopic": "GDB",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Debugging workflow, why or when is **GDB bt (backtrace)** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Eliminates cache thrashing and stabilizes timings",
        "explanation": "Incorrect. Refers to 'likwid-pin' (Benchmarking): Eliminates cache thrashing and stabilizes timings."
      },
      {
        "id": "opt-02",
        "text": "Applied to innermost contiguous loops for coalesced memory access",
        "explanation": "Incorrect. Refers to 'OpenACC Vector' (OpenACC): Applied to innermost contiguous loops for coalesced memory access."
      },
      {
        "id": "opt-03",
        "text": "Feeds compute-dense data-center GPUs to overcome the memory wall",
        "explanation": "Incorrect. Refers to 'High Bandwidth Memory (HBM)' (GPU Memory): Feeds compute-dense data-center GPUs to overcome the memory wall."
      },
      {
        "id": "opt-04",
        "text": "Pinpoints the exact source line causing a segfault",
        "explanation": "Correct practical application of GDB bt (backtrace)."
      },
      {
        "id": "opt-05",
        "text": "Pipelines H2D copy, compute, and D2H copy for data chunks",
        "explanation": "Incorrect. Refers to 'CUDA Streams' (CUDA): Pipelines H2D copy, compute, and D2H copy for data chunks."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "In practice, GDB bt (backtrace) is used for: Pinpoints the exact source line causing a segfault.",
    "example": "Pinpoints the exact source line causing a segfault",
    "examTrap": "Requires compiling with -g for line numbers",
    "keyTakeaway": "GDB bt (backtrace): Prints active call stack frames at the point of a crash or breakpoint",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 15"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q178",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-gdb"
    ],
    "topic": "Debugging",
    "subtopic": "GDB",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Debugging workflow, why or when is **GDB Conditional Breakpoint** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Debugs rare loop bugs without stepping thousands of times",
        "explanation": "Correct practical application of GDB Conditional Breakpoint."
      },
      {
        "id": "opt-02",
        "text": "Speeds up multi-GPU collectives and CPU-GPU unified access",
        "explanation": "Incorrect. Refers to 'AMD Infinity Fabric' (AMD Architecture): Speeds up multi-GPU collectives and CPU-GPU unified access."
      },
      {
        "id": "opt-03",
        "text": "Drops in as a high-speed backend for C/C++/Python apps",
        "explanation": "Incorrect. Refers to 'Intel oneMKL' (Math Libraries): Drops in as a high-speed backend for C/C++/Python apps."
      },
      {
        "id": "opt-04",
        "text": "Solves linear systems and eigenvalue problems efficiently",
        "explanation": "Incorrect. Refers to 'LAPACK Library' (Math Libraries): Solves linear systems and eigenvalue problems efficiently."
      },
      {
        "id": "opt-05",
        "text": "Pipelines H2D copy, compute, and D2H copy for data chunks",
        "explanation": "Incorrect. Refers to 'CUDA Streams' (CUDA): Pipelines H2D copy, compute, and D2H copy for data chunks."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, GDB Conditional Breakpoint is used for: Debugs rare loop bugs without stepping thousands of times.",
    "example": "Debugs rare loop bugs without stepping thousands of times",
    "examTrap": "Do not confuse = with == in condition",
    "keyTakeaway": "GDB Conditional Breakpoint: Pauses execution only when a boolean expression evaluates true (break 42 if i==999)",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 15"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q179",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-likwid"
    ],
    "topic": "Benchmarking",
    "subtopic": "LIKWID",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Benchmarking workflow, why or when is **likwid-topology** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Guides thread pinning and NUMA-aware allocation",
        "explanation": "Correct practical application of likwid-topology."
      },
      {
        "id": "opt-02",
        "text": "Enables tiled matrix multiplication with local memory reuse",
        "explanation": "Incorrect. Refers to 'Work-Item & Work-Group' (OpenCL): Enables tiled matrix multiplication with local memory reuse."
      },
      {
        "id": "opt-03",
        "text": "Solves linear systems and eigenvalue problems efficiently",
        "explanation": "Incorrect. Refers to 'LAPACK Library' (Math Libraries): Solves linear systems and eigenvalue problems efficiently."
      },
      {
        "id": "opt-04",
        "text": "Allocates GPU input/output arrays from host C/C++ code",
        "explanation": "Incorrect. Refers to 'cudaMalloc & cudaFree' (CUDA): Allocates GPU input/output arrays from host C/C++ code."
      },
      {
        "id": "opt-05",
        "text": "Feeds compute-dense data-center GPUs to overcome the memory wall",
        "explanation": "Incorrect. Refers to 'High Bandwidth Memory (HBM)' (GPU Memory): Feeds compute-dense data-center GPUs to overcome the memory wall."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, likwid-topology is used for: Guides thread pinning and NUMA-aware allocation.",
    "example": "Guides thread pinning and NUMA-aware allocation",
    "examTrap": "Ignoring NUMA harms multi-socket memory bandwidth",
    "keyTakeaway": "likwid-topology: CLI displaying CPU sockets, cores, hyperthreads, NUMA domains, and caches",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 17"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q180",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-likwid"
    ],
    "topic": "Benchmarking",
    "subtopic": "LIKWID",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Benchmarking workflow, why or when is **likwid-pin** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Exposes more parallelism for 2D/3D stencil and matrix loops",
        "explanation": "Incorrect. Refers to 'collapse(k)' (OpenACC): Exposes more parallelism for 2D/3D stencil and matrix loops."
      },
      {
        "id": "opt-02",
        "text": "Identifies which caller triggers an expensive leaf routine",
        "explanation": "Incorrect. Refers to 'gprof Call Graph' (Profiling): Identifies which caller triggers an expensive leaf routine."
      },
      {
        "id": "opt-03",
        "text": "Eliminates cache thrashing and stabilizes timings",
        "explanation": "Correct practical application of likwid-pin."
      },
      {
        "id": "opt-04",
        "text": "Enables faster PCIe DMA and true async stream overlap",
        "explanation": "Incorrect. Refers to 'Pinned Host Memory' (CUDA): Enables faster PCIe DMA and true async stream overlap."
      },
      {
        "id": "opt-05",
        "text": "Debugs rare loop bugs without stepping thousands of times",
        "explanation": "Incorrect. Refers to 'GDB Conditional Breakpoint' (Debugging): Debugs rare loop bugs without stepping thousands of times."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, likwid-pin is used for: Eliminates cache thrashing and stabilizes timings.",
    "example": "Eliminates cache thrashing and stabilizes timings",
    "examTrap": "Oversubscribing one socket slows parallel scaling",
    "keyTakeaway": "likwid-pin: Pins threaded processes to specific physical CPU cores to prevent migration",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 17"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q181",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-warm-up"
    ],
    "topic": "Benchmarking",
    "subtopic": "Warm-up",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Benchmarking workflow, why or when is **Benchmark Warm-up** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Feeds compute-dense data-center GPUs to overcome the memory wall",
        "explanation": "Incorrect. Refers to 'High Bandwidth Memory (HBM)' (GPU Memory): Feeds compute-dense data-center GPUs to overcome the memory wall."
      },
      {
        "id": "opt-02",
        "text": "Enables local_accessor shared-memory tiling in matrix multiply",
        "explanation": "Incorrect. Refers to 'sycl::nd_range<2>' (SYCL): Enables local_accessor shared-memory tiling in matrix multiply."
      },
      {
        "id": "opt-03",
        "text": "Ensures reproducible HPC performance measurements",
        "explanation": "Correct practical application of Benchmark Warm-up."
      },
      {
        "id": "opt-04",
        "text": "Essential for multi-day petascale/exascale runs",
        "explanation": "Incorrect. Refers to 'Application Checkpointing' (Optimization): Essential for multi-day petascale/exascale runs."
      },
      {
        "id": "opt-05",
        "text": "Multiplies per-core FLOP throughput on unit-stride loops",
        "explanation": "Incorrect. Refers to 'SIMD Auto-Vectorization' (Optimization): Multiplies per-core FLOP throughput on unit-stride loops."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, Benchmark Warm-up is used for: Ensures reproducible HPC performance measurements.",
    "example": "Ensures reproducible HPC performance measurements",
    "examTrap": "Timing the first iteration inflates cold-start latency",
    "keyTakeaway": "Benchmark Warm-up: Running untimed iterations before timing to warm caches and stabilize clocks",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 17"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q182",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-vectorization"
    ],
    "topic": "Optimization",
    "subtopic": "Vectorization",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Optimization workflow, why or when is **SIMD Auto-Vectorization** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Resolved by padding 2D shared arrays like tile[32][33]",
        "explanation": "Incorrect. Refers to 'Shared Memory Bank Conflicts' (CUDA): Resolved by padding 2D shared arrays like tile[32][33]."
      },
      {
        "id": "opt-02",
        "text": "Wrap CUDA calls with an error-checking macro",
        "explanation": "Incorrect. Refers to 'cudaGetLastError' (CUDA): Wrap CUDA calls with an error-checking macro."
      },
      {
        "id": "opt-03",
        "text": "Multiplies per-core FLOP throughput on unit-stride loops",
        "explanation": "Correct practical application of SIMD Auto-Vectorization."
      },
      {
        "id": "opt-04",
        "text": "Prevents duplicate copies inside nested helper functions",
        "explanation": "Incorrect. Refers to 'present(arr[0:n])' (OpenACC): Prevents duplicate copies inside nested helper functions."
      },
      {
        "id": "opt-05",
        "text": "Exposes more parallelism for 2D/3D stencil and matrix loops",
        "explanation": "Incorrect. Refers to 'collapse(k)' (OpenACC): Exposes more parallelism for 2D/3D stencil and matrix loops."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, SIMD Auto-Vectorization is used for: Multiplies per-core FLOP throughput on unit-stride loops.",
    "example": "Multiplies per-core FLOP throughput on unit-stride loops",
    "examTrap": "Pointer aliasing and dependencies block vectorization",
    "keyTakeaway": "SIMD Auto-Vectorization: Packs multiple loop iterations into wide vector registers (AVX/AVX-512)",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 16 & 18"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q183",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-checkpointing"
    ],
    "topic": "Optimization",
    "subtopic": "Checkpointing",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Optimization workflow, why or when is **Application Checkpointing** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Speeds up multi-GPU collectives and CPU-GPU unified access",
        "explanation": "Incorrect. Refers to 'AMD Infinity Fabric' (AMD Architecture): Speeds up multi-GPU collectives and CPU-GPU unified access."
      },
      {
        "id": "opt-02",
        "text": "Maps 1D, 2D, or 3D scientific grids onto parallel device threads",
        "explanation": "Incorrect. Refers to 'OpenCL NDRange' (OpenCL): Maps 1D, 2D, or 3D scientific grids onto parallel device threads."
      },
      {
        "id": "opt-03",
        "text": "Resolved by padding 2D shared arrays like tile[32][33]",
        "explanation": "Incorrect. Refers to 'Shared Memory Bank Conflicts' (CUDA): Resolved by padding 2D shared arrays like tile[32][33]."
      },
      {
        "id": "opt-04",
        "text": "Essential for multi-day petascale/exascale runs",
        "explanation": "Correct practical application of Application Checkpointing."
      },
      {
        "id": "opt-05",
        "text": "Ensures reproducible HPC performance measurements",
        "explanation": "Incorrect. Refers to 'Benchmark Warm-up' (Benchmarking): Ensures reproducible HPC performance measurements."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "In practice, Application Checkpointing is used for: Essential for multi-day petascale/exascale runs.",
    "example": "Essential for multi-day petascale/exascale runs",
    "examTrap": "Over-frequent checkpointing bottlenecks on filesystem I/O",
    "keyTakeaway": "Application Checkpointing: Periodically saves simulation state to storage to resume after node failure",
    "sourceReferences": [
      "ACC HPC AI Syllabus.pdf, Mod 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q184",
    "subjectId": "hpc",
    "moduleId": "hpc-m5",
    "topicIds": [
      "hpc-m5"
    ],
    "subtopicIds": [
      "hpc-m5-memory"
    ],
    "topic": "Optimization",
    "subtopic": "Memory",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Optimization workflow, why or when is **NUMA First-Touch Policy** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Maps 1D, 2D, or 3D scientific grids onto parallel device threads",
        "explanation": "Incorrect. Refers to 'OpenCL NDRange' (OpenCL): Maps 1D, 2D, or 3D scientific grids onto parallel device threads."
      },
      {
        "id": "opt-02",
        "text": "Initialize arrays in parallel with compute thread binding",
        "explanation": "Correct practical application of NUMA First-Touch Policy."
      },
      {
        "id": "opt-03",
        "text": "Solves linear systems and eigenvalue problems efficiently",
        "explanation": "Incorrect. Refers to 'LAPACK Library' (Math Libraries): Solves linear systems and eigenvalue problems efficiently."
      },
      {
        "id": "opt-04",
        "text": "Best for dense matrix math, simulations, and DL",
        "explanation": "Incorrect. Refers to 'Throughput-Oriented GPU' (Accelerator Architecture): Best for dense matrix math, simulations, and DL."
      },
      {
        "id": "opt-05",
        "text": "Used for write-only output arrays to avoid H2D transfer",
        "explanation": "Incorrect. Refers to 'copyout(arr[0:n])' (OpenACC): Used for write-only output arrays to avoid H2D transfer."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, NUMA First-Touch Policy is used for: Initialize arrays in parallel with compute thread binding.",
    "example": "Initialize arrays in parallel with compute thread binding",
    "examTrap": "Serial init by thread 0 puts all data on socket 0",
    "keyTakeaway": "NUMA First-Touch Policy: OS allocates physical memory pages on the NUMA node of the thread first writing them",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 16"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q185",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-gpu-vs-cpu"
    ],
    "topic": "Accelerator Architecture",
    "subtopic": "GPU vs CPU",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Accelerator Architecture misconception: 'Do not assume CPU cores have higher raw FLOPS than GPUs'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Processor optimizing single-thread speed using large caches, branch predictors, and out-of-order execution",
        "explanation": "Correctly clarifies the rule: Do not assume CPU cores have higher raw FLOPS than GPUs"
      },
      {
        "id": "opt-02",
        "text": "Ratio of FLOPs performed to bytes transferred from off-chip memory (FLOP/byte)",
        "explanation": "Incorrect. Refers to 'Arithmetic Intensity (AI)' (Performance Modeling): Determines whether a kernel is compute-bound or memory-bound."
      },
      {
        "id": "opt-03",
        "text": "Ordered sequence of GPU operations that may overlap with other streams",
        "explanation": "Incorrect. Refers to 'CUDA Streams' (CUDA): Pipelines H2D copy, compute, and D2H copy for data chunks."
      },
      {
        "id": "opt-04",
        "text": "Work-item is a single thread; work-group is a block of work-items sharing local memory",
        "explanation": "Incorrect. Refers to 'Work-Item & Work-Group' (OpenCL): Enables tiled matrix multiplication with local memory reuse."
      },
      {
        "id": "opt-05",
        "text": "Pointer-based memory model allowing host/device sharing via malloc_device/host/shared",
        "explanation": "Incorrect. Refers to 'SYCL USM' (SYCL): Simplifies porting pointer-heavy C++/CUDA code to SYCL."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Clarification on Latency-Oriented CPU: Processor optimizing single-thread speed using large caches, branch predictors, and out-of-order execution Avoid the trap: Do not assume CPU cores have higher raw FLOPS than GPUs.",
    "example": "Best for OS scheduling, serial logic, and branch-heavy control code",
    "examTrap": "Do not assume CPU cores have higher raw FLOPS than GPUs",
    "keyTakeaway": "Latency-Oriented CPU: Processor optimizing single-thread speed using large caches, branch predictors, and out-of-order execution",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 1-2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q186",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-gpu-vs-cpu"
    ],
    "topic": "Accelerator Architecture",
    "subtopic": "GPU vs CPU",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Accelerator Architecture misconception: 'GPUs hide latency via massive multithreading rather than huge caches'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Coarsest level of parallelism in OpenACC, roughly equivalent to a CUDA thread block",
        "explanation": "Incorrect. Refers to 'OpenACC Gang' (OpenACC): Distributed across GPU SMs/CUs without cross-gang synchronization."
      },
      {
        "id": "opt-02",
        "text": "Processor optimizing single-thread speed using large caches, branch predictors, and out-of-order execution",
        "explanation": "Incorrect. Refers to 'Latency-Oriented CPU' (Accelerator Architecture): Best for OS scheduling, serial logic, and branch-heavy control code."
      },
      {
        "id": "opt-03",
        "text": "CUDA runtime functions allocating and releasing device global memory (VRAM)",
        "explanation": "Incorrect. Refers to 'cudaMalloc & cudaFree' (CUDA): Allocates GPU input/output arrays from host C/C++ code."
      },
      {
        "id": "opt-04",
        "text": "Transfers data synchronously between host RAM and device VRAM with direction flags",
        "explanation": "Incorrect. Refers to 'cudaMemcpy' (CUDA): Uses cudaMemcpyHostToDevice and cudaMemcpyDeviceToHost."
      },
      {
        "id": "opt-05",
        "text": "Processor dedicating most die area to thousands of lightweight ALUs to maximize parallel work per second",
        "explanation": "Correctly clarifies the rule: GPUs hide latency via massive multithreading rather than huge caches"
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Clarification on Throughput-Oriented GPU: Processor dedicating most die area to thousands of lightweight ALUs to maximize parallel work per second Avoid the trap: GPUs hide latency via massive multithreading rather than huge caches.",
    "example": "Best for dense matrix math, simulations, and DL",
    "examTrap": "GPUs hide latency via massive multithreading rather than huge caches",
    "keyTakeaway": "Throughput-Oriented GPU: Processor dedicating most die area to thousands of lightweight ALUs to maximize parallel work per second",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 1-2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q187",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-simt"
    ],
    "topic": "Accelerator Architecture",
    "subtopic": "SIMT",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Accelerator Architecture misconception: 'Divergent branches within a warp serialize both paths'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Per-work-item private storage typically mapped to fast hardware registers",
        "explanation": "Incorrect. Refers to 'OpenCL __private Memory' (OpenCL): Holds loop counters and local scalar accumulators."
      },
      {
        "id": "opt-02",
        "text": "Environment object managing devices, command queues, memory buffers, and compiled kernels",
        "explanation": "Incorrect. Refers to 'OpenCL Context' (OpenCL): Groups resources on a selected CPU/GPU/FPGA platform."
      },
      {
        "id": "opt-03",
        "text": "Single Instruction Multiple Threads where one instruction executes across all threads in a warp or wavefront",
        "explanation": "Correctly clarifies the rule: Divergent branches within a warp serialize both paths"
      },
      {
        "id": "opt-04",
        "text": "Lockstep SIMT execution group of 64 threads on AMD GCN/CDNA GPUs (32 or 64 on RDNA)",
        "explanation": "Incorrect. Refers to 'AMD Wavefront' (AMD Architecture): Hardware scheduling equivalent of an NVIDIA 32-thread warp."
      },
      {
        "id": "opt-05",
        "text": "Processor dedicating most die area to thousands of lightweight ALUs to maximize parallel work per second",
        "explanation": "Incorrect. Refers to 'Throughput-Oriented GPU' (Accelerator Architecture): Best for dense matrix math, simulations, and DL."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Clarification on SIMT Execution Model: Single Instruction Multiple Threads where one instruction executes across all threads in a warp or wavefront Avoid the trap: Divergent branches within a warp serialize both paths.",
    "example": "Maps scalar-style thread code onto wide SIMD GPU hardware",
    "examTrap": "Divergent branches within a warp serialize both paths",
    "keyTakeaway": "SIMT Execution Model: Single Instruction Multiple Threads where one instruction executes across all threads in a warp or wavefront",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 2-3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q188",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-sm"
    ],
    "topic": "NVIDIA Architecture",
    "subtopic": "SM",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common NVIDIA Architecture misconception: 'Do not confuse an SM with a single scalar CUDA core'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Multiple threads in a warp access distinct addresses mapping to the same bank simultaneously",
        "explanation": "Incorrect. Refers to 'Shared Memory Bank Conflicts' (CUDA): Resolved by padding 2D shared arrays like tile[32][33]."
      },
      {
        "id": "opt-02",
        "text": "Core parallel compute block in an NVIDIA GPU with CUDA cores, Tensor cores, registers, and shared memory",
        "explanation": "Correctly clarifies the rule: Do not confuse an SM with a single scalar CUDA core"
      },
      {
        "id": "opt-03",
        "text": "Ratio of FLOPs performed to bytes transferred from off-chip memory (FLOP/byte)",
        "explanation": "Incorrect. Refers to 'Arithmetic Intensity (AI)' (Performance Modeling): Determines whether a kernel is compute-bound or memory-bound."
      },
      {
        "id": "opt-04",
        "text": "Coarsest level of parallelism in OpenACC, roughly equivalent to a CUDA thread block",
        "explanation": "Incorrect. Refers to 'OpenACC Gang' (OpenACC): Distributed across GPU SMs/CUs without cross-gang synchronization."
      },
      {
        "id": "opt-05",
        "text": "CLI displaying CPU sockets, cores, hyperthreads, NUMA domains, and caches",
        "explanation": "Incorrect. Refers to 'likwid-topology' (Benchmarking): Guides thread pinning and NUMA-aware allocation."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Clarification on Streaming Multiprocessor (SM): Core parallel compute block in an NVIDIA GPU with CUDA cores, Tensor cores, registers, and shared memory Avoid the trap: Do not confuse an SM with a single scalar CUDA core.",
    "example": "Executes one or more resident thread blocks concurrently",
    "examTrap": "Do not confuse an SM with a single scalar CUDA core",
    "keyTakeaway": "Streaming Multiprocessor (SM): Core parallel compute block in an NVIDIA GPU with CUDA cores, Tensor cores, registers, and shared memory",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q189",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-wavefront"
    ],
    "topic": "AMD Architecture",
    "subtopic": "Wavefront",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common AMD Architecture misconception: 'Hardcoding warp width 32 breaks portability on 64-wide AMD CDNA GPUs'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Packs multiple loop iterations into wide vector registers (AVX/AVX-512)",
        "explanation": "Incorrect. Refers to 'SIMD Auto-Vectorization' (Optimization): Multiplies per-core FLOP throughput on unit-stride loops."
      },
      {
        "id": "opt-02",
        "text": "Prints active call stack frames at the point of a crash or breakpoint",
        "explanation": "Incorrect. Refers to 'GDB bt (backtrace)' (Debugging): Pinpoints the exact source line causing a segfault."
      },
      {
        "id": "opt-03",
        "text": "Lockstep SIMT execution group of 64 threads on AMD GCN/CDNA GPUs (32 or 64 on RDNA)",
        "explanation": "Correctly clarifies the rule: Hardcoding warp width 32 breaks portability on 64-wide AMD CDNA GPUs"
      },
      {
        "id": "opt-04",
        "text": "Single Instruction Multiple Threads where one instruction executes across all threads in a warp or wavefront",
        "explanation": "Incorrect. Refers to 'SIMT Execution Model' (Accelerator Architecture): Maps scalar-style thread code onto wide SIMD GPU hardware."
      },
      {
        "id": "opt-05",
        "text": "AMD high-bandwidth coherent interconnect linking CPUs, GPUs, and chiplets within HPC nodes",
        "explanation": "Incorrect. Refers to 'AMD Infinity Fabric' (AMD Architecture): Speeds up multi-GPU collectives and CPU-GPU unified access."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Clarification on AMD Wavefront: Lockstep SIMT execution group of 64 threads on AMD GCN/CDNA GPUs (32 or 64 on RDNA) Avoid the trap: Hardcoding warp width 32 breaks portability on 64-wide AMD CDNA GPUs.",
    "example": "Hardware scheduling equivalent of an NVIDIA 32-thread warp",
    "examTrap": "Hardcoding warp width 32 breaks portability on 64-wide AMD CDNA GPUs",
    "keyTakeaway": "AMD Wavefront: Lockstep SIMT execution group of 64 threads on AMD GCN/CDNA GPUs (32 or 64 on RDNA)",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q190",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-hbm"
    ],
    "topic": "GPU Memory",
    "subtopic": "HBM",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common GPU Memory misconception: 'HBM is volatile DRAM, not persistent NVMe storage'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Asserts that an array is already allocated and valid on the accelerator device",
        "explanation": "Incorrect. Refers to 'present(arr[0:n])' (OpenACC): Prevents duplicate copies inside nested helper functions."
      },
      {
        "id": "opt-02",
        "text": "3D-stacked DRAM on a wide interposer bus delivering terabytes per second of GPU memory bandwidth",
        "explanation": "Correctly clarifies the rule: HBM is volatile DRAM, not persistent NVMe storage"
      },
      {
        "id": "opt-03",
        "text": "Promises the compiler that pointers do not alias overlapping memory",
        "explanation": "Incorrect. Refers to '__restrict__' (CUDA): Enables read-only cache loads and better scheduling."
      },
      {
        "id": "opt-04",
        "text": "N-dimensional index space defining the total grid of work-items executed by an OpenCL kernel",
        "explanation": "Incorrect. Refers to 'OpenCL NDRange' (OpenCL): Maps 1D, 2D, or 3D scientific grids onto parallel device threads."
      },
      {
        "id": "opt-05",
        "text": "Multiple threads in a warp access distinct addresses mapping to the same bank simultaneously",
        "explanation": "Incorrect. Refers to 'Shared Memory Bank Conflicts' (CUDA): Resolved by padding 2D shared arrays like tile[32][33]."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Clarification on High Bandwidth Memory (HBM): 3D-stacked DRAM on a wide interposer bus delivering terabytes per second of GPU memory bandwidth Avoid the trap: HBM is volatile DRAM, not persistent NVMe storage.",
    "example": "Feeds compute-dense data-center GPUs to overcome the memory wall",
    "examTrap": "HBM is volatile DRAM, not persistent NVMe storage",
    "keyTakeaway": "High Bandwidth Memory (HBM): 3D-stacked DRAM on a wide interposer bus delivering terabytes per second of GPU memory bandwidth",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q191",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-nvlink"
    ],
    "topic": "Interconnects",
    "subtopic": "NVLink",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Interconnects misconception: 'Do not confuse intra-node NVLink with host-to-GPU PCIe'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Models speedup when problem size scales with processor count while work per processor stays fixed",
        "explanation": "Incorrect. Refers to 'Gustafson's Law (Weak Scaling)' (Performance Modeling): Runs higher-resolution simulations in constant wall-clock time."
      },
      {
        "id": "opt-02",
        "text": "High-speed direct GPU-to-GPU interconnect offering higher bandwidth and lower latency than PCIe",
        "explanation": "Correctly clarifies the rule: Do not confuse intra-node NVLink with host-to-GPU PCIe"
      },
      {
        "id": "opt-03",
        "text": "OS allocates physical memory pages on the NUMA node of the thread first writing them",
        "explanation": "Incorrect. Refers to 'NUMA First-Touch Policy' (Optimization): Initialize arrays in parallel with compute thread binding."
      },
      {
        "id": "opt-04",
        "text": "Core parallel compute block in an NVIDIA GPU with CUDA cores, Tensor cores, registers, and shared memory",
        "explanation": "Incorrect. Refers to 'Streaming Multiprocessor (SM)' (NVIDIA Architecture): Executes one or more resident thread blocks concurrently."
      },
      {
        "id": "opt-05",
        "text": "Launches OpenACC kernels or transfers asynchronously on queue q and syncs with wait",
        "explanation": "Incorrect. Refers to 'async(q) & wait(q)' (OpenACC): Overlaps CPU work, PCIe transfers, and GPU compute."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Clarification on NVIDIA NVLink: High-speed direct GPU-to-GPU interconnect offering higher bandwidth and lower latency than PCIe Avoid the trap: Do not confuse intra-node NVLink with host-to-GPU PCIe.",
    "example": "Accelerates multi-GPU AllReduce and peer-to-peer transfers",
    "examTrap": "Do not confuse intra-node NVLink with host-to-GPU PCIe",
    "keyTakeaway": "NVIDIA NVLink: High-speed direct GPU-to-GPU interconnect offering higher bandwidth and lower latency than PCIe",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q192",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-infinity-fabric"
    ],
    "topic": "AMD Architecture",
    "subtopic": "Infinity Fabric",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common AMD Architecture misconception: 'Infinity Fabric is AMD's equivalent of NVLink, not Ethernet'?",
    "options": [
      {
        "id": "opt-01",
        "text": "AMD high-bandwidth coherent interconnect linking CPUs, GPUs, and chiplets within HPC nodes",
        "explanation": "Correctly clarifies the rule: Infinity Fabric is AMD's equivalent of NVLink, not Ethernet"
      },
      {
        "id": "opt-02",
        "text": "CUDA runtime functions allocating and releasing device global memory (VRAM)",
        "explanation": "Incorrect. Refers to 'cudaMalloc & cudaFree' (CUDA): Allocates GPU input/output arrays from host C/C++ code."
      },
      {
        "id": "opt-03",
        "text": "2D execution range specifying global range and local work-group size for tiled kernels",
        "explanation": "Incorrect. Refers to 'sycl::nd_range<2>' (SYCL): Enables local_accessor shared-memory tiling in matrix multiply."
      },
      {
        "id": "opt-04",
        "text": "Middle level of parallelism inside a gang, corresponding roughly to a warp",
        "explanation": "Incorrect. Refers to 'OpenACC Worker' (OpenACC): Schedules independent work inside a gang to maximize occupancy."
      },
      {
        "id": "opt-05",
        "text": "Fast on-chip scratchpad shared among work-items within the same work-group",
        "explanation": "Incorrect. Refers to 'OpenCL __local Memory' (OpenCL): Stores reused tiles during matrix multiply to cut DRAM traffic."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Clarification on AMD Infinity Fabric: AMD high-bandwidth coherent interconnect linking CPUs, GPUs, and chiplets within HPC nodes Avoid the trap: Infinity Fabric is AMD's equivalent of NVLink, not Ethernet.",
    "example": "Speeds up multi-GPU collectives and CPU-GPU unified access",
    "examTrap": "Infinity Fabric is AMD's equivalent of NVLink, not Ethernet",
    "keyTakeaway": "AMD Infinity Fabric: AMD high-bandwidth coherent interconnect linking CPUs, GPUs, and chiplets within HPC nodes",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q193",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-arithmetic-intensi"
    ],
    "topic": "Performance Modeling",
    "subtopic": "Arithmetic Intensity",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Performance Modeling misconception: 'Do not confuse total FLOPS with FLOP/byte'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Fast on-chip scratchpad shared among work-items within the same work-group",
        "explanation": "Incorrect. Refers to 'OpenCL __local Memory' (OpenCL): Stores reused tiles during matrix multiply to cut DRAM traffic."
      },
      {
        "id": "opt-02",
        "text": "AMD high-bandwidth coherent interconnect linking CPUs, GPUs, and chiplets within HPC nodes",
        "explanation": "Incorrect. Refers to 'AMD Infinity Fabric' (AMD Architecture): Speeds up multi-GPU collectives and CPU-GPU unified access."
      },
      {
        "id": "opt-03",
        "text": "Prints active call stack frames at the point of a crash or breakpoint",
        "explanation": "Incorrect. Refers to 'GDB bt (backtrace)' (Debugging): Pinpoints the exact source line causing a segfault."
      },
      {
        "id": "opt-04",
        "text": "Ratio of FLOPs performed to bytes transferred from off-chip memory (FLOP/byte)",
        "explanation": "Correctly clarifies the rule: Do not confuse total FLOPS with FLOP/byte"
      },
      {
        "id": "opt-05",
        "text": "Single pointer accessible by CPU and GPU via cudaMallocManaged with driver migration",
        "explanation": "Incorrect. Refers to 'Unified Memory' (CUDA): Simplifies initial code porting and prototyping."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Clarification on Arithmetic Intensity (AI): Ratio of FLOPs performed to bytes transferred from off-chip memory (FLOP/byte) Avoid the trap: Do not confuse total FLOPS with FLOP/byte.",
    "example": "Determines whether a kernel is compute-bound or memory-bound",
    "examTrap": "Do not confuse total FLOPS with FLOP/byte",
    "keyTakeaway": "Arithmetic Intensity (AI): Ratio of FLOPs performed to bytes transferred from off-chip memory (FLOP/byte)",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q194",
    "subjectId": "hpc",
    "moduleId": "hpc-m1",
    "topicIds": [
      "hpc-m1"
    ],
    "subtopicIds": [
      "hpc-m1-scaling"
    ],
    "topic": "Performance Modeling",
    "subtopic": "Scaling",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Performance Modeling misconception: 'Do not confuse weak scaling with strong scaling'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Models speedup when problem size scales with processor count while work per processor stays fixed",
        "explanation": "Correctly clarifies the rule: Do not confuse weak scaling with strong scaling"
      },
      {
        "id": "opt-02",
        "text": "Object passed to queue.submit lambda to register accessors and launch parallel_for",
        "explanation": "Incorrect. Refers to 'command_group handler' (SYCL): Declares exact data read/write requirements to the scheduler."
      },
      {
        "id": "opt-03",
        "text": "OS allocates physical memory pages on the NUMA node of the thread first writing them",
        "explanation": "Incorrect. Refers to 'NUMA First-Touch Policy' (Optimization): Initialize arrays in parallel with compute thread binding."
      },
      {
        "id": "opt-04",
        "text": "Launches OpenACC kernels or transfers asynchronously on queue q and syncs with wait",
        "explanation": "Incorrect. Refers to 'async(q) & wait(q)' (OpenACC): Overlaps CPU work, PCIe transfers, and GPU compute."
      },
      {
        "id": "opt-05",
        "text": "Host RAM allocated via cudaMallocHost that cannot be paged out to disk",
        "explanation": "Incorrect. Refers to 'Pinned Host Memory' (CUDA): Enables faster PCIe DMA and true async stream overlap."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Clarification on Gustafson's Law (Weak Scaling): Models speedup when problem size scales with processor count while work per processor stays fixed Avoid the trap: Do not confuse weak scaling with strong scaling.",
    "example": "Runs higher-resolution simulations in constant wall-clock time",
    "examTrap": "Do not confuse weak scaling with strong scaling",
    "keyTakeaway": "Gustafson's Law (Weak Scaling): Models speedup when problem size scales with processor count while work per processor stays fixed",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q195",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-execution-hierarch"
    ],
    "topic": "OpenACC",
    "subtopic": "Execution Hierarchy",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common OpenACC misconception: 'Gangs cannot synchronize mid-kernel like threads in one block'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Coarsest level of parallelism in OpenACC, roughly equivalent to a CUDA thread block",
        "explanation": "Correctly clarifies the rule: Gangs cannot synchronize mid-kernel like threads in one block"
      },
      {
        "id": "opt-02",
        "text": "Flattens k tightly nested loops into a single larger iteration space",
        "explanation": "Incorrect. Refers to 'collapse(k)' (OpenACC): Exposes more parallelism for 2D/3D stencil and matrix loops."
      },
      {
        "id": "opt-03",
        "text": "Per-work-item private storage typically mapped to fast hardware registers",
        "explanation": "Incorrect. Refers to 'OpenCL __private Memory' (OpenCL): Holds loop counters and local scalar accumulators."
      },
      {
        "id": "opt-04",
        "text": "CLI displaying CPU sockets, cores, hyperthreads, NUMA domains, and caches",
        "explanation": "Incorrect. Refers to 'likwid-topology' (Benchmarking): Guides thread pinning and NUMA-aware allocation."
      },
      {
        "id": "opt-05",
        "text": "Running untimed iterations before timing to warm caches and stabilize clocks",
        "explanation": "Incorrect. Refers to 'Benchmark Warm-up' (Benchmarking): Ensures reproducible HPC performance measurements."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Clarification on OpenACC Gang: Coarsest level of parallelism in OpenACC, roughly equivalent to a CUDA thread block Avoid the trap: Gangs cannot synchronize mid-kernel like threads in one block.",
    "example": "Distributed across GPU SMs/CUs without cross-gang synchronization",
    "examTrap": "Gangs cannot synchronize mid-kernel like threads in one block",
    "keyTakeaway": "OpenACC Gang: Coarsest level of parallelism in OpenACC, roughly equivalent to a CUDA thread block",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 4-5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q196",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-execution-hierarch"
    ],
    "topic": "OpenACC",
    "subtopic": "Execution Hierarchy",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common OpenACC misconception: 'Do not confuse Worker with Gang or Vector'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Asserts that an array is already allocated and valid on the accelerator device",
        "explanation": "Incorrect. Refers to 'present(arr[0:n])' (OpenACC): Prevents duplicate copies inside nested helper functions."
      },
      {
        "id": "opt-02",
        "text": "Vendor-tuned math library implementing BLAS, LAPACK, FFT, and sparse solvers",
        "explanation": "Incorrect. Refers to 'Intel oneMKL' (Math Libraries): Drops in as a high-speed backend for C/C++/Python apps."
      },
      {
        "id": "opt-03",
        "text": "Middle level of parallelism inside a gang, corresponding roughly to a warp",
        "explanation": "Correctly clarifies the rule: Do not confuse Worker with Gang or Vector"
      },
      {
        "id": "opt-04",
        "text": "Packs multiple loop iterations into wide vector registers (AVX/AVX-512)",
        "explanation": "Incorrect. Refers to 'SIMD Auto-Vectorization' (Optimization): Multiplies per-core FLOP throughput on unit-stride loops."
      },
      {
        "id": "opt-05",
        "text": "Prints active call stack frames at the point of a crash or breakpoint",
        "explanation": "Incorrect. Refers to 'GDB bt (backtrace)' (Debugging): Pinpoints the exact source line causing a segfault."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Clarification on OpenACC Worker: Middle level of parallelism inside a gang, corresponding roughly to a warp Avoid the trap: Do not confuse Worker with Gang or Vector.",
    "example": "Schedules independent work inside a gang to maximize occupancy",
    "examTrap": "Do not confuse Worker with Gang or Vector",
    "keyTakeaway": "OpenACC Worker: Middle level of parallelism inside a gang, corresponding roughly to a warp",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 4-5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q197",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-execution-hierarch"
    ],
    "topic": "OpenACC",
    "subtopic": "Execution Hierarchy",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common OpenACC misconception: 'Vector length maps closely to hardware warp/wavefront lanes'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Middle level of parallelism inside a gang, corresponding roughly to a warp",
        "explanation": "Incorrect. Refers to 'OpenACC Worker' (OpenACC): Schedules independent work inside a gang to maximize occupancy."
      },
      {
        "id": "opt-02",
        "text": "Multiple threads in a warp access distinct addresses mapping to the same bank simultaneously",
        "explanation": "Incorrect. Refers to 'Shared Memory Bank Conflicts' (CUDA): Resolved by padding 2D shared arrays like tile[32][33]."
      },
      {
        "id": "opt-03",
        "text": "Asserts that an array is already allocated and valid on the accelerator device",
        "explanation": "Incorrect. Refers to 'present(arr[0:n])' (OpenACC): Prevents duplicate copies inside nested helper functions."
      },
      {
        "id": "opt-04",
        "text": "Finest SIMD/SIMT level of parallelism executing in lockstep inside a worker",
        "explanation": "Correctly clarifies the rule: Vector length maps closely to hardware warp/wavefront lanes"
      },
      {
        "id": "opt-05",
        "text": "Work-item is a single thread; work-group is a block of work-items sharing local memory",
        "explanation": "Incorrect. Refers to 'Work-Item & Work-Group' (OpenCL): Enables tiled matrix multiplication with local memory reuse."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Clarification on OpenACC Vector: Finest SIMD/SIMT level of parallelism executing in lockstep inside a worker Avoid the trap: Vector length maps closely to hardware warp/wavefront lanes.",
    "example": "Applied to innermost contiguous loops for coalesced memory access",
    "examTrap": "Vector length maps closely to hardware warp/wavefront lanes",
    "keyTakeaway": "OpenACC Vector: Finest SIMD/SIMT level of parallelism executing in lockstep inside a worker",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 4-5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q198",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-data-management"
    ],
    "topic": "OpenACC",
    "subtopic": "Data Management",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common OpenACC misconception: 'Omitting data regions causes repeated PCIe transfers per loop'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Structured data region directive keeping arrays resident on device across multiple compute regions",
        "explanation": "Correctly clarifies the rule: Omitting data regions causes repeated PCIe transfers per loop"
      },
      {
        "id": "opt-02",
        "text": "Lockstep SIMT execution group of 64 threads on AMD GCN/CDNA GPUs (32 or 64 on RDNA)",
        "explanation": "Incorrect. Refers to 'AMD Wavefront' (AMD Architecture): Hardware scheduling equivalent of an NVIDIA 32-thread warp."
      },
      {
        "id": "opt-03",
        "text": "Coarsest level of parallelism in OpenACC, roughly equivalent to a CUDA thread block",
        "explanation": "Incorrect. Refers to 'OpenACC Gang' (OpenACC): Distributed across GPU SMs/CUs without cross-gang synchronization."
      },
      {
        "id": "opt-04",
        "text": "SYCL 2020 accessor allocating fast work-group local scratchpad memory",
        "explanation": "Incorrect. Refers to 'sycl::local_accessor' (SYCL): Reuses input matrix sub-tiles across work-items."
      },
      {
        "id": "opt-05",
        "text": "Processor dedicating most die area to thousands of lightweight ALUs to maximize parallel work per second",
        "explanation": "Incorrect. Refers to 'Throughput-Oriented GPU' (Accelerator Architecture): Best for dense matrix math, simulations, and DL."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Clarification on #pragma acc data: Structured data region directive keeping arrays resident on device across multiple compute regions Avoid the trap: Omitting data regions causes repeated PCIe transfers per loop.",
    "example": "Eliminates redundant host-device copies between consecutive loops",
    "examTrap": "Omitting data regions causes repeated PCIe transfers per loop",
    "keyTakeaway": "#pragma acc data: Structured data region directive keeping arrays resident on device across multiple compute regions",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q199",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-data-clauses"
    ],
    "topic": "OpenACC",
    "subtopic": "Data Clauses",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common OpenACC misconception: 'Do not use copyout when initial host values must be read'?",
    "options": [
      {
        "id": "opt-01",
        "text": "3D-stacked DRAM on a wide interposer bus delivering terabytes per second of GPU memory bandwidth",
        "explanation": "Incorrect. Refers to 'High Bandwidth Memory (HBM)' (GPU Memory): Feeds compute-dense data-center GPUs to overcome the memory wall."
      },
      {
        "id": "opt-02",
        "text": "Pins threaded processes to specific physical CPU cores to prevent migration",
        "explanation": "Incorrect. Refers to 'likwid-pin' (Benchmarking): Eliminates cache thrashing and stabilizes timings."
      },
      {
        "id": "opt-03",
        "text": "Allocates on GPU on entry and copies computed results back to host on exit",
        "explanation": "Correctly clarifies the rule: Do not use copyout when initial host values must be read"
      },
      {
        "id": "opt-04",
        "text": "Shows parent-child call relationships and inclusive execution time per function",
        "explanation": "Incorrect. Refers to 'gprof Call Graph' (Profiling): Identifies which caller triggers an expensive leaf routine."
      },
      {
        "id": "opt-05",
        "text": "Core parallel compute block in an NVIDIA GPU with CUDA cores, Tensor cores, registers, and shared memory",
        "explanation": "Incorrect. Refers to 'Streaming Multiprocessor (SM)' (NVIDIA Architecture): Executes one or more resident thread blocks concurrently."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Clarification on copyout(arr[0:n]): Allocates on GPU on entry and copies computed results back to host on exit Avoid the trap: Do not use copyout when initial host values must be read.",
    "example": "Used for write-only output arrays to avoid H2D transfer",
    "examTrap": "Do not use copyout when initial host values must be read",
    "keyTakeaway": "copyout(arr[0:n]): Allocates on GPU on entry and copies computed results back to host on exit",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q200",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-data-clauses"
    ],
    "topic": "OpenACC",
    "subtopic": "Data Clauses",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common OpenACC misconception: 'Reading uninitialized create() memory yields garbage results'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Transfers data synchronously between host RAM and device VRAM with direction flags",
        "explanation": "Incorrect. Refers to 'cudaMemcpy' (CUDA): Uses cudaMemcpyHostToDevice and cudaMemcpyDeviceToHost."
      },
      {
        "id": "opt-02",
        "text": "Allocates uninitialized device workspace memory with no H2D or D2H transfers",
        "explanation": "Correctly clarifies the rule: Reading uninitialized create() memory yields garbage results"
      },
      {
        "id": "opt-03",
        "text": "Asserts that an array is already allocated and valid on the accelerator device",
        "explanation": "Incorrect. Refers to 'present(arr[0:n])' (OpenACC): Prevents duplicate copies inside nested helper functions."
      },
      {
        "id": "opt-04",
        "text": "Lockstep SIMT execution group of 64 threads on AMD GCN/CDNA GPUs (32 or 64 on RDNA)",
        "explanation": "Incorrect. Refers to 'AMD Wavefront' (AMD Architecture): Hardware scheduling equivalent of an NVIDIA 32-thread warp."
      },
      {
        "id": "opt-05",
        "text": "Finest SIMD/SIMT level of parallelism executing in lockstep inside a worker",
        "explanation": "Incorrect. Refers to 'OpenACC Vector' (OpenACC): Applied to innermost contiguous loops for coalesced memory access."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Clarification on create(arr[0:n]): Allocates uninitialized device workspace memory with no H2D or D2H transfers Avoid the trap: Reading uninitialized create() memory yields garbage results.",
    "example": "Ideal for temporary scratch buffers between GPU kernels",
    "examTrap": "Reading uninitialized create() memory yields garbage results",
    "keyTakeaway": "create(arr[0:n]): Allocates uninitialized device workspace memory with no H2D or D2H transfers",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q201",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-data-clauses"
    ],
    "topic": "OpenACC",
    "subtopic": "Data Clauses",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common OpenACC misconception: 'Program aborts at runtime if present() data was never mapped'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Asserts that an array is already allocated and valid on the accelerator device",
        "explanation": "Correctly clarifies the rule: Program aborts at runtime if present() data was never mapped"
      },
      {
        "id": "opt-02",
        "text": "Fast on-chip scratchpad shared among work-items within the same work-group",
        "explanation": "Incorrect. Refers to 'OpenCL __local Memory' (OpenCL): Stores reused tiles during matrix multiply to cut DRAM traffic."
      },
      {
        "id": "opt-03",
        "text": "Single Instruction Multiple Threads where one instruction executes across all threads in a warp or wavefront",
        "explanation": "Incorrect. Refers to 'SIMT Execution Model' (Accelerator Architecture): Maps scalar-style thread code onto wide SIMD GPU hardware."
      },
      {
        "id": "opt-04",
        "text": "Environment object managing devices, command queues, memory buffers, and compiled kernels",
        "explanation": "Incorrect. Refers to 'OpenCL Context' (OpenCL): Groups resources on a selected CPU/GPU/FPGA platform."
      },
      {
        "id": "opt-05",
        "text": "Object passed to queue.submit lambda to register accessors and launch parallel_for",
        "explanation": "Incorrect. Refers to 'command_group handler' (SYCL): Declares exact data read/write requirements to the scheduler."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Clarification on present(arr[0:n]): Asserts that an array is already allocated and valid on the accelerator device Avoid the trap: Program aborts at runtime if present() data was never mapped.",
    "example": "Prevents duplicate copies inside nested helper functions",
    "examTrap": "Program aborts at runtime if present() data was never mapped",
    "keyTakeaway": "present(arr[0:n]): Asserts that an array is already allocated and valid on the accelerator device",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q202",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-data-sync"
    ],
    "topic": "OpenACC",
    "subtopic": "Data Sync",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common OpenACC misconception: 'Do not exit and re-enter a data region just to refresh one array'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Explicitly synchronizes modified array data between host and device inside a data region",
        "explanation": "Correctly clarifies the rule: Do not exit and re-enter a data region just to refresh one array"
      },
      {
        "id": "opt-02",
        "text": "3D-stacked DRAM on a wide interposer bus delivering terabytes per second of GPU memory bandwidth",
        "explanation": "Incorrect. Refers to 'High Bandwidth Memory (HBM)' (GPU Memory): Feeds compute-dense data-center GPUs to overcome the memory wall."
      },
      {
        "id": "opt-03",
        "text": "Lockstep SIMT execution group of 64 threads on AMD GCN/CDNA GPUs (32 or 64 on RDNA)",
        "explanation": "Incorrect. Refers to 'AMD Wavefront' (AMD Architecture): Hardware scheduling equivalent of an NVIDIA 32-thread warp."
      },
      {
        "id": "opt-04",
        "text": "SYCL 2020 accessor allocating fast work-group local scratchpad memory",
        "explanation": "Incorrect. Refers to 'sycl::local_accessor' (SYCL): Reuses input matrix sub-tiles across work-items."
      },
      {
        "id": "opt-05",
        "text": "Ordered sequence of GPU operations that may overlap with other streams",
        "explanation": "Incorrect. Refers to 'CUDA Streams' (CUDA): Pipelines H2D copy, compute, and D2H copy for data chunks."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Clarification on #pragma acc update: Explicitly synchronizes modified array data between host and device inside a data region Avoid the trap: Do not exit and re-enter a data region just to refresh one array.",
    "example": "Use update device(a) or update self(a) to refresh selectively",
    "examTrap": "Do not exit and re-enter a data region just to refresh one array",
    "keyTakeaway": "#pragma acc update: Explicitly synchronizes modified array data between host and device inside a data region",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q203",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-loop-clauses"
    ],
    "topic": "OpenACC",
    "subtopic": "Loop Clauses",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common OpenACC misconception: 'Only valid on tightly nested loops with no intervening code'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Pins threaded processes to specific physical CPU cores to prevent migration",
        "explanation": "Incorrect. Refers to 'likwid-pin' (Benchmarking): Eliminates cache thrashing and stabilizes timings."
      },
      {
        "id": "opt-02",
        "text": "Coarsest level of parallelism in OpenACC, roughly equivalent to a CUDA thread block",
        "explanation": "Incorrect. Refers to 'OpenACC Gang' (OpenACC): Distributed across GPU SMs/CUs without cross-gang synchronization."
      },
      {
        "id": "opt-03",
        "text": "CLI displaying CPU sockets, cores, hyperthreads, NUMA domains, and caches",
        "explanation": "Incorrect. Refers to 'likwid-topology' (Benchmarking): Guides thread pinning and NUMA-aware allocation."
      },
      {
        "id": "opt-04",
        "text": "Middle level of parallelism inside a gang, corresponding roughly to a warp",
        "explanation": "Incorrect. Refers to 'OpenACC Worker' (OpenACC): Schedules independent work inside a gang to maximize occupancy."
      },
      {
        "id": "opt-05",
        "text": "Flattens k tightly nested loops into a single larger iteration space",
        "explanation": "Correctly clarifies the rule: Only valid on tightly nested loops with no intervening code"
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Clarification on collapse(k): Flattens k tightly nested loops into a single larger iteration space Avoid the trap: Only valid on tightly nested loops with no intervening code.",
    "example": "Exposes more parallelism for 2D/3D stencil and matrix loops",
    "examTrap": "Only valid on tightly nested loops with no intervening code",
    "keyTakeaway": "collapse(k): Flattens k tightly nested loops into a single larger iteration space",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q204",
    "subjectId": "hpc",
    "moduleId": "hpc-m2",
    "topicIds": [
      "hpc-m2"
    ],
    "subtopicIds": [
      "hpc-m2-async-execution"
    ],
    "topic": "OpenACC",
    "subtopic": "Async Execution",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common OpenACC misconception: 'Forgetting wait() before host read creates a race condition'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Object passed to queue.submit lambda to register accessors and launch parallel_for",
        "explanation": "Incorrect. Refers to 'command_group handler' (SYCL): Declares exact data read/write requirements to the scheduler."
      },
      {
        "id": "opt-02",
        "text": "Middle level of parallelism inside a gang, corresponding roughly to a warp",
        "explanation": "Incorrect. Refers to 'OpenACC Worker' (OpenACC): Schedules independent work inside a gang to maximize occupancy."
      },
      {
        "id": "opt-03",
        "text": "CLI displaying CPU sockets, cores, hyperthreads, NUMA domains, and caches",
        "explanation": "Incorrect. Refers to 'likwid-topology' (Benchmarking): Guides thread pinning and NUMA-aware allocation."
      },
      {
        "id": "opt-04",
        "text": "Launches OpenACC kernels or transfers asynchronously on queue q and syncs with wait",
        "explanation": "Correctly clarifies the rule: Forgetting wait() before host read creates a race condition"
      },
      {
        "id": "opt-05",
        "text": "Exchanges register values directly between threads inside the same warp",
        "explanation": "Incorrect. Refers to '__shfl_down_sync' (CUDA): Enables ultra-fast warp-level tree reductions."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Clarification on async(q) & wait(q): Launches OpenACC kernels or transfers asynchronously on queue q and syncs with wait Avoid the trap: Forgetting wait() before host read creates a race condition.",
    "example": "Overlaps CPU work, PCIe transfers, and GPU compute",
    "examTrap": "Forgetting wait() before host read creates a race condition",
    "keyTakeaway": "async(q) & wait(q): Launches OpenACC kernels or transfers asynchronously on queue q and syncs with wait",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q205",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-hierarchy"
    ],
    "topic": "OpenCL",
    "subtopic": "Hierarchy",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common OpenCL misconception: 'Do not confuse global work size with local workgroup size'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Vendor-tuned math library implementing BLAS, LAPACK, FFT, and sparse solvers",
        "explanation": "Incorrect. Refers to 'Intel oneMKL' (Math Libraries): Drops in as a high-speed backend for C/C++/Python apps."
      },
      {
        "id": "opt-02",
        "text": "Explicitly synchronizes modified array data between host and device inside a data region",
        "explanation": "Incorrect. Refers to '#pragma acc update' (OpenACC): Use update device(a) or update self(a) to refresh selectively."
      },
      {
        "id": "opt-03",
        "text": "CUDA runtime functions allocating and releasing device global memory (VRAM)",
        "explanation": "Incorrect. Refers to 'cudaMalloc & cudaFree' (CUDA): Allocates GPU input/output arrays from host C/C++ code."
      },
      {
        "id": "opt-04",
        "text": "Checks synchronous kernel launch errors and asynchronous execution failures",
        "explanation": "Incorrect. Refers to 'cudaGetLastError' (CUDA): Wrap CUDA calls with an error-checking macro."
      },
      {
        "id": "opt-05",
        "text": "N-dimensional index space defining the total grid of work-items executed by an OpenCL kernel",
        "explanation": "Correctly clarifies the rule: Do not confuse global work size with local workgroup size"
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Clarification on OpenCL NDRange: N-dimensional index space defining the total grid of work-items executed by an OpenCL kernel Avoid the trap: Do not confuse global work size with local workgroup size.",
    "example": "Maps 1D, 2D, or 3D scientific grids onto parallel device threads",
    "examTrap": "Do not confuse global work size with local workgroup size",
    "keyTakeaway": "OpenCL NDRange: N-dimensional index space defining the total grid of work-items executed by an OpenCL kernel",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q206",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-hierarchy"
    ],
    "topic": "OpenCL",
    "subtopic": "Hierarchy",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common OpenCL misconception: 'barrier() only synchronizes within the same work-group'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Processor optimizing single-thread speed using large caches, branch predictors, and out-of-order execution",
        "explanation": "Incorrect. Refers to 'Latency-Oriented CPU' (Accelerator Architecture): Best for OS scheduling, serial logic, and branch-heavy control code."
      },
      {
        "id": "opt-02",
        "text": "Object passed to queue.submit lambda to register accessors and launch parallel_for",
        "explanation": "Incorrect. Refers to 'command_group handler' (SYCL): Declares exact data read/write requirements to the scheduler."
      },
      {
        "id": "opt-03",
        "text": "Fast on-chip scratchpad shared among work-items within the same work-group",
        "explanation": "Incorrect. Refers to 'OpenCL __local Memory' (OpenCL): Stores reused tiles during matrix multiply to cut DRAM traffic."
      },
      {
        "id": "opt-04",
        "text": "Work-item is a single thread; work-group is a block of work-items sharing local memory",
        "explanation": "Correctly clarifies the rule: barrier() only synchronizes within the same work-group"
      },
      {
        "id": "opt-05",
        "text": "Running untimed iterations before timing to warm caches and stabilize clocks",
        "explanation": "Incorrect. Refers to 'Benchmark Warm-up' (Benchmarking): Ensures reproducible HPC performance measurements."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Clarification on Work-Item & Work-Group: Work-item is a single thread; work-group is a block of work-items sharing local memory Avoid the trap: barrier() only synchronizes within the same work-group.",
    "example": "Enables tiled matrix multiplication with local memory reuse",
    "examTrap": "barrier() only synchronizes within the same work-group",
    "keyTakeaway": "Work-Item & Work-Group: Work-item is a single thread; work-group is a block of work-items sharing local memory",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q207",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-memory-model"
    ],
    "topic": "OpenCL",
    "subtopic": "Memory Model",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common OpenCL misconception: 'Not visible to work-items in other work-groups'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Fast on-chip scratchpad shared among work-items within the same work-group",
        "explanation": "Correctly clarifies the rule: Not visible to work-items in other work-groups"
      },
      {
        "id": "opt-02",
        "text": "N-dimensional index space defining the total grid of work-items executed by an OpenCL kernel",
        "explanation": "Incorrect. Refers to 'OpenCL NDRange' (OpenCL): Maps 1D, 2D, or 3D scientific grids onto parallel device threads."
      },
      {
        "id": "opt-03",
        "text": "Environment object managing devices, command queues, memory buffers, and compiled kernels",
        "explanation": "Incorrect. Refers to 'OpenCL Context' (OpenCL): Groups resources on a selected CPU/GPU/FPGA platform."
      },
      {
        "id": "opt-04",
        "text": "Read-only memory backed by a per-SM constant cache optimized for uniform warp broadcasts",
        "explanation": "Incorrect. Refers to '__constant__ Memory' (CUDA): Stores filter weights, lookup constants, and parameters."
      },
      {
        "id": "opt-05",
        "text": "2D execution range specifying global range and local work-group size for tiled kernels",
        "explanation": "Incorrect. Refers to 'sycl::nd_range<2>' (SYCL): Enables local_accessor shared-memory tiling in matrix multiply."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Clarification on OpenCL __local Memory: Fast on-chip scratchpad shared among work-items within the same work-group Avoid the trap: Not visible to work-items in other work-groups.",
    "example": "Stores reused tiles during matrix multiply to cut DRAM traffic",
    "examTrap": "Not visible to work-items in other work-groups",
    "keyTakeaway": "OpenCL __local Memory: Fast on-chip scratchpad shared among work-items within the same work-group",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q208",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-memory-model"
    ],
    "topic": "OpenCL",
    "subtopic": "Memory Model",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common OpenCL misconception: 'Excessive private arrays spill to slow global memory'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Read-only memory backed by a per-SM constant cache optimized for uniform warp broadcasts",
        "explanation": "Incorrect. Refers to '__constant__ Memory' (CUDA): Stores filter weights, lookup constants, and parameters."
      },
      {
        "id": "opt-02",
        "text": "Per-work-item private storage typically mapped to fast hardware registers",
        "explanation": "Correctly clarifies the rule: Excessive private arrays spill to slow global memory"
      },
      {
        "id": "opt-03",
        "text": "Work-item is a single thread; work-group is a block of work-items sharing local memory",
        "explanation": "Incorrect. Refers to 'Work-Item & Work-Group' (OpenCL): Enables tiled matrix multiplication with local memory reuse."
      },
      {
        "id": "opt-04",
        "text": "Exchanges register values directly between threads inside the same warp",
        "explanation": "Incorrect. Refers to '__shfl_down_sync' (CUDA): Enables ultra-fast warp-level tree reductions."
      },
      {
        "id": "opt-05",
        "text": "Flattens k tightly nested loops into a single larger iteration space",
        "explanation": "Incorrect. Refers to 'collapse(k)' (OpenACC): Exposes more parallelism for 2D/3D stencil and matrix loops."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Clarification on OpenCL __private Memory: Per-work-item private storage typically mapped to fast hardware registers Avoid the trap: Excessive private arrays spill to slow global memory.",
    "example": "Holds loop counters and local scalar accumulators",
    "examTrap": "Excessive private arrays spill to slow global memory",
    "keyTakeaway": "OpenCL __private Memory: Per-work-item private storage typically mapped to fast hardware registers",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q209",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-runtime"
    ],
    "topic": "OpenCL",
    "subtopic": "Runtime",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common OpenCL misconception: 'Buffers cannot be shared across unrelated contexts directly'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Fast on-chip scratchpad shared among work-items within the same work-group",
        "explanation": "Incorrect. Refers to 'OpenCL __local Memory' (OpenCL): Stores reused tiles during matrix multiply to cut DRAM traffic."
      },
      {
        "id": "opt-02",
        "text": "CLI displaying CPU sockets, cores, hyperthreads, NUMA domains, and caches",
        "explanation": "Incorrect. Refers to 'likwid-topology' (Benchmarking): Guides thread pinning and NUMA-aware allocation."
      },
      {
        "id": "opt-03",
        "text": "AMD high-bandwidth coherent interconnect linking CPUs, GPUs, and chiplets within HPC nodes",
        "explanation": "Incorrect. Refers to 'AMD Infinity Fabric' (AMD Architecture): Speeds up multi-GPU collectives and CPU-GPU unified access."
      },
      {
        "id": "opt-04",
        "text": "Prints active call stack frames at the point of a crash or breakpoint",
        "explanation": "Incorrect. Refers to 'GDB bt (backtrace)' (Debugging): Pinpoints the exact source line causing a segfault."
      },
      {
        "id": "opt-05",
        "text": "Environment object managing devices, command queues, memory buffers, and compiled kernels",
        "explanation": "Correctly clarifies the rule: Buffers cannot be shared across unrelated contexts directly"
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Clarification on OpenCL Context: Environment object managing devices, command queues, memory buffers, and compiled kernels Avoid the trap: Buffers cannot be shared across unrelated contexts directly.",
    "example": "Groups resources on a selected CPU/GPU/FPGA platform",
    "examTrap": "Buffers cannot be shared across unrelated contexts directly",
    "keyTakeaway": "OpenCL Context: Environment object managing devices, command queues, memory buffers, and compiled kernels",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q210",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-device-selection"
    ],
    "topic": "SYCL",
    "subtopic": "Device Selection",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common SYCL misconception: 'Throws if no GPU runtime backend is available'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Allocates on GPU on entry and copies computed results back to host on exit",
        "explanation": "Incorrect. Refers to 'copyout(arr[0:n])' (OpenACC): Used for write-only output arrays to avoid H2D transfer."
      },
      {
        "id": "opt-02",
        "text": "Asserts that an array is already allocated and valid on the accelerator device",
        "explanation": "Incorrect. Refers to 'present(arr[0:n])' (OpenACC): Prevents duplicate copies inside nested helper functions."
      },
      {
        "id": "opt-03",
        "text": "Models speedup when problem size scales with processor count while work per processor stays fixed",
        "explanation": "Incorrect. Refers to 'Gustafson's Law (Weak Scaling)' (Performance Modeling): Runs higher-resolution simulations in constant wall-clock time."
      },
      {
        "id": "opt-04",
        "text": "Device selector instructing a SYCL queue to target an available GPU accelerator",
        "explanation": "Correctly clarifies the rule: Throws if no GPU runtime backend is available"
      },
      {
        "id": "opt-05",
        "text": "Transfers data synchronously between host RAM and device VRAM with direction flags",
        "explanation": "Incorrect. Refers to 'cudaMemcpy' (CUDA): Uses cudaMemcpyHostToDevice and cudaMemcpyDeviceToHost."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Clarification on sycl::gpu_selector_v: Device selector instructing a SYCL queue to target an available GPU accelerator Avoid the trap: Throws if no GPU runtime backend is available.",
    "example": "Selects heterogeneous hardware portably at runtime",
    "examTrap": "Throws if no GPU runtime backend is available",
    "keyTakeaway": "sycl::gpu_selector_v: Device selector instructing a SYCL queue to target an available GPU accelerator",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q211",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-memory-model"
    ],
    "topic": "SYCL",
    "subtopic": "Memory Model",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common SYCL misconception: 'USM requires explicit event dependencies unlike buffer DAGs'?",
    "options": [
      {
        "id": "opt-01",
        "text": "CLI displaying CPU sockets, cores, hyperthreads, NUMA domains, and caches",
        "explanation": "Incorrect. Refers to 'likwid-topology' (Benchmarking): Guides thread pinning and NUMA-aware allocation."
      },
      {
        "id": "opt-02",
        "text": "Pointer-based memory model allowing host/device sharing via malloc_device/host/shared",
        "explanation": "Correctly clarifies the rule: USM requires explicit event dependencies unlike buffer DAGs"
      },
      {
        "id": "opt-03",
        "text": "Environment object managing devices, command queues, memory buffers, and compiled kernels",
        "explanation": "Incorrect. Refers to 'OpenCL Context' (OpenCL): Groups resources on a selected CPU/GPU/FPGA platform."
      },
      {
        "id": "opt-04",
        "text": "Packs multiple loop iterations into wide vector registers (AVX/AVX-512)",
        "explanation": "Incorrect. Refers to 'SIMD Auto-Vectorization' (Optimization): Multiplies per-core FLOP throughput on unit-stride loops."
      },
      {
        "id": "opt-05",
        "text": "CUDA runtime functions allocating and releasing device global memory (VRAM)",
        "explanation": "Incorrect. Refers to 'cudaMalloc & cudaFree' (CUDA): Allocates GPU input/output arrays from host C/C++ code."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Clarification on SYCL USM: Pointer-based memory model allowing host/device sharing via malloc_device/host/shared Avoid the trap: USM requires explicit event dependencies unlike buffer DAGs.",
    "example": "Simplifies porting pointer-heavy C++/CUDA code to SYCL",
    "examTrap": "USM requires explicit event dependencies unlike buffer DAGs",
    "keyTakeaway": "SYCL USM: Pointer-based memory model allowing host/device sharing via malloc_device/host/shared",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q212",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-parallelism"
    ],
    "topic": "SYCL",
    "subtopic": "Parallelism",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common SYCL misconception: 'Global range must be divisible by local range'?",
    "options": [
      {
        "id": "opt-01",
        "text": "3D-stacked DRAM on a wide interposer bus delivering terabytes per second of GPU memory bandwidth",
        "explanation": "Incorrect. Refers to 'High Bandwidth Memory (HBM)' (GPU Memory): Feeds compute-dense data-center GPUs to overcome the memory wall."
      },
      {
        "id": "opt-02",
        "text": "Core parallel compute block in an NVIDIA GPU with CUDA cores, Tensor cores, registers, and shared memory",
        "explanation": "Incorrect. Refers to 'Streaming Multiprocessor (SM)' (NVIDIA Architecture): Executes one or more resident thread blocks concurrently."
      },
      {
        "id": "opt-03",
        "text": "Packs multiple loop iterations into wide vector registers (AVX/AVX-512)",
        "explanation": "Incorrect. Refers to 'SIMD Auto-Vectorization' (Optimization): Multiplies per-core FLOP throughput on unit-stride loops."
      },
      {
        "id": "opt-04",
        "text": "2D execution range specifying global range and local work-group size for tiled kernels",
        "explanation": "Correctly clarifies the rule: Global range must be divisible by local range"
      },
      {
        "id": "opt-05",
        "text": "Environment object managing devices, command queues, memory buffers, and compiled kernels",
        "explanation": "Incorrect. Refers to 'OpenCL Context' (OpenCL): Groups resources on a selected CPU/GPU/FPGA platform."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Clarification on sycl::nd_range<2>: 2D execution range specifying global range and local work-group size for tiled kernels Avoid the trap: Global range must be divisible by local range.",
    "example": "Enables local_accessor shared-memory tiling in matrix multiply",
    "examTrap": "Global range must be divisible by local range",
    "keyTakeaway": "sycl::nd_range<2>: 2D execution range specifying global range and local work-group size for tiled kernels",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q213",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-synchronization"
    ],
    "topic": "SYCL",
    "subtopic": "Synchronization",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common SYCL misconception: 'Call item.barrier() after loading a tile before reading'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Indivisible read-modify-write addition on shared or global memory",
        "explanation": "Incorrect. Refers to 'atomicAdd' (CUDA): Prevents lost updates in histograms and parallel sums."
      },
      {
        "id": "opt-02",
        "text": "Enables aggressive loop optimization, auto-vectorization, and host-specific SIMD instructions",
        "explanation": "Incorrect. Refers to 'GCC -O3 & -march=native' (Optimization): First low-effort step for AVX2/AVX-512 performance."
      },
      {
        "id": "opt-03",
        "text": "Pointer-based memory model allowing host/device sharing via malloc_device/host/shared",
        "explanation": "Incorrect. Refers to 'SYCL USM' (SYCL): Simplifies porting pointer-heavy C++/CUDA code to SYCL."
      },
      {
        "id": "opt-04",
        "text": "Read-only memory backed by a per-SM constant cache optimized for uniform warp broadcasts",
        "explanation": "Incorrect. Refers to '__constant__ Memory' (CUDA): Stores filter weights, lookup constants, and parameters."
      },
      {
        "id": "opt-05",
        "text": "SYCL 2020 accessor allocating fast work-group local scratchpad memory",
        "explanation": "Correctly clarifies the rule: Call item.barrier() after loading a tile before reading"
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Clarification on sycl::local_accessor: SYCL 2020 accessor allocating fast work-group local scratchpad memory Avoid the trap: Call item.barrier() after loading a tile before reading.",
    "example": "Reuses input matrix sub-tiles across work-items",
    "examTrap": "Call item.barrier() after loading a tile before reading",
    "keyTakeaway": "sycl::local_accessor: SYCL 2020 accessor allocating fast work-group local scratchpad memory",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q214",
    "subjectId": "hpc",
    "moduleId": "hpc-m3",
    "topicIds": [
      "hpc-m3"
    ],
    "subtopicIds": [
      "hpc-m3-execution"
    ],
    "topic": "SYCL",
    "subtopic": "Execution",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common SYCL misconception: 'Cannot perform arbitrary host I/O inside device kernel lambda'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Object passed to queue.submit lambda to register accessors and launch parallel_for",
        "explanation": "Correctly clarifies the rule: Cannot perform arbitrary host I/O inside device kernel lambda"
      },
      {
        "id": "opt-02",
        "text": "Ratio of FLOPs performed to bytes transferred from off-chip memory (FLOP/byte)",
        "explanation": "Incorrect. Refers to 'Arithmetic Intensity (AI)' (Performance Modeling): Determines whether a kernel is compute-bound or memory-bound."
      },
      {
        "id": "opt-03",
        "text": "Explicitly synchronizes modified array data between host and device inside a data region",
        "explanation": "Incorrect. Refers to '#pragma acc update' (OpenACC): Use update device(a) or update self(a) to refresh selectively."
      },
      {
        "id": "opt-04",
        "text": "Transfers data synchronously between host RAM and device VRAM with direction flags",
        "explanation": "Incorrect. Refers to 'cudaMemcpy' (CUDA): Uses cudaMemcpyHostToDevice and cudaMemcpyDeviceToHost."
      },
      {
        "id": "opt-05",
        "text": "Allocates uninitialized device workspace memory with no H2D or D2H transfers",
        "explanation": "Incorrect. Refers to 'create(arr[0:n])' (OpenACC): Ideal for temporary scratch buffers between GPU kernels."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Clarification on command_group handler: Object passed to queue.submit lambda to register accessors and launch parallel_for Avoid the trap: Cannot perform arbitrary host I/O inside device kernel lambda.",
    "example": "Declares exact data read/write requirements to the scheduler",
    "examTrap": "Cannot perform arbitrary host I/O inside device kernel lambda",
    "keyTakeaway": "command_group handler: Object passed to queue.submit lambda to register accessors and launch parallel_for",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 6-9"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q215",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-host-api"
    ],
    "topic": "CUDA",
    "subtopic": "Host API",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common CUDA misconception: 'Passing a host pointer to a non-UM GPU kernel crashes'?",
    "options": [
      {
        "id": "opt-01",
        "text": "CUDA runtime functions allocating and releasing device global memory (VRAM)",
        "explanation": "Correctly clarifies the rule: Passing a host pointer to a non-UM GPU kernel crashes"
      },
      {
        "id": "opt-02",
        "text": "Indivisible read-modify-write addition on shared or global memory",
        "explanation": "Incorrect. Refers to 'atomicAdd' (CUDA): Prevents lost updates in histograms and parallel sums."
      },
      {
        "id": "opt-03",
        "text": "Single Instruction Multiple Threads where one instruction executes across all threads in a warp or wavefront",
        "explanation": "Incorrect. Refers to 'SIMT Execution Model' (Accelerator Architecture): Maps scalar-style thread code onto wide SIMD GPU hardware."
      },
      {
        "id": "opt-04",
        "text": "Asserts that an array is already allocated and valid on the accelerator device",
        "explanation": "Incorrect. Refers to 'present(arr[0:n])' (OpenACC): Prevents duplicate copies inside nested helper functions."
      },
      {
        "id": "opt-05",
        "text": "Checks synchronous kernel launch errors and asynchronous execution failures",
        "explanation": "Incorrect. Refers to 'cudaGetLastError' (CUDA): Wrap CUDA calls with an error-checking macro."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Clarification on cudaMalloc & cudaFree: CUDA runtime functions allocating and releasing device global memory (VRAM) Avoid the trap: Passing a host pointer to a non-UM GPU kernel crashes.",
    "example": "Allocates GPU input/output arrays from host C/C++ code",
    "examTrap": "Passing a host pointer to a non-UM GPU kernel crashes",
    "keyTakeaway": "cudaMalloc & cudaFree: CUDA runtime functions allocating and releasing device global memory (VRAM)",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 11-12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q216",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-host-api"
    ],
    "topic": "CUDA",
    "subtopic": "Host API",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common CUDA misconception: 'Synchronous copy blocks host thread until complete'?",
    "options": [
      {
        "id": "opt-01",
        "text": "OS allocates physical memory pages on the NUMA node of the thread first writing them",
        "explanation": "Incorrect. Refers to 'NUMA First-Touch Policy' (Optimization): Initialize arrays in parallel with compute thread binding."
      },
      {
        "id": "opt-02",
        "text": "3D-stacked DRAM on a wide interposer bus delivering terabytes per second of GPU memory bandwidth",
        "explanation": "Incorrect. Refers to 'High Bandwidth Memory (HBM)' (GPU Memory): Feeds compute-dense data-center GPUs to overcome the memory wall."
      },
      {
        "id": "opt-03",
        "text": "Ordered sequence of GPU operations that may overlap with other streams",
        "explanation": "Incorrect. Refers to 'CUDA Streams' (CUDA): Pipelines H2D copy, compute, and D2H copy for data chunks."
      },
      {
        "id": "opt-04",
        "text": "Read-only memory backed by a per-SM constant cache optimized for uniform warp broadcasts",
        "explanation": "Incorrect. Refers to '__constant__ Memory' (CUDA): Stores filter weights, lookup constants, and parameters."
      },
      {
        "id": "opt-05",
        "text": "Transfers data synchronously between host RAM and device VRAM with direction flags",
        "explanation": "Correctly clarifies the rule: Synchronous copy blocks host thread until complete"
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Clarification on cudaMemcpy: Transfers data synchronously between host RAM and device VRAM with direction flags Avoid the trap: Synchronous copy blocks host thread until complete.",
    "example": "Uses cudaMemcpyHostToDevice and cudaMemcpyDeviceToHost",
    "examTrap": "Synchronous copy blocks host thread until complete",
    "keyTakeaway": "cudaMemcpy: Transfers data synchronously between host RAM and device VRAM with direction flags",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 11-12"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q217",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-memory"
    ],
    "topic": "CUDA",
    "subtopic": "Memory",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common CUDA misconception: 'Over-allocating pinned memory degrades host OS performance'?",
    "options": [
      {
        "id": "opt-01",
        "text": "High-speed direct GPU-to-GPU interconnect offering higher bandwidth and lower latency than PCIe",
        "explanation": "Incorrect. Refers to 'NVIDIA NVLink' (Interconnects): Accelerates multi-GPU AllReduce and peer-to-peer transfers."
      },
      {
        "id": "opt-02",
        "text": "Host RAM allocated via cudaMallocHost that cannot be paged out to disk",
        "explanation": "Correctly clarifies the rule: Over-allocating pinned memory degrades host OS performance"
      },
      {
        "id": "opt-03",
        "text": "Running untimed iterations before timing to warm caches and stabilize clocks",
        "explanation": "Incorrect. Refers to 'Benchmark Warm-up' (Benchmarking): Ensures reproducible HPC performance measurements."
      },
      {
        "id": "opt-04",
        "text": "Allocates on GPU on entry and copies computed results back to host on exit",
        "explanation": "Incorrect. Refers to 'copyout(arr[0:n])' (OpenACC): Used for write-only output arrays to avoid H2D transfer."
      },
      {
        "id": "opt-05",
        "text": "Read-only memory backed by a per-SM constant cache optimized for uniform warp broadcasts",
        "explanation": "Incorrect. Refers to '__constant__ Memory' (CUDA): Stores filter weights, lookup constants, and parameters."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Clarification on Pinned Host Memory: Host RAM allocated via cudaMallocHost that cannot be paged out to disk Avoid the trap: Over-allocating pinned memory degrades host OS performance.",
    "example": "Enables faster PCIe DMA and true async stream overlap",
    "examTrap": "Over-allocating pinned memory degrades host OS performance",
    "keyTakeaway": "Pinned Host Memory: Host RAM allocated via cudaMallocHost that cannot be paged out to disk",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 13-14"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q218",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-memory"
    ],
    "topic": "CUDA",
    "subtopic": "Memory",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common CUDA misconception: 'Alternating CPU/GPU access triggers costly page thrashing'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Shows parent-child call relationships and inclusive execution time per function",
        "explanation": "Incorrect. Refers to 'gprof Call Graph' (Profiling): Identifies which caller triggers an expensive leaf routine."
      },
      {
        "id": "opt-02",
        "text": "Periodically saves simulation state to storage to resume after node failure",
        "explanation": "Incorrect. Refers to 'Application Checkpointing' (Optimization): Essential for multi-day petascale/exascale runs."
      },
      {
        "id": "opt-03",
        "text": "OS allocates physical memory pages on the NUMA node of the thread first writing them",
        "explanation": "Incorrect. Refers to 'NUMA First-Touch Policy' (Optimization): Initialize arrays in parallel with compute thread binding."
      },
      {
        "id": "opt-04",
        "text": "Middle level of parallelism inside a gang, corresponding roughly to a warp",
        "explanation": "Incorrect. Refers to 'OpenACC Worker' (OpenACC): Schedules independent work inside a gang to maximize occupancy."
      },
      {
        "id": "opt-05",
        "text": "Single pointer accessible by CPU and GPU via cudaMallocManaged with driver migration",
        "explanation": "Correctly clarifies the rule: Alternating CPU/GPU access triggers costly page thrashing"
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Clarification on Unified Memory: Single pointer accessible by CPU and GPU via cudaMallocManaged with driver migration Avoid the trap: Alternating CPU/GPU access triggers costly page thrashing.",
    "example": "Simplifies initial code porting and prototyping",
    "examTrap": "Alternating CPU/GPU access triggers costly page thrashing",
    "keyTakeaway": "Unified Memory: Single pointer accessible by CPU and GPU via cudaMallocManaged with driver migration",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 13-14"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q219",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-memory"
    ],
    "topic": "CUDA",
    "subtopic": "Memory",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common CUDA misconception: 'Broadcasting the exact same address is NOT a bank conflict'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Processor dedicating most die area to thousands of lightweight ALUs to maximize parallel work per second",
        "explanation": "Incorrect. Refers to 'Throughput-Oriented GPU' (Accelerator Architecture): Best for dense matrix math, simulations, and DL."
      },
      {
        "id": "opt-02",
        "text": "Environment object managing devices, command queues, memory buffers, and compiled kernels",
        "explanation": "Incorrect. Refers to 'OpenCL Context' (OpenCL): Groups resources on a selected CPU/GPU/FPGA platform."
      },
      {
        "id": "opt-03",
        "text": "Multiple threads in a warp access distinct addresses mapping to the same bank simultaneously",
        "explanation": "Correctly clarifies the rule: Broadcasting the exact same address is NOT a bank conflict"
      },
      {
        "id": "opt-04",
        "text": "Prints active call stack frames at the point of a crash or breakpoint",
        "explanation": "Incorrect. Refers to 'GDB bt (backtrace)' (Debugging): Pinpoints the exact source line causing a segfault."
      },
      {
        "id": "opt-05",
        "text": "Explicitly synchronizes modified array data between host and device inside a data region",
        "explanation": "Incorrect. Refers to '#pragma acc update' (OpenACC): Use update device(a) or update self(a) to refresh selectively."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Clarification on Shared Memory Bank Conflicts: Multiple threads in a warp access distinct addresses mapping to the same bank simultaneously Avoid the trap: Broadcasting the exact same address is NOT a bank conflict.",
    "example": "Resolved by padding 2D shared arrays like tile[32][33]",
    "examTrap": "Broadcasting the exact same address is NOT a bank conflict",
    "keyTakeaway": "Shared Memory Bank Conflicts: Multiple threads in a warp access distinct addresses mapping to the same bank simultaneously",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 13-14"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "HPC-Q220",
    "subjectId": "hpc",
    "moduleId": "hpc-m4",
    "topicIds": [
      "hpc-m4"
    ],
    "subtopicIds": [
      "hpc-m4-execution"
    ],
    "topic": "CUDA",
    "subtopic": "Execution",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common CUDA misconception: 'Default stream 0 can serialize non-blocking streams'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Object passed to queue.submit lambda to register accessors and launch parallel_for",
        "explanation": "Incorrect. Refers to 'command_group handler' (SYCL): Declares exact data read/write requirements to the scheduler."
      },
      {
        "id": "opt-02",
        "text": "Ordered sequence of GPU operations that may overlap with other streams",
        "explanation": "Correctly clarifies the rule: Default stream 0 can serialize non-blocking streams"
      },
      {
        "id": "opt-03",
        "text": "Launches OpenACC kernels or transfers asynchronously on queue q and syncs with wait",
        "explanation": "Incorrect. Refers to 'async(q) & wait(q)' (OpenACC): Overlaps CPU work, PCIe transfers, and GPU compute."
      },
      {
        "id": "opt-04",
        "text": "Packs multiple loop iterations into wide vector registers (AVX/AVX-512)",
        "explanation": "Incorrect. Refers to 'SIMD Auto-Vectorization' (Optimization): Multiplies per-core FLOP throughput on unit-stride loops."
      },
      {
        "id": "opt-05",
        "text": "Pauses execution only when a boolean expression evaluates true (break 42 if i==999)",
        "explanation": "Incorrect. Refers to 'GDB Conditional Breakpoint' (Debugging): Debugs rare loop bugs without stepping thousands of times."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Clarification on CUDA Streams: Ordered sequence of GPU operations that may overlap with other streams Avoid the trap: Default stream 0 can serialize non-blocking streams.",
    "example": "Pipelines H2D copy, compute, and D2H copy for data chunks",
    "examTrap": "Default stream 0 can serialize non-blocking streams",
    "keyTakeaway": "CUDA Streams: Ordered sequence of GPU operations that may overlap with other streams",
    "sourceReferences": [
      "HPC Advance.pdf, Sess. 13-14"
    ],
    "verificationStatus": "reviewed"
  }
];
