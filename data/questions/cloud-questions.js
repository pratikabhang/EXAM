window.CCEE_QUESTIONS = window.CCEE_QUESTIONS || {};
window.CCEE_QUESTIONS.cloud = [
  {
    "id": "CLOUD-Q001",
    "subjectId": "cloud",
    "moduleId": "cloud-m1",
    "topicIds": [
      "cloud-m1"
    ],
    "subtopicIds": [
      "cloud-m1-nist-characteristi"
    ],
    "topic": "Cloud Basics",
    "subtopic": "NIST Characteristics",
    "difficulty": "Easy",
    "questionType": "Fundamental",
    "question": "Which of the following is one of the five essential NIST characteristics of cloud computing?",
    "options": [
      {
        "id": "opt-01",
        "text": "Manual hardware cabling by end users",
        "explanation": "Opposite of cloud abstraction."
      },
      {
        "id": "opt-02",
        "text": "On-demand self-service",
        "explanation": "Correct. Users provision compute/storage automatically without human provider interaction."
      },
      {
        "id": "opt-03",
        "text": "Single-tenant floppy disk backup",
        "explanation": "Obsolete non-cloud storage."
      },
      {
        "id": "opt-04",
        "text": "Fixed yearly CPU clock speed without scaling",
        "explanation": "Opposite of rapid elasticity."
      },
      {
        "id": "opt-05",
        "text": "Mandatory local server room per user",
        "explanation": "Describes on-premises infrastructure, not cloud."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The five NIST essential characteristics are: On-demand self-service, Broad network access, Resource pooling, Rapid elasticity, and Measured service.",
    "example": "Launching a new VM on AWS EC2 or OpenStack Horizon in seconds via a web portal.",
    "examTrap": "Confusing cloud benefits (e.g., lower capex) with the five formal NIST characteristics.",
    "keyTakeaway": "5 NIST traits: Self-service, Broad access, Pooling, Elasticity, Measured service.",
    "sourceReferences": [
      "CC & ODS.pdf, Session 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q002",
    "subjectId": "cloud",
    "moduleId": "cloud-m1",
    "topicIds": [
      "cloud-m1"
    ],
    "subtopicIds": [
      "cloud-m1-public-providers"
    ],
    "topic": "Cloud Vendors",
    "subtopic": "Public Providers",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which trio represents the three largest global public cloud providers covered in the course?",
    "options": [
      {
        "id": "opt-01",
        "text": "AWS, Microsoft Azure, Google Cloud Platform (GCP)",
        "explanation": "Correct major public cloud vendors."
      },
      {
        "id": "opt-02",
        "text": "Oracle VirtualBox, GIMP, VLC",
        "explanation": "Desktop software tools, not public cloud providers."
      },
      {
        "id": "opt-03",
        "text": "Git, GCC, GDB",
        "explanation": "Software development and debugging tools."
      },
      {
        "id": "opt-04",
        "text": "NumPy, Pandas, SciPy",
        "explanation": "Python scientific libraries."
      },
      {
        "id": "opt-05",
        "text": "Nginx, Apache, SQLite",
        "explanation": "Web server and embedded database software."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "AWS, Azure, and GCP lead public cloud computing, offering IaaS, PaaS, and SaaS globally.",
    "example": "Comparing EC2 (AWS), Virtual Machines (Azure), and Compute Engine (GCP).",
    "examTrap": "Confusing desktop virtualization tools (VirtualBox) with cloud vendors.",
    "keyTakeaway": "Major public clouds: AWS, Azure, GCP.",
    "sourceReferences": [
      "CC & ODS.pdf, Session 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q003",
    "subjectId": "cloud",
    "moduleId": "cloud-m2",
    "topicIds": [
      "cloud-m2"
    ],
    "subtopicIds": [
      "cloud-m2-hypervisor-types"
    ],
    "topic": "Virtualization",
    "subtopic": "Hypervisor Types",
    "difficulty": "Easy",
    "questionType": "Comparison",
    "question": "What distinguishes a **Type 1 (bare-metal)** hypervisor from a **Type 2 (hosted)** hypervisor?",
    "options": [
      {
        "id": "opt-01",
        "text": "Type 1 runs directly on physical hardware; Type 2 runs on top of a host operating system",
        "explanation": "Correct architectural difference."
      },
      {
        "id": "opt-02",
        "text": "Type 1 only supports Windows guests; Type 2 only supports Linux guests",
        "explanation": "False; both support multiple guest OSes."
      },
      {
        "id": "opt-03",
        "text": "Type 2 is always faster than Type 1 in enterprise data centers",
        "explanation": "False; Type 1 avoids host OS overhead."
      },
      {
        "id": "opt-04",
        "text": "Type 1 requires a web browser to execute CPU instructions",
        "explanation": "False."
      },
      {
        "id": "opt-05",
        "text": "Type 2 cannot run more than one virtual machine",
        "explanation": "False; Type 2 can host multiple VMs if RAM/CPU permit."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Type 1 hypervisors (VMware ESXi, KVM, Xen, Hyper-V) sit directly on hardware for enterprise performance and isolation; Type 2 (VirtualBox, VMware Workstation) run as apps on a host OS.",
    "example": "Production OpenStack clouds typically use KVM (Type 1).",
    "examTrap": "Swapping Type 1 and Type 2 definitions.",
    "keyTakeaway": "Type 1 = bare-metal (production); Type 2 = hosted (desktop/dev).",
    "sourceReferences": [
      "CC & ODS.pdf, Session 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q004",
    "subjectId": "cloud",
    "moduleId": "cloud-m2",
    "topicIds": [
      "cloud-m2"
    ],
    "subtopicIds": [
      "cloud-m2-provisioning"
    ],
    "topic": "Virtualization",
    "subtopic": "Provisioning",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "In a cloud cluster, what is the primary purpose of **VM live migration**?",
    "options": [
      {
        "id": "opt-01",
        "text": "Permanently deleting a VM's root disk while running",
        "explanation": "Destructive operation, not migration."
      },
      {
        "id": "opt-02",
        "text": "Moving a running VM from one physical host to another with minimal or zero noticeable downtime",
        "explanation": "Correct. Supports load balancing and zero-downtime host maintenance."
      },
      {
        "id": "opt-03",
        "text": "Converting a VM into a static PDF report",
        "explanation": "Unrelated."
      },
      {
        "id": "opt-04",
        "text": "Disabling CPU virtualization extensions in BIOS",
        "explanation": "Breaks hardware-assisted virtualization."
      },
      {
        "id": "opt-05",
        "text": "Replacing all IPv4 addresses with MAC addresses",
        "explanation": "Invalid networking change."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Live migration transfers VM memory pages and state over the network to a target hypervisor before cutting over execution seamlessly.",
    "example": "Migrating VMs off a compute node before applying kernel security patches.",
    "examTrap": "Confusing live migration (running VM) with cold migration (powered-off VM).",
    "keyTakeaway": "Live migration enables maintenance and load balancing with minimal downtime.",
    "sourceReferences": [
      "CC & ODS.pdf, Sessions 2 & 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q005",
    "subjectId": "cloud",
    "moduleId": "cloud-m3",
    "topicIds": [
      "cloud-m3"
    ],
    "subtopicIds": [
      "cloud-m3-vm-flavors"
    ],
    "topic": "OpenStack",
    "subtopic": "VM Flavors",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "In OpenStack, what does a **flavor** define when launching a VM instance?",
    "options": [
      {
        "id": "opt-01",
        "text": "The Linux kernel password policy",
        "explanation": "Managed by OS/IAM, not flavors."
      },
      {
        "id": "opt-02",
        "text": "The hardware compute template: virtual CPUs (vCPU), RAM, and root disk size",
        "explanation": "Correct definition of OpenStack flavor."
      },
      {
        "id": "opt-03",
        "text": "The firewall rules for incoming SSH traffic",
        "explanation": "Controlled by Security Groups."
      },
      {
        "id": "opt-04",
        "text": "The DNS domain name of the university",
        "explanation": "Not part of a flavor."
      },
      {
        "id": "opt-05",
        "text": "The Ubuntu ISO checksum only",
        "explanation": "Images are stored in Glance, not flavors."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "An OpenStack flavor specifies instance sizing (e.g., m1.small: 1 vCPU, 2 GB RAM, 20 GB disk).",
    "example": "Selecting `m1.medium` + `Ubuntu 22.04` image in Horizon to launch a VM.",
    "examTrap": "Confusing Flavors (sizing) with Images (OS template) or Security Groups (firewall).",
    "keyTakeaway": "Flavor = vCPU/RAM/Disk; Image = OS; Security Group = Firewall.",
    "sourceReferences": [
      "CC & ODS.pdf, Session 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q006",
    "subjectId": "cloud",
    "moduleId": "cloud-m3",
    "topicIds": [
      "cloud-m3"
    ],
    "subtopicIds": [
      "cloud-m3-horizon"
    ],
    "topic": "OpenStack",
    "subtopic": "Horizon",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "What is **OpenStack Horizon**?",
    "options": [
      {
        "id": "opt-01",
        "text": "The web-based graphical dashboard interface for managing OpenStack cloud resources",
        "explanation": "Correct."
      },
      {
        "id": "opt-02",
        "text": "A physical fiber-optic cable connecting server racks",
        "explanation": "Hardware component."
      },
      {
        "id": "opt-03",
        "text": "An automated Python web-scraping library",
        "explanation": "Describes BeautifulSoup/Scrapy."
      },
      {
        "id": "opt-04",
        "text": "A bare-metal GPU kernel profiler",
        "explanation": "Describes Nsight/VTune."
      },
      {
        "id": "opt-05",
        "text": "A replacement for Docker Hub",
        "explanation": "Not Horizon's role."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Horizon provides a self-service browser UI to create/manage instances, images, volumes, networks, and security groups.",
    "example": "Accessing Horizon to launch an Ubuntu 22.04 VM and attach a security group.",
    "examTrap": "Confusing Horizon (UI) with Nova (compute) or Glance (image service).",
    "keyTakeaway": "Horizon = OpenStack web dashboard.",
    "sourceReferences": [
      "CC & ODS.pdf, Session 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q007",
    "subjectId": "cloud",
    "moduleId": "cloud-m3",
    "topicIds": [
      "cloud-m3"
    ],
    "subtopicIds": [
      "cloud-m3-security-groups"
    ],
    "topic": "OpenStack",
    "subtopic": "Security Groups",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "You launched an Ubuntu 22.04 VM in OpenStack, but `ssh ubuntu@<ip>` times out. Which OpenStack feature should you check FIRST?",
    "options": [
      {
        "id": "opt-01",
        "text": "Whether a Security Group rule allows inbound TCP port 22",
        "explanation": "Correct. By default, OpenStack security groups block all inbound traffic unless explicitly allowed."
      },
      {
        "id": "opt-02",
        "text": "Whether the monitor refresh rate is 144 Hz",
        "explanation": "Irrelevant to SSH."
      },
      {
        "id": "opt-03",
        "text": "Whether Power BI is installed inside the VM",
        "explanation": "Irrelevant to SSH connectivity."
      },
      {
        "id": "opt-04",
        "text": "Whether the PDF viewer plugin is enabled",
        "explanation": "Irrelevant."
      },
      {
        "id": "opt-05",
        "text": "Whether local swap size is doubled",
        "explanation": "Does not unblock SSH."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Security groups act as virtual stateful firewalls around VM network ports. Inbound TCP 22 must be permitted for SSH.",
    "example": "Adding Ingress rule: TCP, Port 22, CIDR 0.0.0.0/0 (or restricted office IP).",
    "examTrap": "Assuming newly created VMs allow SSH automatically.",
    "keyTakeaway": "OpenStack Security Groups deny ingress by default\u2014open TCP 22 for SSH.",
    "sourceReferences": [
      "CC & ODS.pdf, Session 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q008",
    "subjectId": "cloud",
    "moduleId": "cloud-m4",
    "topicIds": [
      "cloud-m4"
    ],
    "subtopicIds": [
      "cloud-m4-iaas-vs-paas-vs-sa"
    ],
    "topic": "Cloud Models",
    "subtopic": "IaaS vs PaaS vs SaaS",
    "difficulty": "Easy",
    "questionType": "Comparison",
    "question": "Which cloud service model gives users virtual machines, networks, and raw storage while the **user manages the OS, runtime, and application**?",
    "options": [
      {
        "id": "opt-01",
        "text": "SaaS (Software as a Service)",
        "explanation": "Provider manages everything up to the app (e.g., ownCloud, Gmail)."
      },
      {
        "id": "opt-02",
        "text": "PaaS (Platform as a Service)",
        "explanation": "Provider manages OS and runtime; user only deploys code/data."
      },
      {
        "id": "opt-03",
        "text": "IaaS (Infrastructure as a Service)",
        "explanation": "Correct. User gets virtualized infrastructure and controls OS upward."
      },
      {
        "id": "opt-04",
        "text": "RAID 0",
        "explanation": "A disk striping technique, not a service model."
      },
      {
        "id": "opt-05",
        "text": "DNS",
        "explanation": "Name resolution protocol."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "IaaS abstracts physical hardware; users install and maintain the guest OS, patches, middleware, and apps.",
    "example": "AWS EC2 and OpenStack Nova VMs are classic IaaS.",
    "examTrap": "Confusing PaaS (no OS management) with IaaS (full OS control).",
    "keyTakeaway": "IaaS = OS+App managed by you; PaaS = App only; SaaS = Ready to use.",
    "sourceReferences": [
      "CC & ODS.pdf, Session 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q009",
    "subjectId": "cloud",
    "moduleId": "cloud-m4",
    "topicIds": [
      "cloud-m4"
    ],
    "subtopicIds": [
      "cloud-m4-owncloud"
    ],
    "topic": "Cloud Models",
    "subtopic": "ownCloud",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In the course lab, deploying **ownCloud** to provide a Dropbox-like file hosting service for end users is an example of which model?",
    "options": [
      {
        "id": "opt-01",
        "text": "SaaS (Software as a Service)",
        "explanation": "Correct. End users consume ready-to-use file-sync software over a browser/client."
      },
      {
        "id": "opt-02",
        "text": "Bare-metal hypervisor",
        "explanation": "Incorrect; ownCloud is an application."
      },
      {
        "id": "opt-03",
        "text": "GPU kernel language",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-04",
        "text": "Layer 2 switch protocol",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-05",
        "text": "Compiler optimization flag",
        "explanation": "Incorrect."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "ownCloud delivers self-hosted file sharing and synchronization directly to users as a SaaS application.",
    "example": "Users upload/share files via ownCloud's web UI without managing servers or databases.",
    "examTrap": "Confusing the underlying VM (IaaS) with the delivered user-facing service (SaaS).",
    "keyTakeaway": "ownCloud lab = SaaS file-hosting enablement.",
    "sourceReferences": [
      "CC & ODS.pdf, Session 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q010",
    "subjectId": "cloud",
    "moduleId": "cloud-m4",
    "topicIds": [
      "cloud-m4"
    ],
    "subtopicIds": [
      "cloud-m4-hybrid-cloud"
    ],
    "topic": "Deployment Models",
    "subtopic": "Hybrid Cloud",
    "difficulty": "Medium",
    "questionType": "Comparison",
    "question": "An organization runs sensitive payroll databases on an internal private cloud while bursting public web traffic to AWS during peak sales. Which deployment model is this?",
    "options": [
      {
        "id": "opt-01",
        "text": "Private cloud only",
        "explanation": "Incorrect; it uses AWS public cloud too."
      },
      {
        "id": "opt-02",
        "text": "Public cloud only",
        "explanation": "Incorrect; sensitive data remains on-premises."
      },
      {
        "id": "opt-03",
        "text": "Hybrid cloud",
        "explanation": "Correct. Combines private and public clouds linked by secure networking."
      },
      {
        "id": "opt-04",
        "text": "Standalone desktop",
        "explanation": "Not a cloud model."
      },
      {
        "id": "opt-05",
        "text": "Peer-to-peer torrent",
        "explanation": "Unrelated file distribution protocol."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Hybrid cloud integrates on-premises/private infrastructure with public cloud resources for compliance, security, and elastic bursting.",
    "example": "Bank keeping core ledger private while serving mobile web frontend from public cloud.",
    "examTrap": "Confusing hybrid cloud with multi-cloud (using multiple *public* providers).",
    "keyTakeaway": "Hybrid = Private + Public cloud.",
    "sourceReferences": [
      "CC & ODS.pdf, Session 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q011",
    "subjectId": "cloud",
    "moduleId": "cloud-m5",
    "topicIds": [
      "cloud-m5"
    ],
    "subtopicIds": [
      "cloud-m5-vm-vs-container"
    ],
    "topic": "Docker",
    "subtopic": "VM vs Container",
    "difficulty": "Easy",
    "questionType": "Comparison",
    "question": "Why do Docker containers start in milliseconds and consume less RAM than traditional Virtual Machines?",
    "options": [
      {
        "id": "opt-01",
        "text": "Containers run directly on bare-metal without any OS",
        "explanation": "False; containers run on the host OS kernel."
      },
      {
        "id": "opt-02",
        "text": "Containers share the host OS kernel via namespaces and cgroups instead of booting a full guest OS",
        "explanation": "Correct. Eliminates guest OS boot and duplicate kernel memory."
      },
      {
        "id": "opt-03",
        "text": "Containers execute on BIOS firmware only",
        "explanation": "False."
      },
      {
        "id": "opt-04",
        "text": "Containers compress RAM using optical cables",
        "explanation": "False."
      },
      {
        "id": "opt-05",
        "text": "Containers require a Type 2 hypervisor for every process",
        "explanation": "False."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Linux namespaces isolate processes (PID, net, mnt, ipc) while cgroups limit CPU/memory; all containers share one host kernel.",
    "example": "Running 20 Nginx containers on a single small VM uses far less overhead than 20 full VMs.",
    "examTrap": "Do not say containers have 'their own full OS kernel'.",
    "keyTakeaway": "VMs virtualize hardware; Containers virtualize the OS (shared kernel).",
    "sourceReferences": [
      "CC & ODS.pdf, Session 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q012",
    "subjectId": "cloud",
    "moduleId": "cloud-m5",
    "topicIds": [
      "cloud-m5"
    ],
    "subtopicIds": [
      "cloud-m5-port-mapping"
    ],
    "topic": "Docker",
    "subtopic": "Port Mapping",
    "difficulty": "Medium",
    "questionType": "Command",
    "question": "What does the flag `-p 8080:80` do in `docker run -d -p 8080:80 nginx`?",
    "options": [
      {
        "id": "opt-01",
        "text": "Maps host port 8080 to container port 80",
        "explanation": "Correct syntax: `-p HOST_PORT:CONTAINER_PORT`."
      },
      {
        "id": "opt-02",
        "text": "Maps host port 80 to container port 8080",
        "explanation": "Reversed order; trap option!"
      },
      {
        "id": "opt-03",
        "text": "Limits Nginx to 8080 MB RAM and 80 CPU cores",
        "explanation": "Incorrect; memory/CPU use `-m` and `--cpus`."
      },
      {
        "id": "opt-04",
        "text": "Exposes port 8080 on Kubernetes only without Docker networking",
        "explanation": "Incorrect."
      },
      {
        "id": "opt-05",
        "text": "Deletes container port 80 after 8080 seconds",
        "explanation": "Incorrect."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In Docker CLI, `-p <host>:<container>` forwards traffic arriving on host port 8080 into port 80 inside the Nginx container.",
    "example": "After running this, open `http://localhost:8080` in your browser to see Nginx.",
    "examTrap": "Very common exam trap: reversing host:container order.",
    "keyTakeaway": "Docker `-p` order = HOST:CONTAINER.",
    "sourceReferences": [
      "CC & ODS.pdf, Session 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q013",
    "subjectId": "cloud",
    "moduleId": "cloud-m5",
    "topicIds": [
      "cloud-m5"
    ],
    "subtopicIds": [
      "cloud-m5-dockerfile"
    ],
    "topic": "Docker",
    "subtopic": "Dockerfile",
    "difficulty": "Medium",
    "questionType": "Syntax",
    "question": "Which Dockerfile instruction sets the **default command** to run when a container starts (which can be easily overridden via `docker run`)?",
    "options": [
      {
        "id": "opt-01",
        "text": "FROM",
        "explanation": "Specifies the base parent image."
      },
      {
        "id": "opt-02",
        "text": "RUN",
        "explanation": "Executes commands during *image build* time, not container start."
      },
      {
        "id": "opt-03",
        "text": "CMD",
        "explanation": "Correct. Sets default executable/arguments for container startup."
      },
      {
        "id": "opt-04",
        "text": "COPY",
        "explanation": "Copies local files into the image filesystem during build."
      },
      {
        "id": "opt-05",
        "text": "EXPOSE",
        "explanation": "Documents the port a container listens on; does not start a process or publish ports."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "RUN executes at build time creating an image layer; CMD specifies the default runtime process when starting a container.",
    "example": "`CMD [\"nginx\", \"-g\", \"daemon off;\"]`",
    "examTrap": "Confusing RUN (build time) with CMD (container start time).",
    "keyTakeaway": "RUN = build time; CMD = default runtime command.",
    "sourceReferences": [
      "CC & ODS.pdf, Session 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q014",
    "subjectId": "cloud",
    "moduleId": "cloud-m5",
    "topicIds": [
      "cloud-m5"
    ],
    "subtopicIds": [
      "cloud-m5-docker-compose"
    ],
    "topic": "Docker",
    "subtopic": "Docker Compose",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "What is the main purpose of **Docker Compose**?",
    "options": [
      {
        "id": "opt-01",
        "text": "Compiling C++ MPI code across supercomputers",
        "explanation": "Unrelated HPC build tool."
      },
      {
        "id": "opt-02",
        "text": "Defining and running multi-container applications (web, DB, cache, networks, volumes) from a single YAML file",
        "explanation": "Correct."
      },
      {
        "id": "opt-03",
        "text": "Replacing the Linux bootloader (GRUB)",
        "explanation": "Unrelated."
      },
      {
        "id": "opt-04",
        "text": "Installing bare-metal ESXi hypervisors",
        "explanation": "Unrelated."
      },
      {
        "id": "opt-05",
        "text": "Converting PNG images to JPEG",
        "explanation": "Unrelated."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Docker Compose uses `docker-compose.yml` (or `compose.yaml`) and `docker compose up -d` to launch interconnected services together.",
    "example": "Running a Flask API + Redis + PostgreSQL stack with one command.",
    "examTrap": "Thinking Docker Compose is only for a single isolated container.",
    "keyTakeaway": "Docker Compose = declarative multi-container orchestration on a host.",
    "sourceReferences": [
      "CC & ODS.pdf, Session 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q015",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-pod"
    ],
    "topic": "Kubernetes",
    "subtopic": "Pod",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "What is the **smallest deployable and schedulable computing unit** in Kubernetes?",
    "options": [
      {
        "id": "opt-01",
        "text": "Cluster",
        "explanation": "The entire set of control plane and worker nodes."
      },
      {
        "id": "opt-02",
        "text": "Node",
        "explanation": "A physical or virtual machine running Pods."
      },
      {
        "id": "opt-03",
        "text": "Pod",
        "explanation": "Correct. A Pod wraps one or more tightly coupled containers sharing network and storage."
      },
      {
        "id": "opt-04",
        "text": "Container Image",
        "explanation": "An immutable artifact, not a Kubernetes runtime unit."
      },
      {
        "id": "opt-05",
        "text": "Dockerfile",
        "explanation": "A build recipe for Docker images."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Kubernetes schedules **Pods**, not raw containers. Containers in a Pod share `localhost` networking and mounted volumes.",
    "example": "A single web server Pod or a web app + sidecar logging container Pod.",
    "examTrap": "Answering 'Container' instead of 'Pod'.",
    "keyTakeaway": "Smallest K8s deployable unit = Pod.",
    "sourceReferences": [
      "CC & ODS.pdf, Session 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q016",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-deployment-vs-repl"
    ],
    "topic": "Kubernetes",
    "subtopic": "Deployment vs ReplicaSet",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Why do engineers normally create a **Deployment** instead of managing a bare **ReplicaSet** directly?",
    "options": [
      {
        "id": "opt-01",
        "text": "Deployments provide declarative rolling updates, rollbacks, and version history on top of ReplicaSets",
        "explanation": "Correct."
      },
      {
        "id": "opt-02",
        "text": "ReplicaSets cannot keep more than 1 Pod running",
        "explanation": "False; ReplicaSets maintain N desired replicas."
      },
      {
        "id": "opt-03",
        "text": "Deployments eliminate the need for worker nodes",
        "explanation": "False; Pods still run on worker nodes."
      },
      {
        "id": "opt-04",
        "text": "ReplicaSets only work on Windows servers",
        "explanation": "False."
      },
      {
        "id": "opt-05",
        "text": "Deployments replace the entire Linux kernel",
        "explanation": "False."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "A Deployment manages ReplicaSets behind the scenes, enabling zero-downtime rolling updates and easy rollback to prior image revisions.",
    "example": "`kubectl rollout undo deployment/web` rolls back safely.",
    "examTrap": "Creating bare Pods/ReplicaSets instead of Deployments loses rolling-update support.",
    "keyTakeaway": "Deployment manages ReplicaSet -> ReplicaSet manages Pods.",
    "sourceReferences": [
      "CC & ODS.pdf, Session 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q017",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-service"
    ],
    "topic": "Kubernetes",
    "subtopic": "Service",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Pods in Kubernetes are ephemeral and get new IP addresses whenever they restart. Which resource provides a **stable virtual IP and DNS name** to reach a set of Pods?",
    "options": [
      {
        "id": "opt-01",
        "text": "ConfigMap",
        "explanation": "Stores non-confidential configuration key-value pairs."
      },
      {
        "id": "opt-02",
        "text": "Service",
        "explanation": "Correct. Selects matching Pods via labels and load-balances traffic to them."
      },
      {
        "id": "opt-03",
        "text": "Secret",
        "explanation": "Stores sensitive data like passwords/tokens."
      },
      {
        "id": "opt-04",
        "text": "Dockerfile",
        "explanation": "Docker image build script."
      },
      {
        "id": "opt-05",
        "text": "Swapfile",
        "explanation": "Linux virtual memory file."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "A Kubernetes Service decouples clients from changing Pod IPs using label selectors (types: ClusterIP, NodePort, LoadBalancer).",
    "example": "Frontend Pods always talk to `http://backend-svc:80` regardless of backend Pod restarts.",
    "examTrap": "Hardcoding Pod IPs instead of routing through a Service.",
    "keyTakeaway": "K8s Service = stable endpoint & load balancer for ephemeral Pods.",
    "sourceReferences": [
      "CC & ODS.pdf, Session 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q018",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-yaml-manifest"
    ],
    "topic": "Kubernetes",
    "subtopic": "YAML Manifest",
    "difficulty": "Hard",
    "questionType": "Syntax",
    "question": "In a Kubernetes Deployment YAML manifest, which section connects the Deployment to the Pods it manages?",
    "options": [
      {
        "id": "opt-01",
        "text": "metadata.annotations",
        "explanation": "Stores arbitrary non-identifying metadata."
      },
      {
        "id": "opt-02",
        "text": "spec.selector.matchLabels matching spec.template.metadata.labels",
        "explanation": "Correct. Labels and selectors bind Deployments/ReplicaSets to Pods."
      },
      {
        "id": "opt-03",
        "text": "status.conditions",
        "explanation": "Read-only field populated by the control plane."
      },
      {
        "id": "opt-04",
        "text": "apiVersion.labels",
        "explanation": "Not a valid Kubernetes field."
      },
      {
        "id": "opt-05",
        "text": "kind.ports",
        "explanation": "Not a valid Kubernetes field."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Kubernetes uses label selectors extensively. A mismatch between `matchLabels` and Pod template labels causes validation rejection.",
    "example": "`matchLabels: { app: nginx }` must match `template.metadata.labels: { app: nginx }`.",
    "examTrap": "Confusing `metadata.name` with `metadata.labels`.",
    "keyTakeaway": "matchLabels must match template.metadata.labels.",
    "sourceReferences": [
      "CC & ODS.pdf, Session 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q019",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-service-types"
    ],
    "topic": "Kubernetes",
    "subtopic": "Service Types",
    "difficulty": "Hard",
    "questionType": "Comparison",
    "question": "Which Kubernetes Service type exposes an application on a **static port (30000\u201332767)** across every Node's IP address in the cluster?",
    "options": [
      {
        "id": "opt-01",
        "text": "ClusterIP",
        "explanation": "Internal cluster-only virtual IP (default)."
      },
      {
        "id": "opt-02",
        "text": "NodePort",
        "explanation": "Correct. Opens a static port on every Node forwarding to the Service."
      },
      {
        "id": "opt-03",
        "text": "ExternalName",
        "explanation": "Maps a Service name to an external DNS CNAME."
      },
      {
        "id": "opt-04",
        "text": "ReplicaSet",
        "explanation": "Maintains Pod counts, not networking exposure."
      },
      {
        "id": "opt-05",
        "text": "CronJob",
        "explanation": "Runs scheduled batch Pods."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "NodePort builds on ClusterIP by opening the same high port (30000\u201332767) on every worker node.",
    "example": "Quick lab access to a web Pod via `http://<node-ip>:30080`.",
    "examTrap": "Confusing ClusterIP (internal only) with NodePort (node IP + high port).",
    "keyTakeaway": "ClusterIP = internal; NodePort = 30000-32767 on nodes; LoadBalancer = cloud LB.",
    "sourceReferences": [
      "CC & ODS.pdf, Session 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q020",
    "subjectId": "cloud",
    "moduleId": "cloud-m5",
    "topicIds": [
      "cloud-m5"
    ],
    "subtopicIds": [
      "cloud-m5-commands"
    ],
    "topic": "Docker",
    "subtopic": "Commands",
    "difficulty": "Hard",
    "questionType": "Command",
    "question": "Which command removes all **stopped containers, unused networks, and dangling images** safely in one step without deleting running containers?",
    "options": [
      {
        "id": "opt-01",
        "text": "docker rm -f $(docker ps -aq)",
        "explanation": "Force-kills and deletes even RUNNING containers!"
      },
      {
        "id": "opt-02",
        "text": "docker system prune",
        "explanation": "Correct. Safely cleans stopped containers, dangling images, and unused networks."
      },
      {
        "id": "opt-03",
        "text": "docker build --no-cache .",
        "explanation": "Rebuilds an image without cache; does not prune resources."
      },
      {
        "id": "opt-04",
        "text": "docker pull prune",
        "explanation": "Invalid image name."
      },
      {
        "id": "opt-05",
        "text": "rm -rf /var/lib/docker",
        "explanation": "Dangerous command that corrupts the Docker daemon storage."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "`docker system prune` reclaims disk space by removing unused Docker objects while leaving running containers intact.",
    "example": "Add `--volumes` only if you also want to remove unused anonymous volumes.",
    "examTrap": "Using `rm -rf` on Docker's storage directory destroys all images and volumes.",
    "keyTakeaway": "`docker system prune` cleans stopped/dangling objects safely.",
    "sourceReferences": [
      "CC & ODS.pdf, Session 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q021",
    "subjectId": "cloud",
    "moduleId": "cloud-m1",
    "topicIds": [
      "cloud-m1"
    ],
    "subtopicIds": [
      "cloud-m1-nist"
    ],
    "topic": "Cloud Fundamentals",
    "subtopic": "NIST",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **On-Demand Self-Service** in Cloud Fundamentals?",
    "options": [
      {
        "id": "opt-01",
        "text": "Stripes with distributed parity across 3+ disks, surviving 1 disk failure",
        "explanation": "Incorrect. Refers to 'RAID 5' (Storage): Balances efficiency, read speed, and redundancy."
      },
      {
        "id": "opt-02",
        "text": "Read-only stacked filesystem layers cached for reuse",
        "explanation": "Incorrect. Refers to 'Docker Image Layers' (Docker): Speeds rebuilds when only app code changes."
      },
      {
        "id": "opt-03",
        "text": "Provision compute/storage automatically without human provider intervention",
        "explanation": "Correct definition of On-Demand Self-Service."
      },
      {
        "id": "opt-04",
        "text": "Readiness controls Service traffic routing; Liveness restarts stuck containers",
        "explanation": "Incorrect. Refers to 'Readiness vs Liveness Probe' (Kubernetes): Prevents routing to warming-up or deadlocked apps."
      },
      {
        "id": "opt-05",
        "text": "Assigns newly created unscheduled Pods to suitable worker nodes",
        "explanation": "Incorrect. Refers to 'kube-scheduler' (Kubernetes): Matches CPU/RAM requests, affinity, and taints."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "On-Demand Self-Service (Cloud Fundamentals): Provision compute/storage automatically without human provider intervention Practical use: Spin up VMs or buckets in seconds via console/API.",
    "example": "Spin up VMs or buckets in seconds via console/API",
    "examTrap": "Requires no manual support tickets",
    "keyTakeaway": "On-Demand Self-Service: Provision compute/storage automatically without human provider intervention",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q022",
    "subjectId": "cloud",
    "moduleId": "cloud-m1",
    "topicIds": [
      "cloud-m1"
    ],
    "subtopicIds": [
      "cloud-m1-nist"
    ],
    "topic": "Cloud Fundamentals",
    "subtopic": "NIST",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Rapid Elasticity** in Cloud Fundamentals?",
    "options": [
      {
        "id": "opt-01",
        "text": "Shifts from upfront hardware purchases (CapEx) to variable pay-as-you-go (OpEx)",
        "explanation": "Incorrect. Refers to 'CapEx vs OpEx' (Cloud Fundamentals): Improves financial agility for startups and labs."
      },
      {
        "id": "opt-02",
        "text": "Contract defining guaranteed uptime (e.g., 99.9%) and remedies",
        "explanation": "Incorrect. Refers to 'SLA (Service Level Agreement)' (Operations): Sets reliability targets when selecting cloud vendors."
      },
      {
        "id": "opt-03",
        "text": "Scale compute outward or inward quickly to match fluctuating demand",
        "explanation": "Correct definition of Rapid Elasticity."
      },
      {
        "id": "opt-04",
        "text": "Provider secures 'of the cloud'; customer secures 'in the cloud' (data/IAM/OS)",
        "explanation": "Incorrect. Refers to 'Shared Responsibility Model' (Operations): Clarifies who patches guest OS and configures firewalls."
      },
      {
        "id": "opt-05",
        "text": "Multi-tenant dynamic assignment of physical compute/storage across customers",
        "explanation": "Incorrect. Refers to 'Resource Pooling' (Cloud Fundamentals): Maximizes utilization with tenant isolation."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Rapid Elasticity (Cloud Fundamentals): Scale compute outward or inward quickly to match fluctuating demand Practical use: Auto-scale web servers during traffic spikes.",
    "example": "Auto-scale web servers during traffic spikes",
    "examTrap": "Differs from static over-provisioning",
    "keyTakeaway": "Rapid Elasticity: Scale compute outward or inward quickly to match fluctuating demand",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q023",
    "subjectId": "cloud",
    "moduleId": "cloud-m1",
    "topicIds": [
      "cloud-m1"
    ],
    "subtopicIds": [
      "cloud-m1-nist"
    ],
    "topic": "Cloud Fundamentals",
    "subtopic": "NIST",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Measured Service** in Cloud Fundamentals?",
    "options": [
      {
        "id": "opt-01",
        "text": "Meters resource usage (vCPU-hrs, GB, requests) for pay-per-use billing",
        "explanation": "Correct definition of Measured Service."
      },
      {
        "id": "opt-02",
        "text": "Distributed consistent key-value store persisting cluster desired state",
        "explanation": "Incorrect. Refers to 'etcd' (Kubernetes): Back up regularly for disaster recovery."
      },
      {
        "id": "opt-03",
        "text": "Central REST gateway validating all Kubernetes API and kubectl requests",
        "explanation": "Incorrect. Refers to 'kube-apiserver' (Kubernetes): Only component communicating directly with etcd."
      },
      {
        "id": "opt-04",
        "text": "Persistent storage mounted outside a container's ephemeral layer",
        "explanation": "Incorrect. Refers to 'Docker Volume' (Docker): Preserves database files across restarts/deletes."
      },
      {
        "id": "opt-05",
        "text": "Readiness controls Service traffic routing; Liveness restarts stuck containers",
        "explanation": "Incorrect. Refers to 'Readiness vs Liveness Probe' (Kubernetes): Prevents routing to warming-up or deadlocked apps."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Measured Service (Cloud Fundamentals): Meters resource usage (vCPU-hrs, GB, requests) for pay-per-use billing Practical use: Tracks exact monthly spend per team.",
    "example": "Tracks exact monthly spend per team",
    "examTrap": "Flat fixed lease ignoring idle time is not measured service",
    "keyTakeaway": "Measured Service: Meters resource usage (vCPU-hrs, GB, requests) for pay-per-use billing",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q024",
    "subjectId": "cloud",
    "moduleId": "cloud-m1",
    "topicIds": [
      "cloud-m1"
    ],
    "subtopicIds": [
      "cloud-m1-nist"
    ],
    "topic": "Cloud Fundamentals",
    "subtopic": "NIST",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Resource Pooling** in Cloud Fundamentals?",
    "options": [
      {
        "id": "opt-01",
        "text": "Background service building images and managing containers/networks/volumes",
        "explanation": "Incorrect. Refers to 'Docker Daemon (dockerd)' (Docker): Listens for CLI requests from docker client."
      },
      {
        "id": "opt-02",
        "text": "Modified guest OS communicates with hypervisor via efficient hypercalls (VirtIO)",
        "explanation": "Incorrect. Refers to 'Paravirtualization' (Virtualization): Boosts disk and network I/O inside VMs."
      },
      {
        "id": "opt-03",
        "text": "Provider secures 'of the cloud'; customer secures 'in the cloud' (data/IAM/OS)",
        "explanation": "Incorrect. Refers to 'Shared Responsibility Model' (Operations): Clarifies who patches guest OS and configures firewalls."
      },
      {
        "id": "opt-04",
        "text": "Read-only stacked filesystem layers cached for reuse",
        "explanation": "Incorrect. Refers to 'Docker Image Layers' (Docker): Speeds rebuilds when only app code changes."
      },
      {
        "id": "opt-05",
        "text": "Multi-tenant dynamic assignment of physical compute/storage across customers",
        "explanation": "Correct definition of Resource Pooling."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Resource Pooling (Cloud Fundamentals): Multi-tenant dynamic assignment of physical compute/storage across customers Practical use: Maximizes utilization with tenant isolation.",
    "example": "Maximizes utilization with tenant isolation",
    "examTrap": "Tenants generally do not pick the exact physical rack",
    "keyTakeaway": "Resource Pooling: Multi-tenant dynamic assignment of physical compute/storage across customers",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q025",
    "subjectId": "cloud",
    "moduleId": "cloud-m1",
    "topicIds": [
      "cloud-m1"
    ],
    "subtopicIds": [
      "cloud-m1-economics"
    ],
    "topic": "Cloud Fundamentals",
    "subtopic": "Economics",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **CapEx vs OpEx** in Cloud Fundamentals?",
    "options": [
      {
        "id": "opt-01",
        "text": "Persistent storage mounted outside a container's ephemeral layer",
        "explanation": "Incorrect. Refers to 'Docker Volume' (Docker): Preserves database files across restarts/deletes."
      },
      {
        "id": "opt-02",
        "text": "Meters resource usage (vCPU-hrs, GB, requests) for pay-per-use billing",
        "explanation": "Incorrect. Refers to 'Measured Service' (Cloud Fundamentals): Tracks exact monthly spend per team."
      },
      {
        "id": "opt-03",
        "text": "Persistent block storage attaching virtual volumes to VM instances",
        "explanation": "Incorrect. Refers to 'OpenStack Cinder' (OpenStack): Retains DB files even after VM termination."
      },
      {
        "id": "opt-04",
        "text": "Shifts from upfront hardware purchases (CapEx) to variable pay-as-you-go (OpEx)",
        "explanation": "Correct definition of CapEx vs OpEx."
      },
      {
        "id": "opt-05",
        "text": "Read-only stacked filesystem layers cached for reuse",
        "explanation": "Incorrect. Refers to 'Docker Image Layers' (Docker): Speeds rebuilds when only app code changes."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "CapEx vs OpEx (Cloud Fundamentals): Shifts from upfront hardware purchases (CapEx) to variable pay-as-you-go (OpEx) Practical use: Improves financial agility for startups and labs.",
    "example": "Improves financial agility for startups and labs",
    "examTrap": "Idle always-on VMs can still exceed on-prem costs",
    "keyTakeaway": "CapEx vs OpEx: Shifts from upfront hardware purchases (CapEx) to variable pay-as-you-go (OpEx)",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q026",
    "subjectId": "cloud",
    "moduleId": "cloud-m1",
    "topicIds": [
      "cloud-m1"
    ],
    "subtopicIds": [
      "cloud-m1-aws"
    ],
    "topic": "Cloud Vendors",
    "subtopic": "AWS",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **AWS EC2 & S3** in Cloud Vendors?",
    "options": [
      {
        "id": "opt-01",
        "text": "Provision compute/storage automatically without human provider intervention",
        "explanation": "Incorrect. Refers to 'On-Demand Self-Service' (Cloud Fundamentals): Spin up VMs or buckets in seconds via console/API."
      },
      {
        "id": "opt-02",
        "text": "Point-in-time capture of a VM disk state for quick rollback",
        "explanation": "Incorrect. Refers to 'VM Snapshot' (Virtualization): Take before risky OS upgrades or kernel patching."
      },
      {
        "id": "opt-03",
        "text": "Uncontrolled growth of forgotten, idle, or unpatched VMs",
        "explanation": "Incorrect. Refers to 'VM Sprawl' (Virtualization): Wastes budget and widens attack surface."
      },
      {
        "id": "opt-04",
        "text": "Elastic Compute Cloud (VMs) and Simple Storage Service (object storage)",
        "explanation": "Correct definition of AWS EC2 & S3."
      },
      {
        "id": "opt-05",
        "text": "SDN service providing virtual networks, subnets, routers, and floating IPs",
        "explanation": "Incorrect. Refers to 'OpenStack Neutron' (OpenStack): Connects private tenant networks externally."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "AWS EC2 & S3 (Cloud Vendors): Elastic Compute Cloud (VMs) and Simple Storage Service (object storage) Practical use: Core IaaS blocks for apps and backups.",
    "example": "Core IaaS blocks for apps and backups",
    "examTrap": "S3 is object storage, not a POSIX local disk",
    "keyTakeaway": "AWS EC2 & S3: Elastic Compute Cloud (VMs) and Simple Storage Service (object storage)",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q027",
    "subjectId": "cloud",
    "moduleId": "cloud-m1",
    "topicIds": [
      "cloud-m1"
    ],
    "subtopicIds": [
      "cloud-m1-azure/gcp"
    ],
    "topic": "Cloud Vendors",
    "subtopic": "Azure/GCP",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Azure VMs & GCP Compute Engine** in Cloud Vendors?",
    "options": [
      {
        "id": "opt-01",
        "text": "Stores non-sensitive configuration key-value pairs decoupled from images",
        "explanation": "Incorrect. Refers to 'ConfigMap' (Kubernetes): Inject settings as env vars or files without rebuild."
      },
      {
        "id": "opt-02",
        "text": "Assigns newly created unscheduled Pods to suitable worker nodes",
        "explanation": "Incorrect. Refers to 'kube-scheduler' (Kubernetes): Matches CPU/RAM requests, affinity, and taints."
      },
      {
        "id": "opt-03",
        "text": "Flagship IaaS virtual machine services from Microsoft and Google",
        "explanation": "Correct definition of Azure VMs & GCP Compute Engine."
      },
      {
        "id": "opt-04",
        "text": "Auto-scales Pod replica count using CPU/memory or custom metrics",
        "explanation": "Incorrect. Refers to 'Horizontal Pod Autoscaler (HPA)' (Kubernetes): Handles traffic spikes and scales down when idle."
      },
      {
        "id": "opt-05",
        "text": "Core compute service managing VM lifecycle (launch, pause, migrate, terminate)",
        "explanation": "Incorrect. Refers to 'OpenStack Nova' (OpenStack): Schedules VMs onto healthy hypervisor nodes."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Azure VMs & GCP Compute Engine (Cloud Vendors): Flagship IaaS virtual machine services from Microsoft and Google Practical use: Deploy Linux/Windows servers across global regions.",
    "example": "Deploy Linux/Windows servers across global regions",
    "examTrap": "Do not confuse IaaS VMs with serverless functions",
    "keyTakeaway": "Azure VMs & GCP Compute Engine: Flagship IaaS virtual machine services from Microsoft and Google",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q028",
    "subjectId": "cloud",
    "moduleId": "cloud-m2",
    "topicIds": [
      "cloud-m2"
    ],
    "subtopicIds": [
      "cloud-m2-hypervisor"
    ],
    "topic": "Virtualization",
    "subtopic": "Hypervisor",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **KVM** in Virtualization?",
    "options": [
      {
        "id": "opt-01",
        "text": "Allocating more total vCPUs/RAM to VMs than physically installed",
        "explanation": "Incorrect. Refers to 'Overcommitment' (Virtualization): Boosts density when VMs are mostly idle."
      },
      {
        "id": "opt-02",
        "text": "Open-source Type 1 virtualization built into Linux kernel using VT-x/AMD-V",
        "explanation": "Correct definition of KVM."
      },
      {
        "id": "opt-03",
        "text": "Assigns newly created unscheduled Pods to suitable worker nodes",
        "explanation": "Incorrect. Refers to 'kube-scheduler' (Kubernetes): Matches CPU/RAM requests, affinity, and taints."
      },
      {
        "id": "opt-04",
        "text": "Public/private key pair injected at VM launch for passwordless login",
        "explanation": "Incorrect. Refers to 'SSH Key Pair' (OpenStack): Login via ssh -i key.pem ubuntu@<ip>."
      },
      {
        "id": "opt-05",
        "text": "Cloud-hosted persistent storage billed by capacity and tier",
        "explanation": "Incorrect. Refers to 'Storage as a Service (StaaS)' (Service Models): Off-site backups, RAID volumes, and archives."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "KVM (Virtualization): Open-source Type 1 virtualization built into Linux kernel using VT-x/AMD-V Practical use: Default hypervisor behind most OpenStack clouds.",
    "example": "Default hypervisor behind most OpenStack clouds",
    "examTrap": "Requires BIOS virtualization enabled",
    "keyTakeaway": "KVM: Open-source Type 1 virtualization built into Linux kernel using VT-x/AMD-V",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q029",
    "subjectId": "cloud",
    "moduleId": "cloud-m2",
    "topicIds": [
      "cloud-m2"
    ],
    "subtopicIds": [
      "cloud-m2-hypervisor"
    ],
    "topic": "Virtualization",
    "subtopic": "Hypervisor",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Full Virtualization** in Virtualization?",
    "options": [
      {
        "id": "opt-01",
        "text": "Emulates hardware completely so unmodified guest OSes run in isolated VMs",
        "explanation": "Correct definition of Full Virtualization."
      },
      {
        "id": "opt-02",
        "text": "Declaratively creates/updates cluster objects from a YAML manifest",
        "explanation": "Incorrect. Refers to 'kubectl apply -f' (Kubernetes): Standard reproducible GitOps deployment workflow."
      },
      {
        "id": "opt-03",
        "text": "Central REST gateway validating all Kubernetes API and kubectl requests",
        "explanation": "Incorrect. Refers to 'kube-apiserver' (Kubernetes): Only component communicating directly with etcd."
      },
      {
        "id": "opt-04",
        "text": "Multi-tenant dynamic assignment of physical compute/storage across customers",
        "explanation": "Incorrect. Refers to 'Resource Pooling' (Cloud Fundamentals): Maximizes utilization with tenant isolation."
      },
      {
        "id": "opt-05",
        "text": "Cloud-hosted persistent storage billed by capacity and tier",
        "explanation": "Incorrect. Refers to 'Storage as a Service (StaaS)' (Service Models): Off-site backups, RAID volumes, and archives."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Full Virtualization (Virtualization): Emulates hardware completely so unmodified guest OSes run in isolated VMs Practical use: Run stock Ubuntu or Windows Server guests safely.",
    "example": "Run stock Ubuntu or Windows Server guests safely",
    "examTrap": "Higher overhead than OS-level containers",
    "keyTakeaway": "Full Virtualization: Emulates hardware completely so unmodified guest OSes run in isolated VMs",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q030",
    "subjectId": "cloud",
    "moduleId": "cloud-m2",
    "topicIds": [
      "cloud-m2"
    ],
    "subtopicIds": [
      "cloud-m2-hypervisor"
    ],
    "topic": "Virtualization",
    "subtopic": "Hypervisor",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Paravirtualization** in Virtualization?",
    "options": [
      {
        "id": "opt-01",
        "text": "Limits, accounts for, and prioritizes CPU, RAM, and I/O per container",
        "explanation": "Incorrect. Refers to 'Linux cgroups' (Virtualization): Stops one runaway container from starving the host."
      },
      {
        "id": "opt-02",
        "text": "Modified guest OS communicates with hypervisor via efficient hypercalls (VirtIO)",
        "explanation": "Correct definition of Paravirtualization."
      },
      {
        "id": "opt-03",
        "text": "Cloud-hosted persistent storage billed by capacity and tier",
        "explanation": "Incorrect. Refers to 'Storage as a Service (StaaS)' (Service Models): Off-site backups, RAID volumes, and archives."
      },
      {
        "id": "opt-04",
        "text": "Multi-tenant infrastructure operated by a third-party provider",
        "explanation": "Incorrect. Refers to 'Public Cloud' (Deployment Models): Low upfront cost and massive global scale."
      },
      {
        "id": "opt-05",
        "text": "Image registry storing and serving VM OS disk templates",
        "explanation": "Incorrect. Refers to 'OpenStack Glance' (OpenStack): Provides Ubuntu 22.04 base images for VM launch."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Paravirtualization (Virtualization): Modified guest OS communicates with hypervisor via efficient hypercalls (VirtIO) Practical use: Boosts disk and network I/O inside VMs.",
    "example": "Boosts disk and network I/O inside VMs",
    "examTrap": "Requires paravirt drivers or guest kernel support",
    "keyTakeaway": "Paravirtualization: Modified guest OS communicates with hypervisor via efficient hypercalls (VirtIO)",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q031",
    "subjectId": "cloud",
    "moduleId": "cloud-m2",
    "topicIds": [
      "cloud-m2"
    ],
    "subtopicIds": [
      "cloud-m2-os-virtualization"
    ],
    "topic": "Virtualization",
    "subtopic": "OS Virtualization",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Linux Namespaces** in Virtualization?",
    "options": [
      {
        "id": "opt-01",
        "text": "Provision compute/storage automatically without human provider intervention",
        "explanation": "Incorrect. Refers to 'On-Demand Self-Service' (Cloud Fundamentals): Spin up VMs or buckets in seconds via console/API."
      },
      {
        "id": "opt-02",
        "text": "Allocating more total vCPUs/RAM to VMs than physically installed",
        "explanation": "Incorrect. Refers to 'Overcommitment' (Virtualization): Boosts density when VMs are mostly idle."
      },
      {
        "id": "opt-03",
        "text": "Private virtual network connecting containers on the same host",
        "explanation": "Incorrect. Refers to 'Docker Bridge Network' (Docker): User-defined bridges give automatic DNS by name."
      },
      {
        "id": "opt-04",
        "text": "Publicly routable IP mapped via NAT to a VM's private tenant IP",
        "explanation": "Incorrect. Refers to 'Floating IP' (OpenStack): Enables external SSH/HTTP access to tenant VMs."
      },
      {
        "id": "opt-05",
        "text": "Isolates PID, network, mount, hostname, IPC, and user views per container",
        "explanation": "Correct definition of Linux Namespaces."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Linux Namespaces (Virtualization): Isolates PID, network, mount, hostname, IPC, and user views per container Practical use: Makes each container feel like an isolated host.",
    "example": "Makes each container feel like an isolated host",
    "examTrap": "Namespaces isolate; cgroups limit resources",
    "keyTakeaway": "Linux Namespaces: Isolates PID, network, mount, hostname, IPC, and user views per container",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 2 & 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q032",
    "subjectId": "cloud",
    "moduleId": "cloud-m2",
    "topicIds": [
      "cloud-m2"
    ],
    "subtopicIds": [
      "cloud-m2-os-virtualization"
    ],
    "topic": "Virtualization",
    "subtopic": "OS Virtualization",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Linux cgroups** in Virtualization?",
    "options": [
      {
        "id": "opt-01",
        "text": "Limits, accounts for, and prioritizes CPU, RAM, and I/O per container",
        "explanation": "Correct definition of Linux cgroups."
      },
      {
        "id": "opt-02",
        "text": "Flagship IaaS virtual machine services from Microsoft and Google",
        "explanation": "Incorrect. Refers to 'Azure VMs & GCP Compute Engine' (Cloud Vendors): Deploy Linux/Windows servers across global regions."
      },
      {
        "id": "opt-03",
        "text": "Isolates PID, network, mount, hostname, IPC, and user views per container",
        "explanation": "Incorrect. Refers to 'Linux Namespaces' (Virtualization): Makes each container feel like an isolated host."
      },
      {
        "id": "opt-04",
        "text": "Gradually replaces old Pods with new ones maintaining zero downtime",
        "explanation": "Incorrect. Refers to 'Rolling Update' (Kubernetes): Default Kubernetes Deployment update strategy."
      },
      {
        "id": "opt-05",
        "text": "Central identity service handling auth, tokens, roles, and service catalog",
        "explanation": "Incorrect. Refers to 'OpenStack Keystone' (OpenStack): Authorizes every API call across OpenStack services."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Linux cgroups (Virtualization): Limits, accounts for, and prioritizes CPU, RAM, and I/O per container Practical use: Stops one runaway container from starving the host.",
    "example": "Stops one runaway container from starving the host",
    "examTrap": "Do not confuse cgroups with namespaces",
    "keyTakeaway": "Linux cgroups: Limits, accounts for, and prioritizes CPU, RAM, and I/O per container",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 2 & 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q033",
    "subjectId": "cloud",
    "moduleId": "cloud-m2",
    "topicIds": [
      "cloud-m2"
    ],
    "subtopicIds": [
      "cloud-m2-snapshots"
    ],
    "topic": "Virtualization",
    "subtopic": "Snapshots",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **VM Snapshot** in Virtualization?",
    "options": [
      {
        "id": "opt-01",
        "text": "Emulates hardware completely so unmodified guest OSes run in isolated VMs",
        "explanation": "Incorrect. Refers to 'Full Virtualization' (Virtualization): Run stock Ubuntu or Windows Server guests safely."
      },
      {
        "id": "opt-02",
        "text": "Assigns newly created unscheduled Pods to suitable worker nodes",
        "explanation": "Incorrect. Refers to 'kube-scheduler' (Kubernetes): Matches CPU/RAM requests, affinity, and taints."
      },
      {
        "id": "opt-03",
        "text": "Point-in-time capture of a VM disk state for quick rollback",
        "explanation": "Correct definition of VM Snapshot."
      },
      {
        "id": "opt-04",
        "text": "COPY copies files plainly; ADD also extracts local tars and fetches URLs",
        "explanation": "Incorrect. Refers to 'COPY vs ADD' (Docker): Prefer COPY for predictable transparent builds."
      },
      {
        "id": "opt-05",
        "text": "Limits, accounts for, and prioritizes CPU, RAM, and I/O per container",
        "explanation": "Incorrect. Refers to 'Linux cgroups' (Virtualization): Stops one runaway container from starving the host."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "VM Snapshot (Virtualization): Point-in-time capture of a VM disk state for quick rollback Practical use: Take before risky OS upgrades or kernel patching.",
    "example": "Take before risky OS upgrades or kernel patching",
    "examTrap": "Snapshots are NOT off-site backups",
    "keyTakeaway": "VM Snapshot: Point-in-time capture of a VM disk state for quick rollback",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q034",
    "subjectId": "cloud",
    "moduleId": "cloud-m2",
    "topicIds": [
      "cloud-m2"
    ],
    "subtopicIds": [
      "cloud-m2-provisioning"
    ],
    "topic": "Virtualization",
    "subtopic": "Provisioning",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Overcommitment** in Virtualization?",
    "options": [
      {
        "id": "opt-01",
        "text": "Multi-tenant dynamic assignment of physical compute/storage across customers",
        "explanation": "Incorrect. Refers to 'Resource Pooling' (Cloud Fundamentals): Maximizes utilization with tenant isolation."
      },
      {
        "id": "opt-02",
        "text": "Allocating more total vCPUs/RAM to VMs than physically installed",
        "explanation": "Correct definition of Overcommitment."
      },
      {
        "id": "opt-03",
        "text": "Provision compute/storage automatically without human provider intervention",
        "explanation": "Incorrect. Refers to 'On-Demand Self-Service' (Cloud Fundamentals): Spin up VMs or buckets in seconds via console/API."
      },
      {
        "id": "opt-04",
        "text": "Cloud-hosted persistent storage billed by capacity and tier",
        "explanation": "Incorrect. Refers to 'Storage as a Service (StaaS)' (Service Models): Off-site backups, RAID volumes, and archives."
      },
      {
        "id": "opt-05",
        "text": "Limits, accounts for, and prioritizes CPU, RAM, and I/O per container",
        "explanation": "Incorrect. Refers to 'Linux cgroups' (Virtualization): Stops one runaway container from starving the host."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Overcommitment (Virtualization): Allocating more total vCPUs/RAM to VMs than physically installed Practical use: Boosts density when VMs are mostly idle.",
    "example": "Boosts density when VMs are mostly idle",
    "examTrap": "Heavy memory overcommit causes thrashing",
    "keyTakeaway": "Overcommitment: Allocating more total vCPUs/RAM to VMs than physically installed",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q035",
    "subjectId": "cloud",
    "moduleId": "cloud-m2",
    "topicIds": [
      "cloud-m2"
    ],
    "subtopicIds": [
      "cloud-m2-challenges"
    ],
    "topic": "Virtualization",
    "subtopic": "Challenges",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **VM Sprawl** in Virtualization?",
    "options": [
      {
        "id": "opt-01",
        "text": "Flagship IaaS virtual machine services from Microsoft and Google",
        "explanation": "Incorrect. Refers to 'Azure VMs & GCP Compute Engine' (Cloud Vendors): Deploy Linux/Windows servers across global regions."
      },
      {
        "id": "opt-02",
        "text": "Uncontrolled growth of forgotten, idle, or unpatched VMs",
        "explanation": "Correct definition of VM Sprawl."
      },
      {
        "id": "opt-03",
        "text": "Persistent storage mounted outside a container's ephemeral layer",
        "explanation": "Incorrect. Refers to 'Docker Volume' (Docker): Preserves database files across restarts/deletes."
      },
      {
        "id": "opt-04",
        "text": "Scale compute outward or inward quickly to match fluctuating demand",
        "explanation": "Incorrect. Refers to 'Rapid Elasticity' (Cloud Fundamentals): Auto-scale web servers during traffic spikes."
      },
      {
        "id": "opt-05",
        "text": "Point-in-time capture of a VM disk state for quick rollback",
        "explanation": "Incorrect. Refers to 'VM Snapshot' (Virtualization): Take before risky OS upgrades or kernel patching."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "VM Sprawl (Virtualization): Uncontrolled growth of forgotten, idle, or unpatched VMs Practical use: Wastes budget and widens attack surface.",
    "example": "Wastes budget and widens attack surface",
    "examTrap": "Prevented via quotas, tagging, and cleanup",
    "keyTakeaway": "VM Sprawl: Uncontrolled growth of forgotten, idle, or unpatched VMs",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q036",
    "subjectId": "cloud",
    "moduleId": "cloud-m3",
    "topicIds": [
      "cloud-m3"
    ],
    "subtopicIds": [
      "cloud-m3-compute"
    ],
    "topic": "OpenStack",
    "subtopic": "Compute",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **OpenStack Nova** in OpenStack?",
    "options": [
      {
        "id": "opt-01",
        "text": "Assigns newly created unscheduled Pods to suitable worker nodes",
        "explanation": "Incorrect. Refers to 'kube-scheduler' (Kubernetes): Matches CPU/RAM requests, affinity, and taints."
      },
      {
        "id": "opt-02",
        "text": "Persistent storage mounted outside a container's ephemeral layer",
        "explanation": "Incorrect. Refers to 'Docker Volume' (Docker): Preserves database files across restarts/deletes."
      },
      {
        "id": "opt-03",
        "text": "Multi-tenant dynamic assignment of physical compute/storage across customers",
        "explanation": "Incorrect. Refers to 'Resource Pooling' (Cloud Fundamentals): Maximizes utilization with tenant isolation."
      },
      {
        "id": "opt-04",
        "text": "Core compute service managing VM lifecycle (launch, pause, migrate, terminate)",
        "explanation": "Correct definition of OpenStack Nova."
      },
      {
        "id": "opt-05",
        "text": "Elastic Compute Cloud (VMs) and Simple Storage Service (object storage)",
        "explanation": "Incorrect. Refers to 'AWS EC2 & S3' (Cloud Vendors): Core IaaS blocks for apps and backups."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "OpenStack Nova (OpenStack): Core compute service managing VM lifecycle (launch, pause, migrate, terminate) Practical use: Schedules VMs onto healthy hypervisor nodes.",
    "example": "Schedules VMs onto healthy hypervisor nodes",
    "examTrap": "Nova manages compute; Neutron handles networking",
    "keyTakeaway": "OpenStack Nova: Core compute service managing VM lifecycle (launch, pause, migrate, terminate)",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q037",
    "subjectId": "cloud",
    "moduleId": "cloud-m3",
    "topicIds": [
      "cloud-m3"
    ],
    "subtopicIds": [
      "cloud-m3-images"
    ],
    "topic": "OpenStack",
    "subtopic": "Images",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **OpenStack Glance** in OpenStack?",
    "options": [
      {
        "id": "opt-01",
        "text": "Maintains iptables/IPVS rules on each node for Service traffic routing",
        "explanation": "Incorrect. Refers to 'kube-proxy' (Kubernetes): Forwards Service virtual IP traffic to healthy Pods."
      },
      {
        "id": "opt-02",
        "text": "Image registry storing and serving VM OS disk templates",
        "explanation": "Correct definition of OpenStack Glance."
      },
      {
        "id": "opt-03",
        "text": "Elastic Compute Cloud (VMs) and Simple Storage Service (object storage)",
        "explanation": "Incorrect. Refers to 'AWS EC2 & S3' (Cloud Vendors): Core IaaS blocks for apps and backups."
      },
      {
        "id": "opt-04",
        "text": "Auto-scales Pod replica count using CPU/memory or custom metrics",
        "explanation": "Incorrect. Refers to 'Horizontal Pod Autoscaler (HPA)' (Kubernetes): Handles traffic spikes and scales down when idle."
      },
      {
        "id": "opt-05",
        "text": "Runs an interactive shell inside an ALREADY running container",
        "explanation": "Incorrect. Refers to 'docker exec -it' (Docker): Inspect live app with docker exec -it web bash."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "OpenStack Glance (OpenStack): Image registry storing and serving VM OS disk templates Practical use: Provides Ubuntu 22.04 base images for VM launch.",
    "example": "Provides Ubuntu 22.04 base images for VM launch",
    "examTrap": "Glance stores templates, not running VMs",
    "keyTakeaway": "OpenStack Glance: Image registry storing and serving VM OS disk templates",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q038",
    "subjectId": "cloud",
    "moduleId": "cloud-m3",
    "topicIds": [
      "cloud-m3"
    ],
    "subtopicIds": [
      "cloud-m3-networking"
    ],
    "topic": "OpenStack",
    "subtopic": "Networking",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **OpenStack Neutron** in OpenStack?",
    "options": [
      {
        "id": "opt-01",
        "text": "Provider secures 'of the cloud'; customer secures 'in the cloud' (data/IAM/OS)",
        "explanation": "Incorrect. Refers to 'Shared Responsibility Model' (Operations): Clarifies who patches guest OS and configures firewalls."
      },
      {
        "id": "opt-02",
        "text": "SDN service providing virtual networks, subnets, routers, and floating IPs",
        "explanation": "Correct definition of OpenStack Neutron."
      },
      {
        "id": "opt-03",
        "text": "Image registry storing and serving VM OS disk templates",
        "explanation": "Incorrect. Refers to 'OpenStack Glance' (OpenStack): Provides Ubuntu 22.04 base images for VM launch."
      },
      {
        "id": "opt-04",
        "text": "Fetches stdout/stderr streams of a container's main process",
        "explanation": "Incorrect. Refers to 'docker logs' (Docker): First diagnostic command for crashed containers."
      },
      {
        "id": "opt-05",
        "text": "Readiness controls Service traffic routing; Liveness restarts stuck containers",
        "explanation": "Incorrect. Refers to 'Readiness vs Liveness Probe' (Kubernetes): Prevents routing to warming-up or deadlocked apps."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "OpenStack Neutron (OpenStack): SDN service providing virtual networks, subnets, routers, and floating IPs Practical use: Connects private tenant networks externally.",
    "example": "Connects private tenant networks externally",
    "examTrap": "Attach Floating IP for external SSH access",
    "keyTakeaway": "OpenStack Neutron: SDN service providing virtual networks, subnets, routers, and floating IPs",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q039",
    "subjectId": "cloud",
    "moduleId": "cloud-m3",
    "topicIds": [
      "cloud-m3"
    ],
    "subtopicIds": [
      "cloud-m3-storage"
    ],
    "topic": "OpenStack",
    "subtopic": "Storage",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **OpenStack Cinder** in OpenStack?",
    "options": [
      {
        "id": "opt-01",
        "text": "Limits, accounts for, and prioritizes CPU, RAM, and I/O per container",
        "explanation": "Incorrect. Refers to 'Linux cgroups' (Virtualization): Stops one runaway container from starving the host."
      },
      {
        "id": "opt-02",
        "text": "Read-only stacked filesystem layers cached for reuse",
        "explanation": "Incorrect. Refers to 'Docker Image Layers' (Docker): Speeds rebuilds when only app code changes."
      },
      {
        "id": "opt-03",
        "text": "Lists files/folders excluded from Docker build context",
        "explanation": "Incorrect. Refers to '.dockerignore' (Docker): Shrinks build transfer and keeps secrets out of images."
      },
      {
        "id": "opt-04",
        "text": "Node agent ensuring containers in assigned PodSpecs run healthily",
        "explanation": "Incorrect. Refers to 'kubelet' (Kubernetes): Reports node and Pod health to control plane."
      },
      {
        "id": "opt-05",
        "text": "Persistent block storage attaching virtual volumes to VM instances",
        "explanation": "Correct definition of OpenStack Cinder."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "OpenStack Cinder (OpenStack): Persistent block storage attaching virtual volumes to VM instances Practical use: Retains DB files even after VM termination.",
    "example": "Retains DB files even after VM termination",
    "examTrap": "Ephemeral root disks vanish when VM is deleted",
    "keyTakeaway": "OpenStack Cinder: Persistent block storage attaching virtual volumes to VM instances",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q040",
    "subjectId": "cloud",
    "moduleId": "cloud-m3",
    "topicIds": [
      "cloud-m3"
    ],
    "subtopicIds": [
      "cloud-m3-identity"
    ],
    "topic": "OpenStack",
    "subtopic": "Identity",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **OpenStack Keystone** in OpenStack?",
    "options": [
      {
        "id": "opt-01",
        "text": "Uncontrolled growth of forgotten, idle, or unpatched VMs",
        "explanation": "Incorrect. Refers to 'VM Sprawl' (Virtualization): Wastes budget and widens attack surface."
      },
      {
        "id": "opt-02",
        "text": "Auto-scales Pod replica count using CPU/memory or custom metrics",
        "explanation": "Incorrect. Refers to 'Horizontal Pod Autoscaler (HPA)' (Kubernetes): Handles traffic spikes and scales down when idle."
      },
      {
        "id": "opt-03",
        "text": "Central identity service handling auth, tokens, roles, and service catalog",
        "explanation": "Correct definition of OpenStack Keystone."
      },
      {
        "id": "opt-04",
        "text": "Central REST gateway validating all Kubernetes API and kubectl requests",
        "explanation": "Incorrect. Refers to 'kube-apiserver' (Kubernetes): Only component communicating directly with etcd."
      },
      {
        "id": "opt-05",
        "text": "Elastic Compute Cloud (VMs) and Simple Storage Service (object storage)",
        "explanation": "Incorrect. Refers to 'AWS EC2 & S3' (Cloud Vendors): Core IaaS blocks for apps and backups."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "OpenStack Keystone (OpenStack): Central identity service handling auth, tokens, roles, and service catalog Practical use: Authorizes every API call across OpenStack services.",
    "example": "Authorizes every API call across OpenStack services",
    "examTrap": "CLI/Horizon calls fail without a Keystone token",
    "keyTakeaway": "OpenStack Keystone: Central identity service handling auth, tokens, roles, and service catalog",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q041",
    "subjectId": "cloud",
    "moduleId": "cloud-m3",
    "topicIds": [
      "cloud-m3"
    ],
    "subtopicIds": [
      "cloud-m3-access"
    ],
    "topic": "OpenStack",
    "subtopic": "Access",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **SSH Key Pair** in OpenStack?",
    "options": [
      {
        "id": "opt-01",
        "text": "Public/private key pair injected at VM launch for passwordless login",
        "explanation": "Correct definition of SSH Key Pair."
      },
      {
        "id": "opt-02",
        "text": "Multi-tenant dynamic assignment of physical compute/storage across customers",
        "explanation": "Incorrect. Refers to 'Resource Pooling' (Cloud Fundamentals): Maximizes utilization with tenant isolation."
      },
      {
        "id": "opt-03",
        "text": "Multi-tenant infrastructure operated by a third-party provider",
        "explanation": "Incorrect. Refers to 'Public Cloud' (Deployment Models): Low upfront cost and massive global scale."
      },
      {
        "id": "opt-04",
        "text": "Assigns newly created unscheduled Pods to suitable worker nodes",
        "explanation": "Incorrect. Refers to 'kube-scheduler' (Kubernetes): Matches CPU/RAM requests, affinity, and taints."
      },
      {
        "id": "opt-05",
        "text": "Publicly routable IP mapped via NAT to a VM's private tenant IP",
        "explanation": "Incorrect. Refers to 'Floating IP' (OpenStack): Enables external SSH/HTTP access to tenant VMs."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "SSH Key Pair (OpenStack): Public/private key pair injected at VM launch for passwordless login Practical use: Login via ssh -i key.pem ubuntu@<ip>.",
    "example": "Login via ssh -i key.pem ubuntu@<ip>",
    "examTrap": "Protect private key with chmod 400",
    "keyTakeaway": "SSH Key Pair: Public/private key pair injected at VM launch for passwordless login",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q042",
    "subjectId": "cloud",
    "moduleId": "cloud-m3",
    "topicIds": [
      "cloud-m3"
    ],
    "subtopicIds": [
      "cloud-m3-ip-addressing"
    ],
    "topic": "OpenStack",
    "subtopic": "IP Addressing",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Floating IP** in OpenStack?",
    "options": [
      {
        "id": "opt-01",
        "text": "Modified guest OS communicates with hypervisor via efficient hypercalls (VirtIO)",
        "explanation": "Incorrect. Refers to 'Paravirtualization' (Virtualization): Boosts disk and network I/O inside VMs."
      },
      {
        "id": "opt-02",
        "text": "Core compute service managing VM lifecycle (launch, pause, migrate, terminate)",
        "explanation": "Incorrect. Refers to 'OpenStack Nova' (OpenStack): Schedules VMs onto healthy hypervisor nodes."
      },
      {
        "id": "opt-03",
        "text": "Central identity service handling auth, tokens, roles, and service catalog",
        "explanation": "Incorrect. Refers to 'OpenStack Keystone' (OpenStack): Authorizes every API call across OpenStack services."
      },
      {
        "id": "opt-04",
        "text": "Publicly routable IP mapped via NAT to a VM's private tenant IP",
        "explanation": "Correct definition of Floating IP."
      },
      {
        "id": "opt-05",
        "text": "RAID 0 stripes for speed (zero redundancy); RAID 1 mirrors for fault tolerance",
        "explanation": "Incorrect. Refers to 'RAID 0 vs RAID 1' (Storage): Use RAID 1 for OS/configs; RAID 0 for scratch."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Floating IP (OpenStack): Publicly routable IP mapped via NAT to a VM's private tenant IP Practical use: Enables external SSH/HTTP access to tenant VMs.",
    "example": "Enables external SSH/HTTP access to tenant VMs",
    "examTrap": "Does not alter the VM's internal interface IP",
    "keyTakeaway": "Floating IP: Publicly routable IP mapped via NAT to a VM's private tenant IP",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q043",
    "subjectId": "cloud",
    "moduleId": "cloud-m4",
    "topicIds": [
      "cloud-m4"
    ],
    "subtopicIds": [
      "cloud-m4-paas"
    ],
    "topic": "Service Models",
    "subtopic": "PaaS",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Platform as a Service (PaaS)** in Service Models?",
    "options": [
      {
        "id": "opt-01",
        "text": "Fetches stdout/stderr streams of a container's main process",
        "explanation": "Incorrect. Refers to 'docker logs' (Docker): First diagnostic command for crashed containers."
      },
      {
        "id": "opt-02",
        "text": "Persistent storage mounted outside a container's ephemeral layer",
        "explanation": "Incorrect. Refers to 'Docker Volume' (Docker): Preserves database files across restarts/deletes."
      },
      {
        "id": "opt-03",
        "text": "COPY copies files plainly; ADD also extracts local tars and fetches URLs",
        "explanation": "Incorrect. Refers to 'COPY vs ADD' (Docker): Prefer COPY for predictable transparent builds."
      },
      {
        "id": "opt-04",
        "text": "Stripes with distributed parity across 3+ disks, surviving 1 disk failure",
        "explanation": "Incorrect. Refers to 'RAID 5' (Storage): Balances efficiency, read speed, and redundancy."
      },
      {
        "id": "opt-05",
        "text": "Managed OS, runtime, middleware, and scaling so devs only deploy code",
        "explanation": "Correct definition of Platform as a Service (PaaS)."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Platform as a Service (PaaS) (Service Models): Managed OS, runtime, middleware, and scaling so devs only deploy code Practical use: Examples: App Engine, Azure App Service, Heroku.",
    "example": "Examples: App Engine, Azure App Service, Heroku",
    "examTrap": "Less low-level OS kernel control",
    "keyTakeaway": "Platform as a Service (PaaS): Managed OS, runtime, middleware, and scaling so devs only deploy code",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q044",
    "subjectId": "cloud",
    "moduleId": "cloud-m4",
    "topicIds": [
      "cloud-m4"
    ],
    "subtopicIds": [
      "cloud-m4-staas"
    ],
    "topic": "Service Models",
    "subtopic": "StaaS",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Storage as a Service (StaaS)** in Service Models?",
    "options": [
      {
        "id": "opt-01",
        "text": "COPY copies files plainly; ADD also extracts local tars and fetches URLs",
        "explanation": "Incorrect. Refers to 'COPY vs ADD' (Docker): Prefer COPY for predictable transparent builds."
      },
      {
        "id": "opt-02",
        "text": "Node agent ensuring containers in assigned PodSpecs run healthily",
        "explanation": "Incorrect. Refers to 'kubelet' (Kubernetes): Reports node and Pod health to control plane."
      },
      {
        "id": "opt-03",
        "text": "Cloud-hosted persistent storage billed by capacity and tier",
        "explanation": "Correct definition of Storage as a Service (StaaS)."
      },
      {
        "id": "opt-04",
        "text": "Persistent storage mounted outside a container's ephemeral layer",
        "explanation": "Incorrect. Refers to 'Docker Volume' (Docker): Preserves database files across restarts/deletes."
      },
      {
        "id": "opt-05",
        "text": "Open-source Type 1 virtualization built into Linux kernel using VT-x/AMD-V",
        "explanation": "Incorrect. Refers to 'KVM' (Virtualization): Default hypervisor behind most OpenStack clouds."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Storage as a Service (StaaS) (Service Models): Cloud-hosted persistent storage billed by capacity and tier Practical use: Off-site backups, RAID volumes, and archives.",
    "example": "Off-site backups, RAID volumes, and archives",
    "examTrap": "RAID protects against disk failure, NOT accidental delete",
    "keyTakeaway": "Storage as a Service (StaaS): Cloud-hosted persistent storage billed by capacity and tier",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q045",
    "subjectId": "cloud",
    "moduleId": "cloud-m4",
    "topicIds": [
      "cloud-m4"
    ],
    "subtopicIds": [
      "cloud-m4-raid"
    ],
    "topic": "Storage",
    "subtopic": "RAID",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **RAID 0 vs RAID 1** in Storage?",
    "options": [
      {
        "id": "opt-01",
        "text": "Background service building images and managing containers/networks/volumes",
        "explanation": "Incorrect. Refers to 'Docker Daemon (dockerd)' (Docker): Listens for CLI requests from docker client."
      },
      {
        "id": "opt-02",
        "text": "Central REST gateway validating all Kubernetes API and kubectl requests",
        "explanation": "Incorrect. Refers to 'kube-apiserver' (Kubernetes): Only component communicating directly with etcd."
      },
      {
        "id": "opt-03",
        "text": "Multi-tenant infrastructure operated by a third-party provider",
        "explanation": "Incorrect. Refers to 'Public Cloud' (Deployment Models): Low upfront cost and massive global scale."
      },
      {
        "id": "opt-04",
        "text": "RAID 0 stripes for speed (zero redundancy); RAID 1 mirrors for fault tolerance",
        "explanation": "Correct definition of RAID 0 vs RAID 1."
      },
      {
        "id": "opt-05",
        "text": "Lists files/folders excluded from Docker build context",
        "explanation": "Incorrect. Refers to '.dockerignore' (Docker): Shrinks build transfer and keeps secrets out of images."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "RAID 0 vs RAID 1 (Storage): RAID 0 stripes for speed (zero redundancy); RAID 1 mirrors for fault tolerance Practical use: Use RAID 1 for OS/configs; RAID 0 for scratch.",
    "example": "Use RAID 1 for OS/configs; RAID 0 for scratch",
    "examTrap": "One failed disk kills all RAID 0 data",
    "keyTakeaway": "RAID 0 vs RAID 1: RAID 0 stripes for speed (zero redundancy); RAID 1 mirrors for fault tolerance",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q046",
    "subjectId": "cloud",
    "moduleId": "cloud-m4",
    "topicIds": [
      "cloud-m4"
    ],
    "subtopicIds": [
      "cloud-m4-raid"
    ],
    "topic": "Storage",
    "subtopic": "RAID",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **RAID 5** in Storage?",
    "options": [
      {
        "id": "opt-01",
        "text": "Publicly routable IP mapped via NAT to a VM's private tenant IP",
        "explanation": "Incorrect. Refers to 'Floating IP' (OpenStack): Enables external SSH/HTTP access to tenant VMs."
      },
      {
        "id": "opt-02",
        "text": "Read-only stacked filesystem layers cached for reuse",
        "explanation": "Incorrect. Refers to 'Docker Image Layers' (Docker): Speeds rebuilds when only app code changes."
      },
      {
        "id": "opt-03",
        "text": "Stripes with distributed parity across 3+ disks, surviving 1 disk failure",
        "explanation": "Correct definition of RAID 5."
      },
      {
        "id": "opt-04",
        "text": "Auto-scales Pod replica count using CPU/memory or custom metrics",
        "explanation": "Incorrect. Refers to 'Horizontal Pod Autoscaler (HPA)' (Kubernetes): Handles traffic spikes and scales down when idle."
      },
      {
        "id": "opt-05",
        "text": "Core compute service managing VM lifecycle (launch, pause, migrate, terminate)",
        "explanation": "Incorrect. Refers to 'OpenStack Nova' (OpenStack): Schedules VMs onto healthy hypervisor nodes."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "RAID 5 (Storage): Stripes with distributed parity across 3+ disks, surviving 1 disk failure Practical use: Balances efficiency, read speed, and redundancy.",
    "example": "Balances efficiency, read speed, and redundancy",
    "examTrap": "Second disk failure during rebuild loses data",
    "keyTakeaway": "RAID 5: Stripes with distributed parity across 3+ disks, surviving 1 disk failure",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q047",
    "subjectId": "cloud",
    "moduleId": "cloud-m4",
    "topicIds": [
      "cloud-m4"
    ],
    "subtopicIds": [
      "cloud-m4-private-cloud"
    ],
    "topic": "Deployment Models",
    "subtopic": "Private Cloud",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Private Cloud** in Deployment Models?",
    "options": [
      {
        "id": "opt-01",
        "text": "Maintains iptables/IPVS rules on each node for Service traffic routing",
        "explanation": "Incorrect. Refers to 'kube-proxy' (Kubernetes): Forwards Service virtual IP traffic to healthy Pods."
      },
      {
        "id": "opt-02",
        "text": "Infrastructure dedicated to a single organization",
        "explanation": "Correct definition of Private Cloud."
      },
      {
        "id": "opt-03",
        "text": "Image registry storing and serving VM OS disk templates",
        "explanation": "Incorrect. Refers to 'OpenStack Glance' (OpenStack): Provides Ubuntu 22.04 base images for VM launch."
      },
      {
        "id": "opt-04",
        "text": "Distributed consistent key-value store persisting cluster desired state",
        "explanation": "Incorrect. Refers to 'etcd' (Kubernetes): Back up regularly for disaster recovery."
      },
      {
        "id": "opt-05",
        "text": "Cloud-hosted persistent storage billed by capacity and tier",
        "explanation": "Incorrect. Refers to 'Storage as a Service (StaaS)' (Service Models): Off-site backups, RAID volumes, and archives."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Private Cloud (Deployment Models): Infrastructure dedicated to a single organization Practical use: Meets strict compliance and data sovereignty needs.",
    "example": "Meets strict compliance and data sovereignty needs",
    "examTrap": "Higher upfront management than public cloud",
    "keyTakeaway": "Private Cloud: Infrastructure dedicated to a single organization",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q048",
    "subjectId": "cloud",
    "moduleId": "cloud-m4",
    "topicIds": [
      "cloud-m4"
    ],
    "subtopicIds": [
      "cloud-m4-public-cloud"
    ],
    "topic": "Deployment Models",
    "subtopic": "Public Cloud",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Public Cloud** in Deployment Models?",
    "options": [
      {
        "id": "opt-01",
        "text": "Stores non-sensitive configuration key-value pairs decoupled from images",
        "explanation": "Incorrect. Refers to 'ConfigMap' (Kubernetes): Inject settings as env vars or files without rebuild."
      },
      {
        "id": "opt-02",
        "text": "Scale compute outward or inward quickly to match fluctuating demand",
        "explanation": "Incorrect. Refers to 'Rapid Elasticity' (Cloud Fundamentals): Auto-scale web servers during traffic spikes."
      },
      {
        "id": "opt-03",
        "text": "Isolates PID, network, mount, hostname, IPC, and user views per container",
        "explanation": "Incorrect. Refers to 'Linux Namespaces' (Virtualization): Makes each container feel like an isolated host."
      },
      {
        "id": "opt-04",
        "text": "Contract defining guaranteed uptime (e.g., 99.9%) and remedies",
        "explanation": "Incorrect. Refers to 'SLA (Service Level Agreement)' (Operations): Sets reliability targets when selecting cloud vendors."
      },
      {
        "id": "opt-05",
        "text": "Multi-tenant infrastructure operated by a third-party provider",
        "explanation": "Correct definition of Public Cloud."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Public Cloud (Deployment Models): Multi-tenant infrastructure operated by a third-party provider Practical use: Low upfront cost and massive global scale.",
    "example": "Low upfront cost and massive global scale",
    "examTrap": "Requires careful IAM and security groups",
    "keyTakeaway": "Public Cloud: Multi-tenant infrastructure operated by a third-party provider",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q049",
    "subjectId": "cloud",
    "moduleId": "cloud-m4",
    "topicIds": [
      "cloud-m4"
    ],
    "subtopicIds": [
      "cloud-m4-security"
    ],
    "topic": "Operations",
    "subtopic": "Security",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Shared Responsibility Model** in Operations?",
    "options": [
      {
        "id": "opt-01",
        "text": "Point-in-time capture of a VM disk state for quick rollback",
        "explanation": "Incorrect. Refers to 'VM Snapshot' (Virtualization): Take before risky OS upgrades or kernel patching."
      },
      {
        "id": "opt-02",
        "text": "Emulates hardware completely so unmodified guest OSes run in isolated VMs",
        "explanation": "Incorrect. Refers to 'Full Virtualization' (Virtualization): Run stock Ubuntu or Windows Server guests safely."
      },
      {
        "id": "opt-03",
        "text": "Virtual partition isolating names, quotas, and RBAC for teams/envs",
        "explanation": "Incorrect. Refers to 'Namespace' (Kubernetes): Separate dev, staging, and prod in one cluster."
      },
      {
        "id": "opt-04",
        "text": "Provider secures 'of the cloud'; customer secures 'in the cloud' (data/IAM/OS)",
        "explanation": "Correct definition of Shared Responsibility Model."
      },
      {
        "id": "opt-05",
        "text": "Modified guest OS communicates with hypervisor via efficient hypercalls (VirtIO)",
        "explanation": "Incorrect. Refers to 'Paravirtualization' (Virtualization): Boosts disk and network I/O inside VMs."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Shared Responsibility Model (Operations): Provider secures 'of the cloud'; customer secures 'in the cloud' (data/IAM/OS) Practical use: Clarifies who patches guest OS and configures firewalls.",
    "example": "Clarifies who patches guest OS and configures firewalls",
    "examTrap": "Open S3 buckets are customer misconfigurations",
    "keyTakeaway": "Shared Responsibility Model: Provider secures 'of the cloud'; customer secures 'in the cloud' (data/IAM/OS)",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q050",
    "subjectId": "cloud",
    "moduleId": "cloud-m4",
    "topicIds": [
      "cloud-m4"
    ],
    "subtopicIds": [
      "cloud-m4-sla"
    ],
    "topic": "Operations",
    "subtopic": "SLA",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **SLA (Service Level Agreement)** in Operations?",
    "options": [
      {
        "id": "opt-01",
        "text": "Stores non-sensitive configuration key-value pairs decoupled from images",
        "explanation": "Incorrect. Refers to 'ConfigMap' (Kubernetes): Inject settings as env vars or files without rebuild."
      },
      {
        "id": "opt-02",
        "text": "Contract defining guaranteed uptime (e.g., 99.9%) and remedies",
        "explanation": "Correct definition of SLA (Service Level Agreement)."
      },
      {
        "id": "opt-03",
        "text": "Stripes with distributed parity across 3+ disks, surviving 1 disk failure",
        "explanation": "Incorrect. Refers to 'RAID 5' (Storage): Balances efficiency, read speed, and redundancy."
      },
      {
        "id": "opt-04",
        "text": "Central identity service handling auth, tokens, roles, and service catalog",
        "explanation": "Incorrect. Refers to 'OpenStack Keystone' (OpenStack): Authorizes every API call across OpenStack services."
      },
      {
        "id": "opt-05",
        "text": "Declaratively creates/updates cluster objects from a YAML manifest",
        "explanation": "Incorrect. Refers to 'kubectl apply -f' (Kubernetes): Standard reproducible GitOps deployment workflow."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "SLA (Service Level Agreement) (Operations): Contract defining guaranteed uptime (e.g., 99.9%) and remedies Practical use: Sets reliability targets when selecting cloud vendors.",
    "example": "Sets reliability targets when selecting cloud vendors",
    "examTrap": "99.9% uptime allows ~8.76 hrs downtime/year",
    "keyTakeaway": "SLA (Service Level Agreement): Contract defining guaranteed uptime (e.g., 99.9%) and remedies",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q051",
    "subjectId": "cloud",
    "moduleId": "cloud-m5",
    "topicIds": [
      "cloud-m5"
    ],
    "subtopicIds": [
      "cloud-m5-architecture"
    ],
    "topic": "Docker",
    "subtopic": "Architecture",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Docker Daemon (dockerd)** in Docker?",
    "options": [
      {
        "id": "opt-01",
        "text": "RAID 0 stripes for speed (zero redundancy); RAID 1 mirrors for fault tolerance",
        "explanation": "Incorrect. Refers to 'RAID 0 vs RAID 1' (Storage): Use RAID 1 for OS/configs; RAID 0 for scratch."
      },
      {
        "id": "opt-02",
        "text": "Background service building images and managing containers/networks/volumes",
        "explanation": "Correct definition of Docker Daemon (dockerd)."
      },
      {
        "id": "opt-03",
        "text": "Sets active working directory inside the image for subsequent steps",
        "explanation": "Incorrect. Refers to 'WORKDIR' (Docker): Avoids chained cd /app && commands."
      },
      {
        "id": "opt-04",
        "text": "Multi-tenant dynamic assignment of physical compute/storage across customers",
        "explanation": "Incorrect. Refers to 'Resource Pooling' (Cloud Fundamentals): Maximizes utilization with tenant isolation."
      },
      {
        "id": "opt-05",
        "text": "Node agent ensuring containers in assigned PodSpecs run healthily",
        "explanation": "Incorrect. Refers to 'kubelet' (Kubernetes): Reports node and Pod health to control plane."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Docker Daemon (dockerd) (Docker): Background service building images and managing containers/networks/volumes Practical use: Listens for CLI requests from docker client.",
    "example": "Listens for CLI requests from docker client",
    "examTrap": "Stopping dockerd halts container management",
    "keyTakeaway": "Docker Daemon (dockerd): Background service building images and managing containers/networks/volumes",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q052",
    "subjectId": "cloud",
    "moduleId": "cloud-m5",
    "topicIds": [
      "cloud-m5"
    ],
    "subtopicIds": [
      "cloud-m5-storage"
    ],
    "topic": "Docker",
    "subtopic": "Storage",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Docker Image Layers** in Docker?",
    "options": [
      {
        "id": "opt-01",
        "text": "COPY copies files plainly; ADD also extracts local tars and fetches URLs",
        "explanation": "Incorrect. Refers to 'COPY vs ADD' (Docker): Prefer COPY for predictable transparent builds."
      },
      {
        "id": "opt-02",
        "text": "Read-only stacked filesystem layers cached for reuse",
        "explanation": "Correct definition of Docker Image Layers."
      },
      {
        "id": "opt-03",
        "text": "Multi-tenant infrastructure operated by a third-party provider",
        "explanation": "Incorrect. Refers to 'Public Cloud' (Deployment Models): Low upfront cost and massive global scale."
      },
      {
        "id": "opt-04",
        "text": "Persistent block storage attaching virtual volumes to VM instances",
        "explanation": "Incorrect. Refers to 'OpenStack Cinder' (OpenStack): Retains DB files even after VM termination."
      },
      {
        "id": "opt-05",
        "text": "Image registry storing and serving VM OS disk templates",
        "explanation": "Incorrect. Refers to 'OpenStack Glance' (OpenStack): Provides Ubuntu 22.04 base images for VM launch."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Docker Image Layers (Docker): Read-only stacked filesystem layers cached for reuse Practical use: Speeds rebuilds when only app code changes.",
    "example": "Speeds rebuilds when only app code changes",
    "examTrap": "Put apt install BEFORE COPY . . for cache hits",
    "keyTakeaway": "Docker Image Layers: Read-only stacked filesystem layers cached for reuse",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q053",
    "subjectId": "cloud",
    "moduleId": "cloud-m5",
    "topicIds": [
      "cloud-m5"
    ],
    "subtopicIds": [
      "cloud-m5-storage"
    ],
    "topic": "Docker",
    "subtopic": "Storage",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Docker Volume** in Docker?",
    "options": [
      {
        "id": "opt-01",
        "text": "Allocating more total vCPUs/RAM to VMs than physically installed",
        "explanation": "Incorrect. Refers to 'Overcommitment' (Virtualization): Boosts density when VMs are mostly idle."
      },
      {
        "id": "opt-02",
        "text": "Persistent storage mounted outside a container's ephemeral layer",
        "explanation": "Correct definition of Docker Volume."
      },
      {
        "id": "opt-03",
        "text": "Image registry storing and serving VM OS disk templates",
        "explanation": "Incorrect. Refers to 'OpenStack Glance' (OpenStack): Provides Ubuntu 22.04 base images for VM launch."
      },
      {
        "id": "opt-04",
        "text": "Readiness controls Service traffic routing; Liveness restarts stuck containers",
        "explanation": "Incorrect. Refers to 'Readiness vs Liveness Probe' (Kubernetes): Prevents routing to warming-up or deadlocked apps."
      },
      {
        "id": "opt-05",
        "text": "Node agent ensuring containers in assigned PodSpecs run healthily",
        "explanation": "Incorrect. Refers to 'kubelet' (Kubernetes): Reports node and Pod health to control plane."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Docker Volume (Docker): Persistent storage mounted outside a container's ephemeral layer Practical use: Preserves database files across restarts/deletes.",
    "example": "Preserves database files across restarts/deletes",
    "examTrap": "Deleting container without volume wipes DB files",
    "keyTakeaway": "Docker Volume: Persistent storage mounted outside a container's ephemeral layer",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q054",
    "subjectId": "cloud",
    "moduleId": "cloud-m5",
    "topicIds": [
      "cloud-m5"
    ],
    "subtopicIds": [
      "cloud-m5-registry"
    ],
    "topic": "Docker",
    "subtopic": "Registry",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Docker Hub** in Docker?",
    "options": [
      {
        "id": "opt-01",
        "text": "Persistent block storage attaching virtual volumes to VM instances",
        "explanation": "Incorrect. Refers to 'OpenStack Cinder' (OpenStack): Retains DB files even after VM termination."
      },
      {
        "id": "opt-02",
        "text": "Public container image registry hosting official base images",
        "explanation": "Correct definition of Docker Hub."
      },
      {
        "id": "opt-03",
        "text": "Point-in-time capture of a VM disk state for quick rollback",
        "explanation": "Incorrect. Refers to 'VM Snapshot' (Virtualization): Take before risky OS upgrades or kernel patching."
      },
      {
        "id": "opt-04",
        "text": "Scale compute outward or inward quickly to match fluctuating demand",
        "explanation": "Incorrect. Refers to 'Rapid Elasticity' (Cloud Fundamentals): Auto-scale web servers during traffic spikes."
      },
      {
        "id": "opt-05",
        "text": "Distributed consistent key-value store persisting cluster desired state",
        "explanation": "Incorrect. Refers to 'etcd' (Kubernetes): Back up regularly for disaster recovery."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Docker Hub (Docker): Public container image registry hosting official base images Practical use: Used by docker pull nginx / python.",
    "example": "Used by docker pull nginx / python",
    "examTrap": "Pin exact tags instead of relying on latest",
    "keyTakeaway": "Docker Hub: Public container image registry hosting official base images",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q055",
    "subjectId": "cloud",
    "moduleId": "cloud-m5",
    "topicIds": [
      "cloud-m5"
    ],
    "subtopicIds": [
      "cloud-m5-cli"
    ],
    "topic": "Docker",
    "subtopic": "CLI",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **docker exec -it** in Docker?",
    "options": [
      {
        "id": "opt-01",
        "text": "Scale compute outward or inward quickly to match fluctuating demand",
        "explanation": "Incorrect. Refers to 'Rapid Elasticity' (Cloud Fundamentals): Auto-scale web servers during traffic spikes."
      },
      {
        "id": "opt-02",
        "text": "Managed OS, runtime, middleware, and scaling so devs only deploy code",
        "explanation": "Incorrect. Refers to 'Platform as a Service (PaaS)' (Service Models): Examples: App Engine, Azure App Service, Heroku."
      },
      {
        "id": "opt-03",
        "text": "Runs an interactive shell inside an ALREADY running container",
        "explanation": "Correct definition of docker exec -it."
      },
      {
        "id": "opt-04",
        "text": "Allocating more total vCPUs/RAM to VMs than physically installed",
        "explanation": "Incorrect. Refers to 'Overcommitment' (Virtualization): Boosts density when VMs are mostly idle."
      },
      {
        "id": "opt-05",
        "text": "Fetches stdout/stderr streams of a container's main process",
        "explanation": "Incorrect. Refers to 'docker logs' (Docker): First diagnostic command for crashed containers."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "docker exec -it (Docker): Runs an interactive shell inside an ALREADY running container Practical use: Inspect live app with docker exec -it web bash.",
    "example": "Inspect live app with docker exec -it web bash",
    "examTrap": "docker exec enters running; docker run starts new",
    "keyTakeaway": "docker exec -it: Runs an interactive shell inside an ALREADY running container",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q056",
    "subjectId": "cloud",
    "moduleId": "cloud-m5",
    "topicIds": [
      "cloud-m5"
    ],
    "subtopicIds": [
      "cloud-m5-cli"
    ],
    "topic": "Docker",
    "subtopic": "CLI",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **docker logs** in Docker?",
    "options": [
      {
        "id": "opt-01",
        "text": "Point-in-time capture of a VM disk state for quick rollback",
        "explanation": "Incorrect. Refers to 'VM Snapshot' (Virtualization): Take before risky OS upgrades or kernel patching."
      },
      {
        "id": "opt-02",
        "text": "Publicly routable IP mapped via NAT to a VM's private tenant IP",
        "explanation": "Incorrect. Refers to 'Floating IP' (OpenStack): Enables external SSH/HTTP access to tenant VMs."
      },
      {
        "id": "opt-03",
        "text": "Fetches stdout/stderr streams of a container's main process",
        "explanation": "Correct definition of docker logs."
      },
      {
        "id": "opt-04",
        "text": "Central identity service handling auth, tokens, roles, and service catalog",
        "explanation": "Incorrect. Refers to 'OpenStack Keystone' (OpenStack): Authorizes every API call across OpenStack services."
      },
      {
        "id": "opt-05",
        "text": "Cloud-hosted persistent storage billed by capacity and tier",
        "explanation": "Incorrect. Refers to 'Storage as a Service (StaaS)' (Service Models): Off-site backups, RAID volumes, and archives."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "docker logs (Docker): Fetches stdout/stderr streams of a container's main process Practical use: First diagnostic command for crashed containers.",
    "example": "First diagnostic command for crashed containers",
    "examTrap": "Log to stdout/stderr instead of hidden files",
    "keyTakeaway": "docker logs: Fetches stdout/stderr streams of a container's main process",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q057",
    "subjectId": "cloud",
    "moduleId": "cloud-m5",
    "topicIds": [
      "cloud-m5"
    ],
    "subtopicIds": [
      "cloud-m5-dockerfile"
    ],
    "topic": "Docker",
    "subtopic": "Dockerfile",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **COPY vs ADD** in Docker?",
    "options": [
      {
        "id": "opt-01",
        "text": "COPY copies files plainly; ADD also extracts local tars and fetches URLs",
        "explanation": "Correct definition of COPY vs ADD."
      },
      {
        "id": "opt-02",
        "text": "Private virtual network connecting containers on the same host",
        "explanation": "Incorrect. Refers to 'Docker Bridge Network' (Docker): User-defined bridges give automatic DNS by name."
      },
      {
        "id": "opt-03",
        "text": "Declaratively creates/updates cluster objects from a YAML manifest",
        "explanation": "Incorrect. Refers to 'kubectl apply -f' (Kubernetes): Standard reproducible GitOps deployment workflow."
      },
      {
        "id": "opt-04",
        "text": "Cloud-hosted persistent storage billed by capacity and tier",
        "explanation": "Incorrect. Refers to 'Storage as a Service (StaaS)' (Service Models): Off-site backups, RAID volumes, and archives."
      },
      {
        "id": "opt-05",
        "text": "RAID 0 stripes for speed (zero redundancy); RAID 1 mirrors for fault tolerance",
        "explanation": "Incorrect. Refers to 'RAID 0 vs RAID 1' (Storage): Use RAID 1 for OS/configs; RAID 0 for scratch."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "COPY vs ADD (Docker): COPY copies files plainly; ADD also extracts local tars and fetches URLs Practical use: Prefer COPY for predictable transparent builds.",
    "example": "Prefer COPY for predictable transparent builds",
    "examTrap": "Avoid ADD unless auto-extraction is required",
    "keyTakeaway": "COPY vs ADD: COPY copies files plainly; ADD also extracts local tars and fetches URLs",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q058",
    "subjectId": "cloud",
    "moduleId": "cloud-m5",
    "topicIds": [
      "cloud-m5"
    ],
    "subtopicIds": [
      "cloud-m5-dockerfile"
    ],
    "topic": "Docker",
    "subtopic": "Dockerfile",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **WORKDIR** in Docker?",
    "options": [
      {
        "id": "opt-01",
        "text": "Runs an interactive shell inside an ALREADY running container",
        "explanation": "Incorrect. Refers to 'docker exec -it' (Docker): Inspect live app with docker exec -it web bash."
      },
      {
        "id": "opt-02",
        "text": "Shifts from upfront hardware purchases (CapEx) to variable pay-as-you-go (OpEx)",
        "explanation": "Incorrect. Refers to 'CapEx vs OpEx' (Cloud Fundamentals): Improves financial agility for startups and labs."
      },
      {
        "id": "opt-03",
        "text": "Gradually replaces old Pods with new ones maintaining zero downtime",
        "explanation": "Incorrect. Refers to 'Rolling Update' (Kubernetes): Default Kubernetes Deployment update strategy."
      },
      {
        "id": "opt-04",
        "text": "Point-in-time capture of a VM disk state for quick rollback",
        "explanation": "Incorrect. Refers to 'VM Snapshot' (Virtualization): Take before risky OS upgrades or kernel patching."
      },
      {
        "id": "opt-05",
        "text": "Sets active working directory inside the image for subsequent steps",
        "explanation": "Correct definition of WORKDIR."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "WORKDIR (Docker): Sets active working directory inside the image for subsequent steps Practical use: Avoids chained cd /app && commands.",
    "example": "Avoids chained cd /app && commands",
    "examTrap": "Creates directory automatically if missing",
    "keyTakeaway": "WORKDIR: Sets active working directory inside the image for subsequent steps",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q059",
    "subjectId": "cloud",
    "moduleId": "cloud-m5",
    "topicIds": [
      "cloud-m5"
    ],
    "subtopicIds": [
      "cloud-m5-networking"
    ],
    "topic": "Docker",
    "subtopic": "Networking",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Docker Bridge Network** in Docker?",
    "options": [
      {
        "id": "opt-01",
        "text": "Private virtual network connecting containers on the same host",
        "explanation": "Correct definition of Docker Bridge Network."
      },
      {
        "id": "opt-02",
        "text": "Meters resource usage (vCPU-hrs, GB, requests) for pay-per-use billing",
        "explanation": "Incorrect. Refers to 'Measured Service' (Cloud Fundamentals): Tracks exact monthly spend per team."
      },
      {
        "id": "opt-03",
        "text": "Stores non-sensitive configuration key-value pairs decoupled from images",
        "explanation": "Incorrect. Refers to 'ConfigMap' (Kubernetes): Inject settings as env vars or files without rebuild."
      },
      {
        "id": "opt-04",
        "text": "Limits, accounts for, and prioritizes CPU, RAM, and I/O per container",
        "explanation": "Incorrect. Refers to 'Linux cgroups' (Virtualization): Stops one runaway container from starving the host."
      },
      {
        "id": "opt-05",
        "text": "Node agent ensuring containers in assigned PodSpecs run healthily",
        "explanation": "Incorrect. Refers to 'kubelet' (Kubernetes): Reports node and Pod health to control plane."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Docker Bridge Network (Docker): Private virtual network connecting containers on the same host Practical use: User-defined bridges give automatic DNS by name.",
    "example": "User-defined bridges give automatic DNS by name",
    "examTrap": "Default bridge lacks automatic name resolution",
    "keyTakeaway": "Docker Bridge Network: Private virtual network connecting containers on the same host",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q060",
    "subjectId": "cloud",
    "moduleId": "cloud-m5",
    "topicIds": [
      "cloud-m5"
    ],
    "subtopicIds": [
      "cloud-m5-build"
    ],
    "topic": "Docker",
    "subtopic": "Build",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **.dockerignore** in Docker?",
    "options": [
      {
        "id": "opt-01",
        "text": "Read-only stacked filesystem layers cached for reuse",
        "explanation": "Incorrect. Refers to 'Docker Image Layers' (Docker): Speeds rebuilds when only app code changes."
      },
      {
        "id": "opt-02",
        "text": "Core compute service managing VM lifecycle (launch, pause, migrate, terminate)",
        "explanation": "Incorrect. Refers to 'OpenStack Nova' (OpenStack): Schedules VMs onto healthy hypervisor nodes."
      },
      {
        "id": "opt-03",
        "text": "Shifts from upfront hardware purchases (CapEx) to variable pay-as-you-go (OpEx)",
        "explanation": "Incorrect. Refers to 'CapEx vs OpEx' (Cloud Fundamentals): Improves financial agility for startups and labs."
      },
      {
        "id": "opt-04",
        "text": "Provision compute/storage automatically without human provider intervention",
        "explanation": "Incorrect. Refers to 'On-Demand Self-Service' (Cloud Fundamentals): Spin up VMs or buckets in seconds via console/API."
      },
      {
        "id": "opt-05",
        "text": "Lists files/folders excluded from Docker build context",
        "explanation": "Correct definition of .dockerignore."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": ".dockerignore (Docker): Lists files/folders excluded from Docker build context Practical use: Shrinks build transfer and keeps secrets out of images.",
    "example": "Shrinks build transfer and keeps secrets out of images",
    "examTrap": "Never COPY .env or private keys into layers",
    "keyTakeaway": ".dockerignore: Lists files/folders excluded from Docker build context",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q061",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-control-plane"
    ],
    "topic": "Kubernetes",
    "subtopic": "Control Plane",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **kube-apiserver** in Kubernetes?",
    "options": [
      {
        "id": "opt-01",
        "text": "Public/private key pair injected at VM launch for passwordless login",
        "explanation": "Incorrect. Refers to 'SSH Key Pair' (OpenStack): Login via ssh -i key.pem ubuntu@<ip>."
      },
      {
        "id": "opt-02",
        "text": "Readiness controls Service traffic routing; Liveness restarts stuck containers",
        "explanation": "Incorrect. Refers to 'Readiness vs Liveness Probe' (Kubernetes): Prevents routing to warming-up or deadlocked apps."
      },
      {
        "id": "opt-03",
        "text": "Central REST gateway validating all Kubernetes API and kubectl requests",
        "explanation": "Correct definition of kube-apiserver."
      },
      {
        "id": "opt-04",
        "text": "RAID 0 stripes for speed (zero redundancy); RAID 1 mirrors for fault tolerance",
        "explanation": "Incorrect. Refers to 'RAID 0 vs RAID 1' (Storage): Use RAID 1 for OS/configs; RAID 0 for scratch."
      },
      {
        "id": "opt-05",
        "text": "Stores non-sensitive configuration key-value pairs decoupled from images",
        "explanation": "Incorrect. Refers to 'ConfigMap' (Kubernetes): Inject settings as env vars or files without rebuild."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "kube-apiserver (Kubernetes): Central REST gateway validating all Kubernetes API and kubectl requests Practical use: Only component communicating directly with etcd.",
    "example": "Only component communicating directly with etcd",
    "examTrap": "All control-plane parts talk via apiserver",
    "keyTakeaway": "kube-apiserver: Central REST gateway validating all Kubernetes API and kubectl requests",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q062",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-control-plane"
    ],
    "topic": "Kubernetes",
    "subtopic": "Control Plane",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **etcd** in Kubernetes?",
    "options": [
      {
        "id": "opt-01",
        "text": "Scale compute outward or inward quickly to match fluctuating demand",
        "explanation": "Incorrect. Refers to 'Rapid Elasticity' (Cloud Fundamentals): Auto-scale web servers during traffic spikes."
      },
      {
        "id": "opt-02",
        "text": "Cloud-hosted persistent storage billed by capacity and tier",
        "explanation": "Incorrect. Refers to 'Storage as a Service (StaaS)' (Service Models): Off-site backups, RAID volumes, and archives."
      },
      {
        "id": "opt-03",
        "text": "Virtual partition isolating names, quotas, and RBAC for teams/envs",
        "explanation": "Incorrect. Refers to 'Namespace' (Kubernetes): Separate dev, staging, and prod in one cluster."
      },
      {
        "id": "opt-04",
        "text": "Distributed consistent key-value store persisting cluster desired state",
        "explanation": "Correct definition of etcd."
      },
      {
        "id": "opt-05",
        "text": "Auto-scales Pod replica count using CPU/memory or custom metrics",
        "explanation": "Incorrect. Refers to 'Horizontal Pod Autoscaler (HPA)' (Kubernetes): Handles traffic spikes and scales down when idle."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "etcd (Kubernetes): Distributed consistent key-value store persisting cluster desired state Practical use: Back up regularly for disaster recovery.",
    "example": "Back up regularly for disaster recovery",
    "examTrap": "Never store large app blobs inside etcd",
    "keyTakeaway": "etcd: Distributed consistent key-value store persisting cluster desired state",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q063",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-control-plane"
    ],
    "topic": "Kubernetes",
    "subtopic": "Control Plane",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **kube-scheduler** in Kubernetes?",
    "options": [
      {
        "id": "opt-01",
        "text": "Runs an interactive shell inside an ALREADY running container",
        "explanation": "Incorrect. Refers to 'docker exec -it' (Docker): Inspect live app with docker exec -it web bash."
      },
      {
        "id": "opt-02",
        "text": "Public container image registry hosting official base images",
        "explanation": "Incorrect. Refers to 'Docker Hub' (Docker): Used by docker pull nginx / python."
      },
      {
        "id": "opt-03",
        "text": "Assigns newly created unscheduled Pods to suitable worker nodes",
        "explanation": "Correct definition of kube-scheduler."
      },
      {
        "id": "opt-04",
        "text": "Multi-tenant infrastructure operated by a third-party provider",
        "explanation": "Incorrect. Refers to 'Public Cloud' (Deployment Models): Low upfront cost and massive global scale."
      },
      {
        "id": "opt-05",
        "text": "Point-in-time capture of a VM disk state for quick rollback",
        "explanation": "Incorrect. Refers to 'VM Snapshot' (Virtualization): Take before risky OS upgrades or kernel patching."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "kube-scheduler (Kubernetes): Assigns newly created unscheduled Pods to suitable worker nodes Practical use: Matches CPU/RAM requests, affinity, and taints.",
    "example": "Matches CPU/RAM requests, affinity, and taints",
    "examTrap": "Scheduler selects node; kubelet runs container",
    "keyTakeaway": "kube-scheduler: Assigns newly created unscheduled Pods to suitable worker nodes",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q064",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-worker-node"
    ],
    "topic": "Kubernetes",
    "subtopic": "Worker Node",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **kubelet** in Kubernetes?",
    "options": [
      {
        "id": "opt-01",
        "text": "Distributed consistent key-value store persisting cluster desired state",
        "explanation": "Incorrect. Refers to 'etcd' (Kubernetes): Back up regularly for disaster recovery."
      },
      {
        "id": "opt-02",
        "text": "Central REST gateway validating all Kubernetes API and kubectl requests",
        "explanation": "Incorrect. Refers to 'kube-apiserver' (Kubernetes): Only component communicating directly with etcd."
      },
      {
        "id": "opt-03",
        "text": "Contract defining guaranteed uptime (e.g., 99.9%) and remedies",
        "explanation": "Incorrect. Refers to 'SLA (Service Level Agreement)' (Operations): Sets reliability targets when selecting cloud vendors."
      },
      {
        "id": "opt-04",
        "text": "Cloud-hosted persistent storage billed by capacity and tier",
        "explanation": "Incorrect. Refers to 'Storage as a Service (StaaS)' (Service Models): Off-site backups, RAID volumes, and archives."
      },
      {
        "id": "opt-05",
        "text": "Node agent ensuring containers in assigned PodSpecs run healthily",
        "explanation": "Correct definition of kubelet."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "kubelet (Kubernetes): Node agent ensuring containers in assigned PodSpecs run healthily Practical use: Reports node and Pod health to control plane.",
    "example": "Reports node and Pod health to control plane",
    "examTrap": "If kubelet stops, node goes NotReady",
    "keyTakeaway": "kubelet: Node agent ensuring containers in assigned PodSpecs run healthily",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q065",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-worker-node"
    ],
    "topic": "Kubernetes",
    "subtopic": "Worker Node",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **kube-proxy** in Kubernetes?",
    "options": [
      {
        "id": "opt-01",
        "text": "Maintains iptables/IPVS rules on each node for Service traffic routing",
        "explanation": "Correct definition of kube-proxy."
      },
      {
        "id": "opt-02",
        "text": "Modified guest OS communicates with hypervisor via efficient hypercalls (VirtIO)",
        "explanation": "Incorrect. Refers to 'Paravirtualization' (Virtualization): Boosts disk and network I/O inside VMs."
      },
      {
        "id": "opt-03",
        "text": "Multi-tenant infrastructure operated by a third-party provider",
        "explanation": "Incorrect. Refers to 'Public Cloud' (Deployment Models): Low upfront cost and massive global scale."
      },
      {
        "id": "opt-04",
        "text": "Lists files/folders excluded from Docker build context",
        "explanation": "Incorrect. Refers to '.dockerignore' (Docker): Shrinks build transfer and keeps secrets out of images."
      },
      {
        "id": "opt-05",
        "text": "Core compute service managing VM lifecycle (launch, pause, migrate, terminate)",
        "explanation": "Incorrect. Refers to 'OpenStack Nova' (OpenStack): Schedules VMs onto healthy hypervisor nodes."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "kube-proxy (Kubernetes): Maintains iptables/IPVS rules on each node for Service traffic routing Practical use: Forwards Service virtual IP traffic to healthy Pods.",
    "example": "Forwards Service virtual IP traffic to healthy Pods",
    "examTrap": "Does not launch containers directly",
    "keyTakeaway": "kube-proxy: Maintains iptables/IPVS rules on each node for Service traffic routing",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q066",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-config"
    ],
    "topic": "Kubernetes",
    "subtopic": "Config",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **ConfigMap** in Kubernetes?",
    "options": [
      {
        "id": "opt-01",
        "text": "Read-only stacked filesystem layers cached for reuse",
        "explanation": "Incorrect. Refers to 'Docker Image Layers' (Docker): Speeds rebuilds when only app code changes."
      },
      {
        "id": "opt-02",
        "text": "Node agent ensuring containers in assigned PodSpecs run healthily",
        "explanation": "Incorrect. Refers to 'kubelet' (Kubernetes): Reports node and Pod health to control plane."
      },
      {
        "id": "opt-03",
        "text": "SDN service providing virtual networks, subnets, routers, and floating IPs",
        "explanation": "Incorrect. Refers to 'OpenStack Neutron' (OpenStack): Connects private tenant networks externally."
      },
      {
        "id": "opt-04",
        "text": "Stores non-sensitive configuration key-value pairs decoupled from images",
        "explanation": "Correct definition of ConfigMap."
      },
      {
        "id": "opt-05",
        "text": "Central identity service handling auth, tokens, roles, and service catalog",
        "explanation": "Incorrect. Refers to 'OpenStack Keystone' (OpenStack): Authorizes every API call across OpenStack services."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "ConfigMap (Kubernetes): Stores non-sensitive configuration key-value pairs decoupled from images Practical use: Inject settings as env vars or files without rebuild.",
    "example": "Inject settings as env vars or files without rebuild",
    "examTrap": "Never store passwords in plain ConfigMaps",
    "keyTakeaway": "ConfigMap: Stores non-sensitive configuration key-value pairs decoupled from images",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q067",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-config"
    ],
    "topic": "Kubernetes",
    "subtopic": "Config",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Kubernetes Secret** in Kubernetes?",
    "options": [
      {
        "id": "opt-01",
        "text": "Allocating more total vCPUs/RAM to VMs than physically installed",
        "explanation": "Incorrect. Refers to 'Overcommitment' (Virtualization): Boosts density when VMs are mostly idle."
      },
      {
        "id": "opt-02",
        "text": "COPY copies files plainly; ADD also extracts local tars and fetches URLs",
        "explanation": "Incorrect. Refers to 'COPY vs ADD' (Docker): Prefer COPY for predictable transparent builds."
      },
      {
        "id": "opt-03",
        "text": "Read-only stacked filesystem layers cached for reuse",
        "explanation": "Incorrect. Refers to 'Docker Image Layers' (Docker): Speeds rebuilds when only app code changes."
      },
      {
        "id": "opt-04",
        "text": "Managed OS, runtime, middleware, and scaling so devs only deploy code",
        "explanation": "Incorrect. Refers to 'Platform as a Service (PaaS)' (Service Models): Examples: App Engine, Azure App Service, Heroku."
      },
      {
        "id": "opt-05",
        "text": "Stores sensitive data (passwords/tokens/TLS) base64-encoded for Pod injection",
        "explanation": "Correct definition of Kubernetes Secret."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Kubernetes Secret (Kubernetes): Stores sensitive data (passwords/tokens/TLS) base64-encoded for Pod injection Practical use: Enable encryption-at-rest in etcd for production.",
    "example": "Enable encryption-at-rest in etcd for production",
    "examTrap": "Base64 encoding is NOT encryption",
    "keyTakeaway": "Kubernetes Secret: Stores sensitive data (passwords/tokens/TLS) base64-encoded for Pod injection",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q068",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-organization"
    ],
    "topic": "Kubernetes",
    "subtopic": "Organization",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Namespace** in Kubernetes?",
    "options": [
      {
        "id": "opt-01",
        "text": "Modified guest OS communicates with hypervisor via efficient hypercalls (VirtIO)",
        "explanation": "Incorrect. Refers to 'Paravirtualization' (Virtualization): Boosts disk and network I/O inside VMs."
      },
      {
        "id": "opt-02",
        "text": "Virtual partition isolating names, quotas, and RBAC for teams/envs",
        "explanation": "Correct definition of Namespace."
      },
      {
        "id": "opt-03",
        "text": "Core compute service managing VM lifecycle (launch, pause, migrate, terminate)",
        "explanation": "Incorrect. Refers to 'OpenStack Nova' (OpenStack): Schedules VMs onto healthy hypervisor nodes."
      },
      {
        "id": "opt-04",
        "text": "Central REST gateway validating all Kubernetes API and kubectl requests",
        "explanation": "Incorrect. Refers to 'kube-apiserver' (Kubernetes): Only component communicating directly with etcd."
      },
      {
        "id": "opt-05",
        "text": "Background service building images and managing containers/networks/volumes",
        "explanation": "Incorrect. Refers to 'Docker Daemon (dockerd)' (Docker): Listens for CLI requests from docker client."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Namespace (Kubernetes): Virtual partition isolating names, quotas, and RBAC for teams/envs Practical use: Separate dev, staging, and prod in one cluster.",
    "example": "Separate dev, staging, and prod in one cluster",
    "examTrap": "Namespaces alone do not isolate network traffic",
    "keyTakeaway": "Namespace: Virtual partition isolating names, quotas, and RBAC for teams/envs",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q069",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-deployment"
    ],
    "topic": "Kubernetes",
    "subtopic": "Deployment",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Rolling Update** in Kubernetes?",
    "options": [
      {
        "id": "opt-01",
        "text": "Declaratively creates/updates cluster objects from a YAML manifest",
        "explanation": "Incorrect. Refers to 'kubectl apply -f' (Kubernetes): Standard reproducible GitOps deployment workflow."
      },
      {
        "id": "opt-02",
        "text": "Readiness controls Service traffic routing; Liveness restarts stuck containers",
        "explanation": "Incorrect. Refers to 'Readiness vs Liveness Probe' (Kubernetes): Prevents routing to warming-up or deadlocked apps."
      },
      {
        "id": "opt-03",
        "text": "Public container image registry hosting official base images",
        "explanation": "Incorrect. Refers to 'Docker Hub' (Docker): Used by docker pull nginx / python."
      },
      {
        "id": "opt-04",
        "text": "Managed OS, runtime, middleware, and scaling so devs only deploy code",
        "explanation": "Incorrect. Refers to 'Platform as a Service (PaaS)' (Service Models): Examples: App Engine, Azure App Service, Heroku."
      },
      {
        "id": "opt-05",
        "text": "Gradually replaces old Pods with new ones maintaining zero downtime",
        "explanation": "Correct definition of Rolling Update."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Rolling Update (Kubernetes): Gradually replaces old Pods with new ones maintaining zero downtime Practical use: Default Kubernetes Deployment update strategy.",
    "example": "Default Kubernetes Deployment update strategy",
    "examTrap": "Configure readiness probes to guard live traffic",
    "keyTakeaway": "Rolling Update: Gradually replaces old Pods with new ones maintaining zero downtime",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q070",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-probes"
    ],
    "topic": "Kubernetes",
    "subtopic": "Probes",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Readiness vs Liveness Probe** in Kubernetes?",
    "options": [
      {
        "id": "opt-01",
        "text": "Managed OS, runtime, middleware, and scaling so devs only deploy code",
        "explanation": "Incorrect. Refers to 'Platform as a Service (PaaS)' (Service Models): Examples: App Engine, Azure App Service, Heroku."
      },
      {
        "id": "opt-02",
        "text": "Readiness controls Service traffic routing; Liveness restarts stuck containers",
        "explanation": "Correct definition of Readiness vs Liveness Probe."
      },
      {
        "id": "opt-03",
        "text": "Shifts from upfront hardware purchases (CapEx) to variable pay-as-you-go (OpEx)",
        "explanation": "Incorrect. Refers to 'CapEx vs OpEx' (Cloud Fundamentals): Improves financial agility for startups and labs."
      },
      {
        "id": "opt-04",
        "text": "Limits, accounts for, and prioritizes CPU, RAM, and I/O per container",
        "explanation": "Incorrect. Refers to 'Linux cgroups' (Virtualization): Stops one runaway container from starving the host."
      },
      {
        "id": "opt-05",
        "text": "Assigns newly created unscheduled Pods to suitable worker nodes",
        "explanation": "Incorrect. Refers to 'kube-scheduler' (Kubernetes): Matches CPU/RAM requests, affinity, and taints."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Readiness vs Liveness Probe (Kubernetes): Readiness controls Service traffic routing; Liveness restarts stuck containers Practical use: Prevents routing to warming-up or deadlocked apps.",
    "example": "Prevents routing to warming-up or deadlocked apps",
    "examTrap": "Failing readiness removes Pod from Endpoints without restart",
    "keyTakeaway": "Readiness vs Liveness Probe: Readiness controls Service traffic routing; Liveness restarts stuck containers",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q071",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-cli"
    ],
    "topic": "Kubernetes",
    "subtopic": "CLI",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **kubectl apply -f** in Kubernetes?",
    "options": [
      {
        "id": "opt-01",
        "text": "Runs an interactive shell inside an ALREADY running container",
        "explanation": "Incorrect. Refers to 'docker exec -it' (Docker): Inspect live app with docker exec -it web bash."
      },
      {
        "id": "opt-02",
        "text": "Shifts from upfront hardware purchases (CapEx) to variable pay-as-you-go (OpEx)",
        "explanation": "Incorrect. Refers to 'CapEx vs OpEx' (Cloud Fundamentals): Improves financial agility for startups and labs."
      },
      {
        "id": "opt-03",
        "text": "Managed OS, runtime, middleware, and scaling so devs only deploy code",
        "explanation": "Incorrect. Refers to 'Platform as a Service (PaaS)' (Service Models): Examples: App Engine, Azure App Service, Heroku."
      },
      {
        "id": "opt-04",
        "text": "Scale compute outward or inward quickly to match fluctuating demand",
        "explanation": "Incorrect. Refers to 'Rapid Elasticity' (Cloud Fundamentals): Auto-scale web servers during traffic spikes."
      },
      {
        "id": "opt-05",
        "text": "Declaratively creates/updates cluster objects from a YAML manifest",
        "explanation": "Correct definition of kubectl apply -f."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "kubectl apply -f (Kubernetes): Declaratively creates/updates cluster objects from a YAML manifest Practical use: Standard reproducible GitOps deployment workflow.",
    "example": "Standard reproducible GitOps deployment workflow",
    "examTrap": "Do not confuse apply with delete",
    "keyTakeaway": "kubectl apply -f: Declaratively creates/updates cluster objects from a YAML manifest",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q072",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-scaling"
    ],
    "topic": "Kubernetes",
    "subtopic": "Scaling",
    "difficulty": "Easy",
    "questionType": "Definition",
    "question": "Which statement accurately describes **Horizontal Pod Autoscaler (HPA)** in Kubernetes?",
    "options": [
      {
        "id": "opt-01",
        "text": "Persistent block storage attaching virtual volumes to VM instances",
        "explanation": "Incorrect. Refers to 'OpenStack Cinder' (OpenStack): Retains DB files even after VM termination."
      },
      {
        "id": "opt-02",
        "text": "Auto-scales Pod replica count using CPU/memory or custom metrics",
        "explanation": "Correct definition of Horizontal Pod Autoscaler (HPA)."
      },
      {
        "id": "opt-03",
        "text": "RAID 0 stripes for speed (zero redundancy); RAID 1 mirrors for fault tolerance",
        "explanation": "Incorrect. Refers to 'RAID 0 vs RAID 1' (Storage): Use RAID 1 for OS/configs; RAID 0 for scratch."
      },
      {
        "id": "opt-04",
        "text": "Distributed consistent key-value store persisting cluster desired state",
        "explanation": "Incorrect. Refers to 'etcd' (Kubernetes): Back up regularly for disaster recovery."
      },
      {
        "id": "opt-05",
        "text": "Stores non-sensitive configuration key-value pairs decoupled from images",
        "explanation": "Incorrect. Refers to 'ConfigMap' (Kubernetes): Inject settings as env vars or files without rebuild."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Horizontal Pod Autoscaler (HPA) (Kubernetes): Auto-scales Pod replica count using CPU/memory or custom metrics Practical use: Handles traffic spikes and scales down when idle.",
    "example": "Handles traffic spikes and scales down when idle",
    "examTrap": "Requires metrics-server and resource requests",
    "keyTakeaway": "Horizontal Pod Autoscaler (HPA): Auto-scales Pod replica count using CPU/memory or custom metrics",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q073",
    "subjectId": "cloud",
    "moduleId": "cloud-m1",
    "topicIds": [
      "cloud-m1"
    ],
    "subtopicIds": [
      "cloud-m1-nist"
    ],
    "topic": "Cloud Fundamentals",
    "subtopic": "NIST",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Provision compute/storage automatically without human provider intervention'?",
    "options": [
      {
        "id": "opt-01",
        "text": "kube-scheduler",
        "explanation": "Incorrect. Refers to 'kube-scheduler' (Kubernetes): Matches CPU/RAM requests, affinity, and taints."
      },
      {
        "id": "opt-02",
        "text": "Public Cloud",
        "explanation": "Incorrect. Refers to 'Public Cloud' (Deployment Models): Low upfront cost and massive global scale."
      },
      {
        "id": "opt-03",
        "text": "Rapid Elasticity",
        "explanation": "Incorrect. Refers to 'Rapid Elasticity' (Cloud Fundamentals): Auto-scale web servers during traffic spikes."
      },
      {
        "id": "opt-04",
        "text": "SSH Key Pair",
        "explanation": "Incorrect. Refers to 'SSH Key Pair' (OpenStack): Login via ssh -i key.pem ubuntu@<ip>."
      },
      {
        "id": "opt-05",
        "text": "On-Demand Self-Service",
        "explanation": "Correct. On-Demand Self-Service matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is On-Demand Self-Service: Provision compute/storage automatically without human provider intervention.",
    "example": "Spin up VMs or buckets in seconds via console/API",
    "examTrap": "Requires no manual support tickets",
    "keyTakeaway": "On-Demand Self-Service: Provision compute/storage automatically without human provider intervention",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q074",
    "subjectId": "cloud",
    "moduleId": "cloud-m1",
    "topicIds": [
      "cloud-m1"
    ],
    "subtopicIds": [
      "cloud-m1-nist"
    ],
    "topic": "Cloud Fundamentals",
    "subtopic": "NIST",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Scale compute outward or inward quickly to match fluctuating demand'?",
    "options": [
      {
        "id": "opt-01",
        "text": "kubectl apply -f",
        "explanation": "Incorrect. Refers to 'kubectl apply -f' (Kubernetes): Standard reproducible GitOps deployment workflow."
      },
      {
        "id": "opt-02",
        "text": ".dockerignore",
        "explanation": "Incorrect. Refers to '.dockerignore' (Docker): Shrinks build transfer and keeps secrets out of images."
      },
      {
        "id": "opt-03",
        "text": "Azure VMs & GCP Compute Engine",
        "explanation": "Incorrect. Refers to 'Azure VMs & GCP Compute Engine' (Cloud Vendors): Deploy Linux/Windows servers across global regions."
      },
      {
        "id": "opt-04",
        "text": "Rapid Elasticity",
        "explanation": "Correct. Rapid Elasticity matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "OpenStack Glance",
        "explanation": "Incorrect. Refers to 'OpenStack Glance' (OpenStack): Provides Ubuntu 22.04 base images for VM launch."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is Rapid Elasticity: Scale compute outward or inward quickly to match fluctuating demand.",
    "example": "Auto-scale web servers during traffic spikes",
    "examTrap": "Differs from static over-provisioning",
    "keyTakeaway": "Rapid Elasticity: Scale compute outward or inward quickly to match fluctuating demand",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q075",
    "subjectId": "cloud",
    "moduleId": "cloud-m1",
    "topicIds": [
      "cloud-m1"
    ],
    "subtopicIds": [
      "cloud-m1-nist"
    ],
    "topic": "Cloud Fundamentals",
    "subtopic": "NIST",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Meters resource usage (vCPU-hrs, GB, requests) for pay-per-use billing'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Public Cloud",
        "explanation": "Incorrect. Refers to 'Public Cloud' (Deployment Models): Low upfront cost and massive global scale."
      },
      {
        "id": "opt-02",
        "text": "Measured Service",
        "explanation": "Correct. Measured Service matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "CapEx vs OpEx",
        "explanation": "Incorrect. Refers to 'CapEx vs OpEx' (Cloud Fundamentals): Improves financial agility for startups and labs."
      },
      {
        "id": "opt-04",
        "text": "Linux cgroups",
        "explanation": "Incorrect. Refers to 'Linux cgroups' (Virtualization): Stops one runaway container from starving the host."
      },
      {
        "id": "opt-05",
        "text": "Horizontal Pod Autoscaler (HPA)",
        "explanation": "Incorrect. Refers to 'Horizontal Pod Autoscaler (HPA)' (Kubernetes): Handles traffic spikes and scales down when idle."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is Measured Service: Meters resource usage (vCPU-hrs, GB, requests) for pay-per-use billing.",
    "example": "Tracks exact monthly spend per team",
    "examTrap": "Flat fixed lease ignoring idle time is not measured service",
    "keyTakeaway": "Measured Service: Meters resource usage (vCPU-hrs, GB, requests) for pay-per-use billing",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q076",
    "subjectId": "cloud",
    "moduleId": "cloud-m1",
    "topicIds": [
      "cloud-m1"
    ],
    "subtopicIds": [
      "cloud-m1-nist"
    ],
    "topic": "Cloud Fundamentals",
    "subtopic": "NIST",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Multi-tenant dynamic assignment of physical compute/storage across customers'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Linux cgroups",
        "explanation": "Incorrect. Refers to 'Linux cgroups' (Virtualization): Stops one runaway container from starving the host."
      },
      {
        "id": "opt-02",
        "text": "Docker Bridge Network",
        "explanation": "Incorrect. Refers to 'Docker Bridge Network' (Docker): User-defined bridges give automatic DNS by name."
      },
      {
        "id": "opt-03",
        "text": "SSH Key Pair",
        "explanation": "Incorrect. Refers to 'SSH Key Pair' (OpenStack): Login via ssh -i key.pem ubuntu@<ip>."
      },
      {
        "id": "opt-04",
        "text": "Resource Pooling",
        "explanation": "Correct. Resource Pooling matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "Storage as a Service (StaaS)",
        "explanation": "Incorrect. Refers to 'Storage as a Service (StaaS)' (Service Models): Off-site backups, RAID volumes, and archives."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is Resource Pooling: Multi-tenant dynamic assignment of physical compute/storage across customers.",
    "example": "Maximizes utilization with tenant isolation",
    "examTrap": "Tenants generally do not pick the exact physical rack",
    "keyTakeaway": "Resource Pooling: Multi-tenant dynamic assignment of physical compute/storage across customers",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q077",
    "subjectId": "cloud",
    "moduleId": "cloud-m1",
    "topicIds": [
      "cloud-m1"
    ],
    "subtopicIds": [
      "cloud-m1-economics"
    ],
    "topic": "Cloud Fundamentals",
    "subtopic": "Economics",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Shifts from upfront hardware purchases (CapEx) to variable pay-as-you-go (OpEx)'?",
    "options": [
      {
        "id": "opt-01",
        "text": "COPY vs ADD",
        "explanation": "Incorrect. Refers to 'COPY vs ADD' (Docker): Prefer COPY for predictable transparent builds."
      },
      {
        "id": "opt-02",
        "text": "Docker Bridge Network",
        "explanation": "Incorrect. Refers to 'Docker Bridge Network' (Docker): User-defined bridges give automatic DNS by name."
      },
      {
        "id": "opt-03",
        "text": "CapEx vs OpEx",
        "explanation": "Correct. CapEx vs OpEx matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "VM Sprawl",
        "explanation": "Incorrect. Refers to 'VM Sprawl' (Virtualization): Wastes budget and widens attack surface."
      },
      {
        "id": "opt-05",
        "text": "Full Virtualization",
        "explanation": "Incorrect. Refers to 'Full Virtualization' (Virtualization): Run stock Ubuntu or Windows Server guests safely."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is CapEx vs OpEx: Shifts from upfront hardware purchases (CapEx) to variable pay-as-you-go (OpEx).",
    "example": "Improves financial agility for startups and labs",
    "examTrap": "Idle always-on VMs can still exceed on-prem costs",
    "keyTakeaway": "CapEx vs OpEx: Shifts from upfront hardware purchases (CapEx) to variable pay-as-you-go (OpEx)",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q078",
    "subjectId": "cloud",
    "moduleId": "cloud-m1",
    "topicIds": [
      "cloud-m1"
    ],
    "subtopicIds": [
      "cloud-m1-aws"
    ],
    "topic": "Cloud Vendors",
    "subtopic": "AWS",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Elastic Compute Cloud (VMs) and Simple Storage Service (object storage)'?",
    "options": [
      {
        "id": "opt-01",
        "text": "kube-proxy",
        "explanation": "Incorrect. Refers to 'kube-proxy' (Kubernetes): Forwards Service virtual IP traffic to healthy Pods."
      },
      {
        "id": "opt-02",
        "text": "AWS EC2 & S3",
        "explanation": "Correct. AWS EC2 & S3 matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "OpenStack Neutron",
        "explanation": "Incorrect. Refers to 'OpenStack Neutron' (OpenStack): Connects private tenant networks externally."
      },
      {
        "id": "opt-04",
        "text": "Azure VMs & GCP Compute Engine",
        "explanation": "Incorrect. Refers to 'Azure VMs & GCP Compute Engine' (Cloud Vendors): Deploy Linux/Windows servers across global regions."
      },
      {
        "id": "opt-05",
        "text": "Paravirtualization",
        "explanation": "Incorrect. Refers to 'Paravirtualization' (Virtualization): Boosts disk and network I/O inside VMs."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is AWS EC2 & S3: Elastic Compute Cloud (VMs) and Simple Storage Service (object storage).",
    "example": "Core IaaS blocks for apps and backups",
    "examTrap": "S3 is object storage, not a POSIX local disk",
    "keyTakeaway": "AWS EC2 & S3: Elastic Compute Cloud (VMs) and Simple Storage Service (object storage)",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q079",
    "subjectId": "cloud",
    "moduleId": "cloud-m1",
    "topicIds": [
      "cloud-m1"
    ],
    "subtopicIds": [
      "cloud-m1-azure/gcp"
    ],
    "topic": "Cloud Vendors",
    "subtopic": "Azure/GCP",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Flagship IaaS virtual machine services from Microsoft and Google'?",
    "options": [
      {
        "id": "opt-01",
        "text": "COPY vs ADD",
        "explanation": "Incorrect. Refers to 'COPY vs ADD' (Docker): Prefer COPY for predictable transparent builds."
      },
      {
        "id": "opt-02",
        "text": "OpenStack Keystone",
        "explanation": "Incorrect. Refers to 'OpenStack Keystone' (OpenStack): Authorizes every API call across OpenStack services."
      },
      {
        "id": "opt-03",
        "text": "Rolling Update",
        "explanation": "Incorrect. Refers to 'Rolling Update' (Kubernetes): Default Kubernetes Deployment update strategy."
      },
      {
        "id": "opt-04",
        "text": "Azure VMs & GCP Compute Engine",
        "explanation": "Correct. Azure VMs & GCP Compute Engine matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "SLA (Service Level Agreement)",
        "explanation": "Incorrect. Refers to 'SLA (Service Level Agreement)' (Operations): Sets reliability targets when selecting cloud vendors."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is Azure VMs & GCP Compute Engine: Flagship IaaS virtual machine services from Microsoft and Google.",
    "example": "Deploy Linux/Windows servers across global regions",
    "examTrap": "Do not confuse IaaS VMs with serverless functions",
    "keyTakeaway": "Azure VMs & GCP Compute Engine: Flagship IaaS virtual machine services from Microsoft and Google",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q080",
    "subjectId": "cloud",
    "moduleId": "cloud-m2",
    "topicIds": [
      "cloud-m2"
    ],
    "subtopicIds": [
      "cloud-m2-hypervisor"
    ],
    "topic": "Virtualization",
    "subtopic": "Hypervisor",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Open-source Type 1 virtualization built into Linux kernel using VT-x/AMD-V'?",
    "options": [
      {
        "id": "opt-01",
        "text": "KVM",
        "explanation": "Correct. KVM matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "Measured Service",
        "explanation": "Incorrect. Refers to 'Measured Service' (Cloud Fundamentals): Tracks exact monthly spend per team."
      },
      {
        "id": "opt-03",
        "text": ".dockerignore",
        "explanation": "Incorrect. Refers to '.dockerignore' (Docker): Shrinks build transfer and keeps secrets out of images."
      },
      {
        "id": "opt-04",
        "text": "Rapid Elasticity",
        "explanation": "Incorrect. Refers to 'Rapid Elasticity' (Cloud Fundamentals): Auto-scale web servers during traffic spikes."
      },
      {
        "id": "opt-05",
        "text": "RAID 5",
        "explanation": "Incorrect. Refers to 'RAID 5' (Storage): Balances efficiency, read speed, and redundancy."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is KVM: Open-source Type 1 virtualization built into Linux kernel using VT-x/AMD-V.",
    "example": "Default hypervisor behind most OpenStack clouds",
    "examTrap": "Requires BIOS virtualization enabled",
    "keyTakeaway": "KVM: Open-source Type 1 virtualization built into Linux kernel using VT-x/AMD-V",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q081",
    "subjectId": "cloud",
    "moduleId": "cloud-m2",
    "topicIds": [
      "cloud-m2"
    ],
    "subtopicIds": [
      "cloud-m2-hypervisor"
    ],
    "topic": "Virtualization",
    "subtopic": "Hypervisor",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Emulates hardware completely so unmodified guest OSes run in isolated VMs'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Docker Image Layers",
        "explanation": "Incorrect. Refers to 'Docker Image Layers' (Docker): Speeds rebuilds when only app code changes."
      },
      {
        "id": "opt-02",
        "text": "SSH Key Pair",
        "explanation": "Incorrect. Refers to 'SSH Key Pair' (OpenStack): Login via ssh -i key.pem ubuntu@<ip>."
      },
      {
        "id": "opt-03",
        "text": ".dockerignore",
        "explanation": "Incorrect. Refers to '.dockerignore' (Docker): Shrinks build transfer and keeps secrets out of images."
      },
      {
        "id": "opt-04",
        "text": "Full Virtualization",
        "explanation": "Correct. Full Virtualization matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "Shared Responsibility Model",
        "explanation": "Incorrect. Refers to 'Shared Responsibility Model' (Operations): Clarifies who patches guest OS and configures firewalls."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is Full Virtualization: Emulates hardware completely so unmodified guest OSes run in isolated VMs.",
    "example": "Run stock Ubuntu or Windows Server guests safely",
    "examTrap": "Higher overhead than OS-level containers",
    "keyTakeaway": "Full Virtualization: Emulates hardware completely so unmodified guest OSes run in isolated VMs",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q082",
    "subjectId": "cloud",
    "moduleId": "cloud-m2",
    "topicIds": [
      "cloud-m2"
    ],
    "subtopicIds": [
      "cloud-m2-hypervisor"
    ],
    "topic": "Virtualization",
    "subtopic": "Hypervisor",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Modified guest OS communicates with hypervisor via efficient hypercalls (VirtIO)'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Paravirtualization",
        "explanation": "Correct. Paravirtualization matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "Full Virtualization",
        "explanation": "Incorrect. Refers to 'Full Virtualization' (Virtualization): Run stock Ubuntu or Windows Server guests safely."
      },
      {
        "id": "opt-03",
        "text": "KVM",
        "explanation": "Incorrect. Refers to 'KVM' (Virtualization): Default hypervisor behind most OpenStack clouds."
      },
      {
        "id": "opt-04",
        "text": "Resource Pooling",
        "explanation": "Incorrect. Refers to 'Resource Pooling' (Cloud Fundamentals): Maximizes utilization with tenant isolation."
      },
      {
        "id": "opt-05",
        "text": "Shared Responsibility Model",
        "explanation": "Incorrect. Refers to 'Shared Responsibility Model' (Operations): Clarifies who patches guest OS and configures firewalls."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is Paravirtualization: Modified guest OS communicates with hypervisor via efficient hypercalls (VirtIO).",
    "example": "Boosts disk and network I/O inside VMs",
    "examTrap": "Requires paravirt drivers or guest kernel support",
    "keyTakeaway": "Paravirtualization: Modified guest OS communicates with hypervisor via efficient hypercalls (VirtIO)",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q083",
    "subjectId": "cloud",
    "moduleId": "cloud-m2",
    "topicIds": [
      "cloud-m2"
    ],
    "subtopicIds": [
      "cloud-m2-os-virtualization"
    ],
    "topic": "Virtualization",
    "subtopic": "OS Virtualization",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Isolates PID, network, mount, hostname, IPC, and user views per container'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Linux Namespaces",
        "explanation": "Correct. Linux Namespaces matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "Floating IP",
        "explanation": "Incorrect. Refers to 'Floating IP' (OpenStack): Enables external SSH/HTTP access to tenant VMs."
      },
      {
        "id": "opt-03",
        "text": "Docker Bridge Network",
        "explanation": "Incorrect. Refers to 'Docker Bridge Network' (Docker): User-defined bridges give automatic DNS by name."
      },
      {
        "id": "opt-04",
        "text": "Docker Daemon (dockerd)",
        "explanation": "Incorrect. Refers to 'Docker Daemon (dockerd)' (Docker): Listens for CLI requests from docker client."
      },
      {
        "id": "opt-05",
        "text": "RAID 5",
        "explanation": "Incorrect. Refers to 'RAID 5' (Storage): Balances efficiency, read speed, and redundancy."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is Linux Namespaces: Isolates PID, network, mount, hostname, IPC, and user views per container.",
    "example": "Makes each container feel like an isolated host",
    "examTrap": "Namespaces isolate; cgroups limit resources",
    "keyTakeaway": "Linux Namespaces: Isolates PID, network, mount, hostname, IPC, and user views per container",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 2 & 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q084",
    "subjectId": "cloud",
    "moduleId": "cloud-m2",
    "topicIds": [
      "cloud-m2"
    ],
    "subtopicIds": [
      "cloud-m2-os-virtualization"
    ],
    "topic": "Virtualization",
    "subtopic": "OS Virtualization",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Limits, accounts for, and prioritizes CPU, RAM, and I/O per container'?",
    "options": [
      {
        "id": "opt-01",
        "text": "etcd",
        "explanation": "Incorrect. Refers to 'etcd' (Kubernetes): Back up regularly for disaster recovery."
      },
      {
        "id": "opt-02",
        "text": "Linux cgroups",
        "explanation": "Correct. Linux cgroups matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "Platform as a Service (PaaS)",
        "explanation": "Incorrect. Refers to 'Platform as a Service (PaaS)' (Service Models): Examples: App Engine, Azure App Service, Heroku."
      },
      {
        "id": "opt-04",
        "text": "ConfigMap",
        "explanation": "Incorrect. Refers to 'ConfigMap' (Kubernetes): Inject settings as env vars or files without rebuild."
      },
      {
        "id": "opt-05",
        "text": "Rapid Elasticity",
        "explanation": "Incorrect. Refers to 'Rapid Elasticity' (Cloud Fundamentals): Auto-scale web servers during traffic spikes."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is Linux cgroups: Limits, accounts for, and prioritizes CPU, RAM, and I/O per container.",
    "example": "Stops one runaway container from starving the host",
    "examTrap": "Do not confuse cgroups with namespaces",
    "keyTakeaway": "Linux cgroups: Limits, accounts for, and prioritizes CPU, RAM, and I/O per container",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 2 & 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q085",
    "subjectId": "cloud",
    "moduleId": "cloud-m2",
    "topicIds": [
      "cloud-m2"
    ],
    "subtopicIds": [
      "cloud-m2-snapshots"
    ],
    "topic": "Virtualization",
    "subtopic": "Snapshots",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Point-in-time capture of a VM disk state for quick rollback'?",
    "options": [
      {
        "id": "opt-01",
        "text": "etcd",
        "explanation": "Incorrect. Refers to 'etcd' (Kubernetes): Back up regularly for disaster recovery."
      },
      {
        "id": "opt-02",
        "text": "AWS EC2 & S3",
        "explanation": "Incorrect. Refers to 'AWS EC2 & S3' (Cloud Vendors): Core IaaS blocks for apps and backups."
      },
      {
        "id": "opt-03",
        "text": "VM Snapshot",
        "explanation": "Correct. VM Snapshot matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "Horizontal Pod Autoscaler (HPA)",
        "explanation": "Incorrect. Refers to 'Horizontal Pod Autoscaler (HPA)' (Kubernetes): Handles traffic spikes and scales down when idle."
      },
      {
        "id": "opt-05",
        "text": "WORKDIR",
        "explanation": "Incorrect. Refers to 'WORKDIR' (Docker): Avoids chained cd /app && commands."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is VM Snapshot: Point-in-time capture of a VM disk state for quick rollback.",
    "example": "Take before risky OS upgrades or kernel patching",
    "examTrap": "Snapshots are NOT off-site backups",
    "keyTakeaway": "VM Snapshot: Point-in-time capture of a VM disk state for quick rollback",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q086",
    "subjectId": "cloud",
    "moduleId": "cloud-m2",
    "topicIds": [
      "cloud-m2"
    ],
    "subtopicIds": [
      "cloud-m2-provisioning"
    ],
    "topic": "Virtualization",
    "subtopic": "Provisioning",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Allocating more total vCPUs/RAM to VMs than physically installed'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Readiness vs Liveness Probe",
        "explanation": "Incorrect. Refers to 'Readiness vs Liveness Probe' (Kubernetes): Prevents routing to warming-up or deadlocked apps."
      },
      {
        "id": "opt-02",
        "text": "Overcommitment",
        "explanation": "Correct. Overcommitment matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "kube-scheduler",
        "explanation": "Incorrect. Refers to 'kube-scheduler' (Kubernetes): Matches CPU/RAM requests, affinity, and taints."
      },
      {
        "id": "opt-04",
        "text": "kubectl apply -f",
        "explanation": "Incorrect. Refers to 'kubectl apply -f' (Kubernetes): Standard reproducible GitOps deployment workflow."
      },
      {
        "id": "opt-05",
        "text": "Resource Pooling",
        "explanation": "Incorrect. Refers to 'Resource Pooling' (Cloud Fundamentals): Maximizes utilization with tenant isolation."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is Overcommitment: Allocating more total vCPUs/RAM to VMs than physically installed.",
    "example": "Boosts density when VMs are mostly idle",
    "examTrap": "Heavy memory overcommit causes thrashing",
    "keyTakeaway": "Overcommitment: Allocating more total vCPUs/RAM to VMs than physically installed",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q087",
    "subjectId": "cloud",
    "moduleId": "cloud-m2",
    "topicIds": [
      "cloud-m2"
    ],
    "subtopicIds": [
      "cloud-m2-challenges"
    ],
    "topic": "Virtualization",
    "subtopic": "Challenges",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Uncontrolled growth of forgotten, idle, or unpatched VMs'?",
    "options": [
      {
        "id": "opt-01",
        "text": "VM Sprawl",
        "explanation": "Correct. VM Sprawl matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "Private Cloud",
        "explanation": "Incorrect. Refers to 'Private Cloud' (Deployment Models): Meets strict compliance and data sovereignty needs."
      },
      {
        "id": "opt-03",
        "text": "kube-proxy",
        "explanation": "Incorrect. Refers to 'kube-proxy' (Kubernetes): Forwards Service virtual IP traffic to healthy Pods."
      },
      {
        "id": "opt-04",
        "text": "Azure VMs & GCP Compute Engine",
        "explanation": "Incorrect. Refers to 'Azure VMs & GCP Compute Engine' (Cloud Vendors): Deploy Linux/Windows servers across global regions."
      },
      {
        "id": "opt-05",
        "text": "Readiness vs Liveness Probe",
        "explanation": "Incorrect. Refers to 'Readiness vs Liveness Probe' (Kubernetes): Prevents routing to warming-up or deadlocked apps."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is VM Sprawl: Uncontrolled growth of forgotten, idle, or unpatched VMs.",
    "example": "Wastes budget and widens attack surface",
    "examTrap": "Prevented via quotas, tagging, and cleanup",
    "keyTakeaway": "VM Sprawl: Uncontrolled growth of forgotten, idle, or unpatched VMs",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q088",
    "subjectId": "cloud",
    "moduleId": "cloud-m3",
    "topicIds": [
      "cloud-m3"
    ],
    "subtopicIds": [
      "cloud-m3-compute"
    ],
    "topic": "OpenStack",
    "subtopic": "Compute",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Core compute service managing VM lifecycle (launch, pause, migrate, terminate)'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Docker Hub",
        "explanation": "Incorrect. Refers to 'Docker Hub' (Docker): Used by docker pull nginx / python."
      },
      {
        "id": "opt-02",
        "text": "OpenStack Nova",
        "explanation": "Correct. OpenStack Nova matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "VM Sprawl",
        "explanation": "Incorrect. Refers to 'VM Sprawl' (Virtualization): Wastes budget and widens attack surface."
      },
      {
        "id": "opt-04",
        "text": ".dockerignore",
        "explanation": "Incorrect. Refers to '.dockerignore' (Docker): Shrinks build transfer and keeps secrets out of images."
      },
      {
        "id": "opt-05",
        "text": "Linux Namespaces",
        "explanation": "Incorrect. Refers to 'Linux Namespaces' (Virtualization): Makes each container feel like an isolated host."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is OpenStack Nova: Core compute service managing VM lifecycle (launch, pause, migrate, terminate).",
    "example": "Schedules VMs onto healthy hypervisor nodes",
    "examTrap": "Nova manages compute; Neutron handles networking",
    "keyTakeaway": "OpenStack Nova: Core compute service managing VM lifecycle (launch, pause, migrate, terminate)",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q089",
    "subjectId": "cloud",
    "moduleId": "cloud-m3",
    "topicIds": [
      "cloud-m3"
    ],
    "subtopicIds": [
      "cloud-m3-images"
    ],
    "topic": "OpenStack",
    "subtopic": "Images",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Image registry storing and serving VM OS disk templates'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Docker Volume",
        "explanation": "Incorrect. Refers to 'Docker Volume' (Docker): Preserves database files across restarts/deletes."
      },
      {
        "id": "opt-02",
        "text": "Shared Responsibility Model",
        "explanation": "Incorrect. Refers to 'Shared Responsibility Model' (Operations): Clarifies who patches guest OS and configures firewalls."
      },
      {
        "id": "opt-03",
        "text": "Private Cloud",
        "explanation": "Incorrect. Refers to 'Private Cloud' (Deployment Models): Meets strict compliance and data sovereignty needs."
      },
      {
        "id": "opt-04",
        "text": "OpenStack Glance",
        "explanation": "Correct. OpenStack Glance matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "docker exec -it",
        "explanation": "Incorrect. Refers to 'docker exec -it' (Docker): Inspect live app with docker exec -it web bash."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is OpenStack Glance: Image registry storing and serving VM OS disk templates.",
    "example": "Provides Ubuntu 22.04 base images for VM launch",
    "examTrap": "Glance stores templates, not running VMs",
    "keyTakeaway": "OpenStack Glance: Image registry storing and serving VM OS disk templates",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q090",
    "subjectId": "cloud",
    "moduleId": "cloud-m3",
    "topicIds": [
      "cloud-m3"
    ],
    "subtopicIds": [
      "cloud-m3-networking"
    ],
    "topic": "OpenStack",
    "subtopic": "Networking",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'SDN service providing virtual networks, subnets, routers, and floating IPs'?",
    "options": [
      {
        "id": "opt-01",
        "text": "OpenStack Neutron",
        "explanation": "Correct. OpenStack Neutron matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "COPY vs ADD",
        "explanation": "Incorrect. Refers to 'COPY vs ADD' (Docker): Prefer COPY for predictable transparent builds."
      },
      {
        "id": "opt-03",
        "text": "kubelet",
        "explanation": "Incorrect. Refers to 'kubelet' (Kubernetes): Reports node and Pod health to control plane."
      },
      {
        "id": "opt-04",
        "text": "Docker Image Layers",
        "explanation": "Incorrect. Refers to 'Docker Image Layers' (Docker): Speeds rebuilds when only app code changes."
      },
      {
        "id": "opt-05",
        "text": "Rapid Elasticity",
        "explanation": "Incorrect. Refers to 'Rapid Elasticity' (Cloud Fundamentals): Auto-scale web servers during traffic spikes."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is OpenStack Neutron: SDN service providing virtual networks, subnets, routers, and floating IPs.",
    "example": "Connects private tenant networks externally",
    "examTrap": "Attach Floating IP for external SSH access",
    "keyTakeaway": "OpenStack Neutron: SDN service providing virtual networks, subnets, routers, and floating IPs",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q091",
    "subjectId": "cloud",
    "moduleId": "cloud-m3",
    "topicIds": [
      "cloud-m3"
    ],
    "subtopicIds": [
      "cloud-m3-storage"
    ],
    "topic": "OpenStack",
    "subtopic": "Storage",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Persistent block storage attaching virtual volumes to VM instances'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Private Cloud",
        "explanation": "Incorrect. Refers to 'Private Cloud' (Deployment Models): Meets strict compliance and data sovereignty needs."
      },
      {
        "id": "opt-02",
        "text": "AWS EC2 & S3",
        "explanation": "Incorrect. Refers to 'AWS EC2 & S3' (Cloud Vendors): Core IaaS blocks for apps and backups."
      },
      {
        "id": "opt-03",
        "text": "Rolling Update",
        "explanation": "Incorrect. Refers to 'Rolling Update' (Kubernetes): Default Kubernetes Deployment update strategy."
      },
      {
        "id": "opt-04",
        "text": "Kubernetes Secret",
        "explanation": "Incorrect. Refers to 'Kubernetes Secret' (Kubernetes): Enable encryption-at-rest in etcd for production."
      },
      {
        "id": "opt-05",
        "text": "OpenStack Cinder",
        "explanation": "Correct. OpenStack Cinder matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is OpenStack Cinder: Persistent block storage attaching virtual volumes to VM instances.",
    "example": "Retains DB files even after VM termination",
    "examTrap": "Ephemeral root disks vanish when VM is deleted",
    "keyTakeaway": "OpenStack Cinder: Persistent block storage attaching virtual volumes to VM instances",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q092",
    "subjectId": "cloud",
    "moduleId": "cloud-m3",
    "topicIds": [
      "cloud-m3"
    ],
    "subtopicIds": [
      "cloud-m3-identity"
    ],
    "topic": "OpenStack",
    "subtopic": "Identity",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Central identity service handling auth, tokens, roles, and service catalog'?",
    "options": [
      {
        "id": "opt-01",
        "text": "WORKDIR",
        "explanation": "Incorrect. Refers to 'WORKDIR' (Docker): Avoids chained cd /app && commands."
      },
      {
        "id": "opt-02",
        "text": ".dockerignore",
        "explanation": "Incorrect. Refers to '.dockerignore' (Docker): Shrinks build transfer and keeps secrets out of images."
      },
      {
        "id": "opt-03",
        "text": "OpenStack Keystone",
        "explanation": "Correct. OpenStack Keystone matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "Rapid Elasticity",
        "explanation": "Incorrect. Refers to 'Rapid Elasticity' (Cloud Fundamentals): Auto-scale web servers during traffic spikes."
      },
      {
        "id": "opt-05",
        "text": "Linux Namespaces",
        "explanation": "Incorrect. Refers to 'Linux Namespaces' (Virtualization): Makes each container feel like an isolated host."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is OpenStack Keystone: Central identity service handling auth, tokens, roles, and service catalog.",
    "example": "Authorizes every API call across OpenStack services",
    "examTrap": "CLI/Horizon calls fail without a Keystone token",
    "keyTakeaway": "OpenStack Keystone: Central identity service handling auth, tokens, roles, and service catalog",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q093",
    "subjectId": "cloud",
    "moduleId": "cloud-m3",
    "topicIds": [
      "cloud-m3"
    ],
    "subtopicIds": [
      "cloud-m3-access"
    ],
    "topic": "OpenStack",
    "subtopic": "Access",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Public/private key pair injected at VM launch for passwordless login'?",
    "options": [
      {
        "id": "opt-01",
        "text": "ConfigMap",
        "explanation": "Incorrect. Refers to 'ConfigMap' (Kubernetes): Inject settings as env vars or files without rebuild."
      },
      {
        "id": "opt-02",
        "text": "KVM",
        "explanation": "Incorrect. Refers to 'KVM' (Virtualization): Default hypervisor behind most OpenStack clouds."
      },
      {
        "id": "opt-03",
        "text": "Docker Volume",
        "explanation": "Incorrect. Refers to 'Docker Volume' (Docker): Preserves database files across restarts/deletes."
      },
      {
        "id": "opt-04",
        "text": "kube-scheduler",
        "explanation": "Incorrect. Refers to 'kube-scheduler' (Kubernetes): Matches CPU/RAM requests, affinity, and taints."
      },
      {
        "id": "opt-05",
        "text": "SSH Key Pair",
        "explanation": "Correct. SSH Key Pair matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is SSH Key Pair: Public/private key pair injected at VM launch for passwordless login.",
    "example": "Login via ssh -i key.pem ubuntu@<ip>",
    "examTrap": "Protect private key with chmod 400",
    "keyTakeaway": "SSH Key Pair: Public/private key pair injected at VM launch for passwordless login",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q094",
    "subjectId": "cloud",
    "moduleId": "cloud-m3",
    "topicIds": [
      "cloud-m3"
    ],
    "subtopicIds": [
      "cloud-m3-ip-addressing"
    ],
    "topic": "OpenStack",
    "subtopic": "IP Addressing",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Publicly routable IP mapped via NAT to a VM's private tenant IP'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Docker Daemon (dockerd)",
        "explanation": "Incorrect. Refers to 'Docker Daemon (dockerd)' (Docker): Listens for CLI requests from docker client."
      },
      {
        "id": "opt-02",
        "text": "Floating IP",
        "explanation": "Correct. Floating IP matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "COPY vs ADD",
        "explanation": "Incorrect. Refers to 'COPY vs ADD' (Docker): Prefer COPY for predictable transparent builds."
      },
      {
        "id": "opt-04",
        "text": ".dockerignore",
        "explanation": "Incorrect. Refers to '.dockerignore' (Docker): Shrinks build transfer and keeps secrets out of images."
      },
      {
        "id": "opt-05",
        "text": "OpenStack Keystone",
        "explanation": "Incorrect. Refers to 'OpenStack Keystone' (OpenStack): Authorizes every API call across OpenStack services."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is Floating IP: Publicly routable IP mapped via NAT to a VM's private tenant IP.",
    "example": "Enables external SSH/HTTP access to tenant VMs",
    "examTrap": "Does not alter the VM's internal interface IP",
    "keyTakeaway": "Floating IP: Publicly routable IP mapped via NAT to a VM's private tenant IP",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q095",
    "subjectId": "cloud",
    "moduleId": "cloud-m4",
    "topicIds": [
      "cloud-m4"
    ],
    "subtopicIds": [
      "cloud-m4-paas"
    ],
    "topic": "Service Models",
    "subtopic": "PaaS",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Managed OS, runtime, middleware, and scaling so devs only deploy code'?",
    "options": [
      {
        "id": "opt-01",
        "text": ".dockerignore",
        "explanation": "Incorrect. Refers to '.dockerignore' (Docker): Shrinks build transfer and keeps secrets out of images."
      },
      {
        "id": "opt-02",
        "text": "Platform as a Service (PaaS)",
        "explanation": "Correct. Platform as a Service (PaaS) matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "VM Snapshot",
        "explanation": "Incorrect. Refers to 'VM Snapshot' (Virtualization): Take before risky OS upgrades or kernel patching."
      },
      {
        "id": "opt-04",
        "text": "OpenStack Glance",
        "explanation": "Incorrect. Refers to 'OpenStack Glance' (OpenStack): Provides Ubuntu 22.04 base images for VM launch."
      },
      {
        "id": "opt-05",
        "text": "OpenStack Neutron",
        "explanation": "Incorrect. Refers to 'OpenStack Neutron' (OpenStack): Connects private tenant networks externally."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is Platform as a Service (PaaS): Managed OS, runtime, middleware, and scaling so devs only deploy code.",
    "example": "Examples: App Engine, Azure App Service, Heroku",
    "examTrap": "Less low-level OS kernel control",
    "keyTakeaway": "Platform as a Service (PaaS): Managed OS, runtime, middleware, and scaling so devs only deploy code",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q096",
    "subjectId": "cloud",
    "moduleId": "cloud-m4",
    "topicIds": [
      "cloud-m4"
    ],
    "subtopicIds": [
      "cloud-m4-staas"
    ],
    "topic": "Service Models",
    "subtopic": "StaaS",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Cloud-hosted persistent storage billed by capacity and tier'?",
    "options": [
      {
        "id": "opt-01",
        "text": "kube-scheduler",
        "explanation": "Incorrect. Refers to 'kube-scheduler' (Kubernetes): Matches CPU/RAM requests, affinity, and taints."
      },
      {
        "id": "opt-02",
        "text": "Linux cgroups",
        "explanation": "Incorrect. Refers to 'Linux cgroups' (Virtualization): Stops one runaway container from starving the host."
      },
      {
        "id": "opt-03",
        "text": "Public Cloud",
        "explanation": "Incorrect. Refers to 'Public Cloud' (Deployment Models): Low upfront cost and massive global scale."
      },
      {
        "id": "opt-04",
        "text": "Shared Responsibility Model",
        "explanation": "Incorrect. Refers to 'Shared Responsibility Model' (Operations): Clarifies who patches guest OS and configures firewalls."
      },
      {
        "id": "opt-05",
        "text": "Storage as a Service (StaaS)",
        "explanation": "Correct. Storage as a Service (StaaS) matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is Storage as a Service (StaaS): Cloud-hosted persistent storage billed by capacity and tier.",
    "example": "Off-site backups, RAID volumes, and archives",
    "examTrap": "RAID protects against disk failure, NOT accidental delete",
    "keyTakeaway": "Storage as a Service (StaaS): Cloud-hosted persistent storage billed by capacity and tier",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q097",
    "subjectId": "cloud",
    "moduleId": "cloud-m4",
    "topicIds": [
      "cloud-m4"
    ],
    "subtopicIds": [
      "cloud-m4-raid"
    ],
    "topic": "Storage",
    "subtopic": "RAID",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'RAID 0 stripes for speed (zero redundancy); RAID 1 mirrors for fault tolerance'?",
    "options": [
      {
        "id": "opt-01",
        "text": "kubectl apply -f",
        "explanation": "Incorrect. Refers to 'kubectl apply -f' (Kubernetes): Standard reproducible GitOps deployment workflow."
      },
      {
        "id": "opt-02",
        "text": "Public Cloud",
        "explanation": "Incorrect. Refers to 'Public Cloud' (Deployment Models): Low upfront cost and massive global scale."
      },
      {
        "id": "opt-03",
        "text": "RAID 0 vs RAID 1",
        "explanation": "Correct. RAID 0 vs RAID 1 matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "Storage as a Service (StaaS)",
        "explanation": "Incorrect. Refers to 'Storage as a Service (StaaS)' (Service Models): Off-site backups, RAID volumes, and archives."
      },
      {
        "id": "opt-05",
        "text": "CapEx vs OpEx",
        "explanation": "Incorrect. Refers to 'CapEx vs OpEx' (Cloud Fundamentals): Improves financial agility for startups and labs."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is RAID 0 vs RAID 1: RAID 0 stripes for speed (zero redundancy); RAID 1 mirrors for fault tolerance.",
    "example": "Use RAID 1 for OS/configs; RAID 0 for scratch",
    "examTrap": "One failed disk kills all RAID 0 data",
    "keyTakeaway": "RAID 0 vs RAID 1: RAID 0 stripes for speed (zero redundancy); RAID 1 mirrors for fault tolerance",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q098",
    "subjectId": "cloud",
    "moduleId": "cloud-m4",
    "topicIds": [
      "cloud-m4"
    ],
    "subtopicIds": [
      "cloud-m4-raid"
    ],
    "topic": "Storage",
    "subtopic": "RAID",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Stripes with distributed parity across 3+ disks, surviving 1 disk failure'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Rolling Update",
        "explanation": "Incorrect. Refers to 'Rolling Update' (Kubernetes): Default Kubernetes Deployment update strategy."
      },
      {
        "id": "opt-02",
        "text": "Floating IP",
        "explanation": "Incorrect. Refers to 'Floating IP' (OpenStack): Enables external SSH/HTTP access to tenant VMs."
      },
      {
        "id": "opt-03",
        "text": "RAID 5",
        "explanation": "Correct. RAID 5 matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "OpenStack Keystone",
        "explanation": "Incorrect. Refers to 'OpenStack Keystone' (OpenStack): Authorizes every API call across OpenStack services."
      },
      {
        "id": "opt-05",
        "text": "Platform as a Service (PaaS)",
        "explanation": "Incorrect. Refers to 'Platform as a Service (PaaS)' (Service Models): Examples: App Engine, Azure App Service, Heroku."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is RAID 5: Stripes with distributed parity across 3+ disks, surviving 1 disk failure.",
    "example": "Balances efficiency, read speed, and redundancy",
    "examTrap": "Second disk failure during rebuild loses data",
    "keyTakeaway": "RAID 5: Stripes with distributed parity across 3+ disks, surviving 1 disk failure",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q099",
    "subjectId": "cloud",
    "moduleId": "cloud-m4",
    "topicIds": [
      "cloud-m4"
    ],
    "subtopicIds": [
      "cloud-m4-private-cloud"
    ],
    "topic": "Deployment Models",
    "subtopic": "Private Cloud",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Infrastructure dedicated to a single organization'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Readiness vs Liveness Probe",
        "explanation": "Incorrect. Refers to 'Readiness vs Liveness Probe' (Kubernetes): Prevents routing to warming-up or deadlocked apps."
      },
      {
        "id": "opt-02",
        "text": "VM Sprawl",
        "explanation": "Incorrect. Refers to 'VM Sprawl' (Virtualization): Wastes budget and widens attack surface."
      },
      {
        "id": "opt-03",
        "text": ".dockerignore",
        "explanation": "Incorrect. Refers to '.dockerignore' (Docker): Shrinks build transfer and keeps secrets out of images."
      },
      {
        "id": "opt-04",
        "text": "Private Cloud",
        "explanation": "Correct. Private Cloud matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "WORKDIR",
        "explanation": "Incorrect. Refers to 'WORKDIR' (Docker): Avoids chained cd /app && commands."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is Private Cloud: Infrastructure dedicated to a single organization.",
    "example": "Meets strict compliance and data sovereignty needs",
    "examTrap": "Higher upfront management than public cloud",
    "keyTakeaway": "Private Cloud: Infrastructure dedicated to a single organization",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q100",
    "subjectId": "cloud",
    "moduleId": "cloud-m4",
    "topicIds": [
      "cloud-m4"
    ],
    "subtopicIds": [
      "cloud-m4-public-cloud"
    ],
    "topic": "Deployment Models",
    "subtopic": "Public Cloud",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Multi-tenant infrastructure operated by a third-party provider'?",
    "options": [
      {
        "id": "opt-01",
        "text": "COPY vs ADD",
        "explanation": "Incorrect. Refers to 'COPY vs ADD' (Docker): Prefer COPY for predictable transparent builds."
      },
      {
        "id": "opt-02",
        "text": "Rapid Elasticity",
        "explanation": "Incorrect. Refers to 'Rapid Elasticity' (Cloud Fundamentals): Auto-scale web servers during traffic spikes."
      },
      {
        "id": "opt-03",
        "text": "Kubernetes Secret",
        "explanation": "Incorrect. Refers to 'Kubernetes Secret' (Kubernetes): Enable encryption-at-rest in etcd for production."
      },
      {
        "id": "opt-04",
        "text": "Public Cloud",
        "explanation": "Correct. Public Cloud matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "VM Snapshot",
        "explanation": "Incorrect. Refers to 'VM Snapshot' (Virtualization): Take before risky OS upgrades or kernel patching."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is Public Cloud: Multi-tenant infrastructure operated by a third-party provider.",
    "example": "Low upfront cost and massive global scale",
    "examTrap": "Requires careful IAM and security groups",
    "keyTakeaway": "Public Cloud: Multi-tenant infrastructure operated by a third-party provider",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q101",
    "subjectId": "cloud",
    "moduleId": "cloud-m4",
    "topicIds": [
      "cloud-m4"
    ],
    "subtopicIds": [
      "cloud-m4-security"
    ],
    "topic": "Operations",
    "subtopic": "Security",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Provider secures 'of the cloud'; customer secures 'in the cloud' (data/IAM/OS)'?",
    "options": [
      {
        "id": "opt-01",
        "text": "CapEx vs OpEx",
        "explanation": "Incorrect. Refers to 'CapEx vs OpEx' (Cloud Fundamentals): Improves financial agility for startups and labs."
      },
      {
        "id": "opt-02",
        "text": "Shared Responsibility Model",
        "explanation": "Correct. Shared Responsibility Model matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "Namespace",
        "explanation": "Incorrect. Refers to 'Namespace' (Kubernetes): Separate dev, staging, and prod in one cluster."
      },
      {
        "id": "opt-04",
        "text": "Readiness vs Liveness Probe",
        "explanation": "Incorrect. Refers to 'Readiness vs Liveness Probe' (Kubernetes): Prevents routing to warming-up or deadlocked apps."
      },
      {
        "id": "opt-05",
        "text": "Public Cloud",
        "explanation": "Incorrect. Refers to 'Public Cloud' (Deployment Models): Low upfront cost and massive global scale."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is Shared Responsibility Model: Provider secures 'of the cloud'; customer secures 'in the cloud' (data/IAM/OS).",
    "example": "Clarifies who patches guest OS and configures firewalls",
    "examTrap": "Open S3 buckets are customer misconfigurations",
    "keyTakeaway": "Shared Responsibility Model: Provider secures 'of the cloud'; customer secures 'in the cloud' (data/IAM/OS)",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q102",
    "subjectId": "cloud",
    "moduleId": "cloud-m4",
    "topicIds": [
      "cloud-m4"
    ],
    "subtopicIds": [
      "cloud-m4-sla"
    ],
    "topic": "Operations",
    "subtopic": "SLA",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Contract defining guaranteed uptime (e.g., 99.9%) and remedies'?",
    "options": [
      {
        "id": "opt-01",
        "text": "SLA (Service Level Agreement)",
        "explanation": "Correct. SLA (Service Level Agreement) matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "RAID 0 vs RAID 1",
        "explanation": "Incorrect. Refers to 'RAID 0 vs RAID 1' (Storage): Use RAID 1 for OS/configs; RAID 0 for scratch."
      },
      {
        "id": "opt-03",
        "text": "docker logs",
        "explanation": "Incorrect. Refers to 'docker logs' (Docker): First diagnostic command for crashed containers."
      },
      {
        "id": "opt-04",
        "text": "Resource Pooling",
        "explanation": "Incorrect. Refers to 'Resource Pooling' (Cloud Fundamentals): Maximizes utilization with tenant isolation."
      },
      {
        "id": "opt-05",
        "text": "Readiness vs Liveness Probe",
        "explanation": "Incorrect. Refers to 'Readiness vs Liveness Probe' (Kubernetes): Prevents routing to warming-up or deadlocked apps."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is SLA (Service Level Agreement): Contract defining guaranteed uptime (e.g., 99.9%) and remedies.",
    "example": "Sets reliability targets when selecting cloud vendors",
    "examTrap": "99.9% uptime allows ~8.76 hrs downtime/year",
    "keyTakeaway": "SLA (Service Level Agreement): Contract defining guaranteed uptime (e.g., 99.9%) and remedies",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q103",
    "subjectId": "cloud",
    "moduleId": "cloud-m5",
    "topicIds": [
      "cloud-m5"
    ],
    "subtopicIds": [
      "cloud-m5-architecture"
    ],
    "topic": "Docker",
    "subtopic": "Architecture",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Background service building images and managing containers/networks/volumes'?",
    "options": [
      {
        "id": "opt-01",
        "text": "OpenStack Neutron",
        "explanation": "Incorrect. Refers to 'OpenStack Neutron' (OpenStack): Connects private tenant networks externally."
      },
      {
        "id": "opt-02",
        "text": "Docker Daemon (dockerd)",
        "explanation": "Correct. Docker Daemon (dockerd) matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "Resource Pooling",
        "explanation": "Incorrect. Refers to 'Resource Pooling' (Cloud Fundamentals): Maximizes utilization with tenant isolation."
      },
      {
        "id": "opt-04",
        "text": "kube-apiserver",
        "explanation": "Incorrect. Refers to 'kube-apiserver' (Kubernetes): Only component communicating directly with etcd."
      },
      {
        "id": "opt-05",
        "text": "Floating IP",
        "explanation": "Incorrect. Refers to 'Floating IP' (OpenStack): Enables external SSH/HTTP access to tenant VMs."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is Docker Daemon (dockerd): Background service building images and managing containers/networks/volumes.",
    "example": "Listens for CLI requests from docker client",
    "examTrap": "Stopping dockerd halts container management",
    "keyTakeaway": "Docker Daemon (dockerd): Background service building images and managing containers/networks/volumes",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q104",
    "subjectId": "cloud",
    "moduleId": "cloud-m5",
    "topicIds": [
      "cloud-m5"
    ],
    "subtopicIds": [
      "cloud-m5-storage"
    ],
    "topic": "Docker",
    "subtopic": "Storage",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Read-only stacked filesystem layers cached for reuse'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Docker Daemon (dockerd)",
        "explanation": "Incorrect. Refers to 'Docker Daemon (dockerd)' (Docker): Listens for CLI requests from docker client."
      },
      {
        "id": "opt-02",
        "text": "SSH Key Pair",
        "explanation": "Incorrect. Refers to 'SSH Key Pair' (OpenStack): Login via ssh -i key.pem ubuntu@<ip>."
      },
      {
        "id": "opt-03",
        "text": "Readiness vs Liveness Probe",
        "explanation": "Incorrect. Refers to 'Readiness vs Liveness Probe' (Kubernetes): Prevents routing to warming-up or deadlocked apps."
      },
      {
        "id": "opt-04",
        "text": "Docker Image Layers",
        "explanation": "Correct. Docker Image Layers matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "VM Snapshot",
        "explanation": "Incorrect. Refers to 'VM Snapshot' (Virtualization): Take before risky OS upgrades or kernel patching."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is Docker Image Layers: Read-only stacked filesystem layers cached for reuse.",
    "example": "Speeds rebuilds when only app code changes",
    "examTrap": "Put apt install BEFORE COPY . . for cache hits",
    "keyTakeaway": "Docker Image Layers: Read-only stacked filesystem layers cached for reuse",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q105",
    "subjectId": "cloud",
    "moduleId": "cloud-m5",
    "topicIds": [
      "cloud-m5"
    ],
    "subtopicIds": [
      "cloud-m5-storage"
    ],
    "topic": "Docker",
    "subtopic": "Storage",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Persistent storage mounted outside a container's ephemeral layer'?",
    "options": [
      {
        "id": "opt-01",
        "text": "kubelet",
        "explanation": "Incorrect. Refers to 'kubelet' (Kubernetes): Reports node and Pod health to control plane."
      },
      {
        "id": "opt-02",
        "text": "CapEx vs OpEx",
        "explanation": "Incorrect. Refers to 'CapEx vs OpEx' (Cloud Fundamentals): Improves financial agility for startups and labs."
      },
      {
        "id": "opt-03",
        "text": "etcd",
        "explanation": "Incorrect. Refers to 'etcd' (Kubernetes): Back up regularly for disaster recovery."
      },
      {
        "id": "opt-04",
        "text": "Docker Volume",
        "explanation": "Correct. Docker Volume matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "Azure VMs & GCP Compute Engine",
        "explanation": "Incorrect. Refers to 'Azure VMs & GCP Compute Engine' (Cloud Vendors): Deploy Linux/Windows servers across global regions."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is Docker Volume: Persistent storage mounted outside a container's ephemeral layer.",
    "example": "Preserves database files across restarts/deletes",
    "examTrap": "Deleting container without volume wipes DB files",
    "keyTakeaway": "Docker Volume: Persistent storage mounted outside a container's ephemeral layer",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q106",
    "subjectId": "cloud",
    "moduleId": "cloud-m5",
    "topicIds": [
      "cloud-m5"
    ],
    "subtopicIds": [
      "cloud-m5-registry"
    ],
    "topic": "Docker",
    "subtopic": "Registry",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Public container image registry hosting official base images'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Namespace",
        "explanation": "Incorrect. Refers to 'Namespace' (Kubernetes): Separate dev, staging, and prod in one cluster."
      },
      {
        "id": "opt-02",
        "text": "Docker Hub",
        "explanation": "Correct. Docker Hub matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "VM Snapshot",
        "explanation": "Incorrect. Refers to 'VM Snapshot' (Virtualization): Take before risky OS upgrades or kernel patching."
      },
      {
        "id": "opt-04",
        "text": "OpenStack Neutron",
        "explanation": "Incorrect. Refers to 'OpenStack Neutron' (OpenStack): Connects private tenant networks externally."
      },
      {
        "id": "opt-05",
        "text": "Horizontal Pod Autoscaler (HPA)",
        "explanation": "Incorrect. Refers to 'Horizontal Pod Autoscaler (HPA)' (Kubernetes): Handles traffic spikes and scales down when idle."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is Docker Hub: Public container image registry hosting official base images.",
    "example": "Used by docker pull nginx / python",
    "examTrap": "Pin exact tags instead of relying on latest",
    "keyTakeaway": "Docker Hub: Public container image registry hosting official base images",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q107",
    "subjectId": "cloud",
    "moduleId": "cloud-m5",
    "topicIds": [
      "cloud-m5"
    ],
    "subtopicIds": [
      "cloud-m5-cli"
    ],
    "topic": "Docker",
    "subtopic": "CLI",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Runs an interactive shell inside an ALREADY running container'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Azure VMs & GCP Compute Engine",
        "explanation": "Incorrect. Refers to 'Azure VMs & GCP Compute Engine' (Cloud Vendors): Deploy Linux/Windows servers across global regions."
      },
      {
        "id": "opt-02",
        "text": "docker exec -it",
        "explanation": "Correct. docker exec -it matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "VM Sprawl",
        "explanation": "Incorrect. Refers to 'VM Sprawl' (Virtualization): Wastes budget and widens attack surface."
      },
      {
        "id": "opt-04",
        "text": "kubectl apply -f",
        "explanation": "Incorrect. Refers to 'kubectl apply -f' (Kubernetes): Standard reproducible GitOps deployment workflow."
      },
      {
        "id": "opt-05",
        "text": "Namespace",
        "explanation": "Incorrect. Refers to 'Namespace' (Kubernetes): Separate dev, staging, and prod in one cluster."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is docker exec -it: Runs an interactive shell inside an ALREADY running container.",
    "example": "Inspect live app with docker exec -it web bash",
    "examTrap": "docker exec enters running; docker run starts new",
    "keyTakeaway": "docker exec -it: Runs an interactive shell inside an ALREADY running container",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q108",
    "subjectId": "cloud",
    "moduleId": "cloud-m5",
    "topicIds": [
      "cloud-m5"
    ],
    "subtopicIds": [
      "cloud-m5-cli"
    ],
    "topic": "Docker",
    "subtopic": "CLI",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Fetches stdout/stderr streams of a container's main process'?",
    "options": [
      {
        "id": "opt-01",
        "text": "COPY vs ADD",
        "explanation": "Incorrect. Refers to 'COPY vs ADD' (Docker): Prefer COPY for predictable transparent builds."
      },
      {
        "id": "opt-02",
        "text": "Rapid Elasticity",
        "explanation": "Incorrect. Refers to 'Rapid Elasticity' (Cloud Fundamentals): Auto-scale web servers during traffic spikes."
      },
      {
        "id": "opt-03",
        "text": "Linux cgroups",
        "explanation": "Incorrect. Refers to 'Linux cgroups' (Virtualization): Stops one runaway container from starving the host."
      },
      {
        "id": "opt-04",
        "text": "docker logs",
        "explanation": "Correct. docker logs matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "Docker Daemon (dockerd)",
        "explanation": "Incorrect. Refers to 'Docker Daemon (dockerd)' (Docker): Listens for CLI requests from docker client."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is docker logs: Fetches stdout/stderr streams of a container's main process.",
    "example": "First diagnostic command for crashed containers",
    "examTrap": "Log to stdout/stderr instead of hidden files",
    "keyTakeaway": "docker logs: Fetches stdout/stderr streams of a container's main process",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q109",
    "subjectId": "cloud",
    "moduleId": "cloud-m5",
    "topicIds": [
      "cloud-m5"
    ],
    "subtopicIds": [
      "cloud-m5-dockerfile"
    ],
    "topic": "Docker",
    "subtopic": "Dockerfile",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'COPY copies files plainly; ADD also extracts local tars and fetches URLs'?",
    "options": [
      {
        "id": "opt-01",
        "text": "VM Sprawl",
        "explanation": "Incorrect. Refers to 'VM Sprawl' (Virtualization): Wastes budget and widens attack surface."
      },
      {
        "id": "opt-02",
        "text": "kubectl apply -f",
        "explanation": "Incorrect. Refers to 'kubectl apply -f' (Kubernetes): Standard reproducible GitOps deployment workflow."
      },
      {
        "id": "opt-03",
        "text": "COPY vs ADD",
        "explanation": "Correct. COPY vs ADD matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "Docker Bridge Network",
        "explanation": "Incorrect. Refers to 'Docker Bridge Network' (Docker): User-defined bridges give automatic DNS by name."
      },
      {
        "id": "opt-05",
        "text": "RAID 0 vs RAID 1",
        "explanation": "Incorrect. Refers to 'RAID 0 vs RAID 1' (Storage): Use RAID 1 for OS/configs; RAID 0 for scratch."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is COPY vs ADD: COPY copies files plainly; ADD also extracts local tars and fetches URLs.",
    "example": "Prefer COPY for predictable transparent builds",
    "examTrap": "Avoid ADD unless auto-extraction is required",
    "keyTakeaway": "COPY vs ADD: COPY copies files plainly; ADD also extracts local tars and fetches URLs",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q110",
    "subjectId": "cloud",
    "moduleId": "cloud-m5",
    "topicIds": [
      "cloud-m5"
    ],
    "subtopicIds": [
      "cloud-m5-dockerfile"
    ],
    "topic": "Docker",
    "subtopic": "Dockerfile",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Sets active working directory inside the image for subsequent steps'?",
    "options": [
      {
        "id": "opt-01",
        "text": "WORKDIR",
        "explanation": "Correct. WORKDIR matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "Storage as a Service (StaaS)",
        "explanation": "Incorrect. Refers to 'Storage as a Service (StaaS)' (Service Models): Off-site backups, RAID volumes, and archives."
      },
      {
        "id": "opt-03",
        "text": "AWS EC2 & S3",
        "explanation": "Incorrect. Refers to 'AWS EC2 & S3' (Cloud Vendors): Core IaaS blocks for apps and backups."
      },
      {
        "id": "opt-04",
        "text": "docker logs",
        "explanation": "Incorrect. Refers to 'docker logs' (Docker): First diagnostic command for crashed containers."
      },
      {
        "id": "opt-05",
        "text": "Azure VMs & GCP Compute Engine",
        "explanation": "Incorrect. Refers to 'Azure VMs & GCP Compute Engine' (Cloud Vendors): Deploy Linux/Windows servers across global regions."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is WORKDIR: Sets active working directory inside the image for subsequent steps.",
    "example": "Avoids chained cd /app && commands",
    "examTrap": "Creates directory automatically if missing",
    "keyTakeaway": "WORKDIR: Sets active working directory inside the image for subsequent steps",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q111",
    "subjectId": "cloud",
    "moduleId": "cloud-m5",
    "topicIds": [
      "cloud-m5"
    ],
    "subtopicIds": [
      "cloud-m5-networking"
    ],
    "topic": "Docker",
    "subtopic": "Networking",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Private virtual network connecting containers on the same host'?",
    "options": [
      {
        "id": "opt-01",
        "text": "OpenStack Nova",
        "explanation": "Incorrect. Refers to 'OpenStack Nova' (OpenStack): Schedules VMs onto healthy hypervisor nodes."
      },
      {
        "id": "opt-02",
        "text": "Paravirtualization",
        "explanation": "Incorrect. Refers to 'Paravirtualization' (Virtualization): Boosts disk and network I/O inside VMs."
      },
      {
        "id": "opt-03",
        "text": "Docker Bridge Network",
        "explanation": "Correct. Docker Bridge Network matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "Docker Hub",
        "explanation": "Incorrect. Refers to 'Docker Hub' (Docker): Used by docker pull nginx / python."
      },
      {
        "id": "opt-05",
        "text": "Docker Daemon (dockerd)",
        "explanation": "Incorrect. Refers to 'Docker Daemon (dockerd)' (Docker): Listens for CLI requests from docker client."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is Docker Bridge Network: Private virtual network connecting containers on the same host.",
    "example": "User-defined bridges give automatic DNS by name",
    "examTrap": "Default bridge lacks automatic name resolution",
    "keyTakeaway": "Docker Bridge Network: Private virtual network connecting containers on the same host",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q112",
    "subjectId": "cloud",
    "moduleId": "cloud-m5",
    "topicIds": [
      "cloud-m5"
    ],
    "subtopicIds": [
      "cloud-m5-build"
    ],
    "topic": "Docker",
    "subtopic": "Build",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Lists files/folders excluded from Docker build context'?",
    "options": [
      {
        "id": "opt-01",
        "text": "CapEx vs OpEx",
        "explanation": "Incorrect. Refers to 'CapEx vs OpEx' (Cloud Fundamentals): Improves financial agility for startups and labs."
      },
      {
        "id": "opt-02",
        "text": "Rapid Elasticity",
        "explanation": "Incorrect. Refers to 'Rapid Elasticity' (Cloud Fundamentals): Auto-scale web servers during traffic spikes."
      },
      {
        "id": "opt-03",
        "text": "Storage as a Service (StaaS)",
        "explanation": "Incorrect. Refers to 'Storage as a Service (StaaS)' (Service Models): Off-site backups, RAID volumes, and archives."
      },
      {
        "id": "opt-04",
        "text": ".dockerignore",
        "explanation": "Correct. .dockerignore matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "SSH Key Pair",
        "explanation": "Incorrect. Refers to 'SSH Key Pair' (OpenStack): Login via ssh -i key.pem ubuntu@<ip>."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is .dockerignore: Lists files/folders excluded from Docker build context.",
    "example": "Shrinks build transfer and keeps secrets out of images",
    "examTrap": "Never COPY .env or private keys into layers",
    "keyTakeaway": ".dockerignore: Lists files/folders excluded from Docker build context",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q113",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-control-plane"
    ],
    "topic": "Kubernetes",
    "subtopic": "Control Plane",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Central REST gateway validating all Kubernetes API and kubectl requests'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Azure VMs & GCP Compute Engine",
        "explanation": "Incorrect. Refers to 'Azure VMs & GCP Compute Engine' (Cloud Vendors): Deploy Linux/Windows servers across global regions."
      },
      {
        "id": "opt-02",
        "text": "Rolling Update",
        "explanation": "Incorrect. Refers to 'Rolling Update' (Kubernetes): Default Kubernetes Deployment update strategy."
      },
      {
        "id": "opt-03",
        "text": "Public Cloud",
        "explanation": "Incorrect. Refers to 'Public Cloud' (Deployment Models): Low upfront cost and massive global scale."
      },
      {
        "id": "opt-04",
        "text": "kube-apiserver",
        "explanation": "Correct. kube-apiserver matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "OpenStack Keystone",
        "explanation": "Incorrect. Refers to 'OpenStack Keystone' (OpenStack): Authorizes every API call across OpenStack services."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is kube-apiserver: Central REST gateway validating all Kubernetes API and kubectl requests.",
    "example": "Only component communicating directly with etcd",
    "examTrap": "All control-plane parts talk via apiserver",
    "keyTakeaway": "kube-apiserver: Central REST gateway validating all Kubernetes API and kubectl requests",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q114",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-control-plane"
    ],
    "topic": "Kubernetes",
    "subtopic": "Control Plane",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Distributed consistent key-value store persisting cluster desired state'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Resource Pooling",
        "explanation": "Incorrect. Refers to 'Resource Pooling' (Cloud Fundamentals): Maximizes utilization with tenant isolation."
      },
      {
        "id": "opt-02",
        "text": "Docker Daemon (dockerd)",
        "explanation": "Incorrect. Refers to 'Docker Daemon (dockerd)' (Docker): Listens for CLI requests from docker client."
      },
      {
        "id": "opt-03",
        "text": "Readiness vs Liveness Probe",
        "explanation": "Incorrect. Refers to 'Readiness vs Liveness Probe' (Kubernetes): Prevents routing to warming-up or deadlocked apps."
      },
      {
        "id": "opt-04",
        "text": "kube-proxy",
        "explanation": "Incorrect. Refers to 'kube-proxy' (Kubernetes): Forwards Service virtual IP traffic to healthy Pods."
      },
      {
        "id": "opt-05",
        "text": "etcd",
        "explanation": "Correct. etcd matches this exact definition."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "The described concept is etcd: Distributed consistent key-value store persisting cluster desired state.",
    "example": "Back up regularly for disaster recovery",
    "examTrap": "Never store large app blobs inside etcd",
    "keyTakeaway": "etcd: Distributed consistent key-value store persisting cluster desired state",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q115",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-control-plane"
    ],
    "topic": "Kubernetes",
    "subtopic": "Control Plane",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Assigns newly created unscheduled Pods to suitable worker nodes'?",
    "options": [
      {
        "id": "opt-01",
        "text": "kube-scheduler",
        "explanation": "Correct. kube-scheduler matches this exact definition."
      },
      {
        "id": "opt-02",
        "text": "OpenStack Glance",
        "explanation": "Incorrect. Refers to 'OpenStack Glance' (OpenStack): Provides Ubuntu 22.04 base images for VM launch."
      },
      {
        "id": "opt-03",
        "text": "VM Sprawl",
        "explanation": "Incorrect. Refers to 'VM Sprawl' (Virtualization): Wastes budget and widens attack surface."
      },
      {
        "id": "opt-04",
        "text": "Public Cloud",
        "explanation": "Incorrect. Refers to 'Public Cloud' (Deployment Models): Low upfront cost and massive global scale."
      },
      {
        "id": "opt-05",
        "text": "Azure VMs & GCP Compute Engine",
        "explanation": "Incorrect. Refers to 'Azure VMs & GCP Compute Engine' (Cloud Vendors): Deploy Linux/Windows servers across global regions."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "The described concept is kube-scheduler: Assigns newly created unscheduled Pods to suitable worker nodes.",
    "example": "Matches CPU/RAM requests, affinity, and taints",
    "examTrap": "Scheduler selects node; kubelet runs container",
    "keyTakeaway": "kube-scheduler: Assigns newly created unscheduled Pods to suitable worker nodes",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q116",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-worker-node"
    ],
    "topic": "Kubernetes",
    "subtopic": "Worker Node",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Node agent ensuring containers in assigned PodSpecs run healthily'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Private Cloud",
        "explanation": "Incorrect. Refers to 'Private Cloud' (Deployment Models): Meets strict compliance and data sovereignty needs."
      },
      {
        "id": "opt-02",
        "text": "Rolling Update",
        "explanation": "Incorrect. Refers to 'Rolling Update' (Kubernetes): Default Kubernetes Deployment update strategy."
      },
      {
        "id": "opt-03",
        "text": "etcd",
        "explanation": "Incorrect. Refers to 'etcd' (Kubernetes): Back up regularly for disaster recovery."
      },
      {
        "id": "opt-04",
        "text": "kubelet",
        "explanation": "Correct. kubelet matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "OpenStack Glance",
        "explanation": "Incorrect. Refers to 'OpenStack Glance' (OpenStack): Provides Ubuntu 22.04 base images for VM launch."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is kubelet: Node agent ensuring containers in assigned PodSpecs run healthily.",
    "example": "Reports node and Pod health to control plane",
    "examTrap": "If kubelet stops, node goes NotReady",
    "keyTakeaway": "kubelet: Node agent ensuring containers in assigned PodSpecs run healthily",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q117",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-worker-node"
    ],
    "topic": "Kubernetes",
    "subtopic": "Worker Node",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Maintains iptables/IPVS rules on each node for Service traffic routing'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Platform as a Service (PaaS)",
        "explanation": "Incorrect. Refers to 'Platform as a Service (PaaS)' (Service Models): Examples: App Engine, Azure App Service, Heroku."
      },
      {
        "id": "opt-02",
        "text": "kube-proxy",
        "explanation": "Correct. kube-proxy matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "Private Cloud",
        "explanation": "Incorrect. Refers to 'Private Cloud' (Deployment Models): Meets strict compliance and data sovereignty needs."
      },
      {
        "id": "opt-04",
        "text": "Namespace",
        "explanation": "Incorrect. Refers to 'Namespace' (Kubernetes): Separate dev, staging, and prod in one cluster."
      },
      {
        "id": "opt-05",
        "text": "Shared Responsibility Model",
        "explanation": "Incorrect. Refers to 'Shared Responsibility Model' (Operations): Clarifies who patches guest OS and configures firewalls."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is kube-proxy: Maintains iptables/IPVS rules on each node for Service traffic routing.",
    "example": "Forwards Service virtual IP traffic to healthy Pods",
    "examTrap": "Does not launch containers directly",
    "keyTakeaway": "kube-proxy: Maintains iptables/IPVS rules on each node for Service traffic routing",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q118",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-config"
    ],
    "topic": "Kubernetes",
    "subtopic": "Config",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Stores non-sensitive configuration key-value pairs decoupled from images'?",
    "options": [
      {
        "id": "opt-01",
        "text": "docker exec -it",
        "explanation": "Incorrect. Refers to 'docker exec -it' (Docker): Inspect live app with docker exec -it web bash."
      },
      {
        "id": "opt-02",
        "text": "Linux cgroups",
        "explanation": "Incorrect. Refers to 'Linux cgroups' (Virtualization): Stops one runaway container from starving the host."
      },
      {
        "id": "opt-03",
        "text": "ConfigMap",
        "explanation": "Correct. ConfigMap matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "SSH Key Pair",
        "explanation": "Incorrect. Refers to 'SSH Key Pair' (OpenStack): Login via ssh -i key.pem ubuntu@<ip>."
      },
      {
        "id": "opt-05",
        "text": "WORKDIR",
        "explanation": "Incorrect. Refers to 'WORKDIR' (Docker): Avoids chained cd /app && commands."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is ConfigMap: Stores non-sensitive configuration key-value pairs decoupled from images.",
    "example": "Inject settings as env vars or files without rebuild",
    "examTrap": "Never store passwords in plain ConfigMaps",
    "keyTakeaway": "ConfigMap: Stores non-sensitive configuration key-value pairs decoupled from images",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q119",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-config"
    ],
    "topic": "Kubernetes",
    "subtopic": "Config",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Stores sensitive data (passwords/tokens/TLS) base64-encoded for Pod injection'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Docker Bridge Network",
        "explanation": "Incorrect. Refers to 'Docker Bridge Network' (Docker): User-defined bridges give automatic DNS by name."
      },
      {
        "id": "opt-02",
        "text": "Docker Volume",
        "explanation": "Incorrect. Refers to 'Docker Volume' (Docker): Preserves database files across restarts/deletes."
      },
      {
        "id": "opt-03",
        "text": "Kubernetes Secret",
        "explanation": "Correct. Kubernetes Secret matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "etcd",
        "explanation": "Incorrect. Refers to 'etcd' (Kubernetes): Back up regularly for disaster recovery."
      },
      {
        "id": "opt-05",
        "text": "Floating IP",
        "explanation": "Incorrect. Refers to 'Floating IP' (OpenStack): Enables external SSH/HTTP access to tenant VMs."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is Kubernetes Secret: Stores sensitive data (passwords/tokens/TLS) base64-encoded for Pod injection.",
    "example": "Enable encryption-at-rest in etcd for production",
    "examTrap": "Base64 encoding is NOT encryption",
    "keyTakeaway": "Kubernetes Secret: Stores sensitive data (passwords/tokens/TLS) base64-encoded for Pod injection",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q120",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-organization"
    ],
    "topic": "Kubernetes",
    "subtopic": "Organization",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Virtual partition isolating names, quotas, and RBAC for teams/envs'?",
    "options": [
      {
        "id": "opt-01",
        "text": "etcd",
        "explanation": "Incorrect. Refers to 'etcd' (Kubernetes): Back up regularly for disaster recovery."
      },
      {
        "id": "opt-02",
        "text": "Namespace",
        "explanation": "Correct. Namespace matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "OpenStack Keystone",
        "explanation": "Incorrect. Refers to 'OpenStack Keystone' (OpenStack): Authorizes every API call across OpenStack services."
      },
      {
        "id": "opt-04",
        "text": "Measured Service",
        "explanation": "Incorrect. Refers to 'Measured Service' (Cloud Fundamentals): Tracks exact monthly spend per team."
      },
      {
        "id": "opt-05",
        "text": "OpenStack Neutron",
        "explanation": "Incorrect. Refers to 'OpenStack Neutron' (OpenStack): Connects private tenant networks externally."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is Namespace: Virtual partition isolating names, quotas, and RBAC for teams/envs.",
    "example": "Separate dev, staging, and prod in one cluster",
    "examTrap": "Namespaces alone do not isolate network traffic",
    "keyTakeaway": "Namespace: Virtual partition isolating names, quotas, and RBAC for teams/envs",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q121",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-deployment"
    ],
    "topic": "Kubernetes",
    "subtopic": "Deployment",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Gradually replaces old Pods with new ones maintaining zero downtime'?",
    "options": [
      {
        "id": "opt-01",
        "text": "kube-scheduler",
        "explanation": "Incorrect. Refers to 'kube-scheduler' (Kubernetes): Matches CPU/RAM requests, affinity, and taints."
      },
      {
        "id": "opt-02",
        "text": "Rolling Update",
        "explanation": "Correct. Rolling Update matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "kubelet",
        "explanation": "Incorrect. Refers to 'kubelet' (Kubernetes): Reports node and Pod health to control plane."
      },
      {
        "id": "opt-04",
        "text": "On-Demand Self-Service",
        "explanation": "Incorrect. Refers to 'On-Demand Self-Service' (Cloud Fundamentals): Spin up VMs or buckets in seconds via console/API."
      },
      {
        "id": "opt-05",
        "text": "KVM",
        "explanation": "Incorrect. Refers to 'KVM' (Virtualization): Default hypervisor behind most OpenStack clouds."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is Rolling Update: Gradually replaces old Pods with new ones maintaining zero downtime.",
    "example": "Default Kubernetes Deployment update strategy",
    "examTrap": "Configure readiness probes to guard live traffic",
    "keyTakeaway": "Rolling Update: Gradually replaces old Pods with new ones maintaining zero downtime",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q122",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-probes"
    ],
    "topic": "Kubernetes",
    "subtopic": "Probes",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Readiness controls Service traffic routing; Liveness restarts stuck containers'?",
    "options": [
      {
        "id": "opt-01",
        "text": "OpenStack Cinder",
        "explanation": "Incorrect. Refers to 'OpenStack Cinder' (OpenStack): Retains DB files even after VM termination."
      },
      {
        "id": "opt-02",
        "text": "Readiness vs Liveness Probe",
        "explanation": "Correct. Readiness vs Liveness Probe matches this exact definition."
      },
      {
        "id": "opt-03",
        "text": "VM Sprawl",
        "explanation": "Incorrect. Refers to 'VM Sprawl' (Virtualization): Wastes budget and widens attack surface."
      },
      {
        "id": "opt-04",
        "text": "COPY vs ADD",
        "explanation": "Incorrect. Refers to 'COPY vs ADD' (Docker): Prefer COPY for predictable transparent builds."
      },
      {
        "id": "opt-05",
        "text": "AWS EC2 & S3",
        "explanation": "Incorrect. Refers to 'AWS EC2 & S3' (Cloud Vendors): Core IaaS blocks for apps and backups."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "The described concept is Readiness vs Liveness Probe: Readiness controls Service traffic routing; Liveness restarts stuck containers.",
    "example": "Prevents routing to warming-up or deadlocked apps",
    "examTrap": "Failing readiness removes Pod from Endpoints without restart",
    "keyTakeaway": "Readiness vs Liveness Probe: Readiness controls Service traffic routing; Liveness restarts stuck containers",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q123",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-cli"
    ],
    "topic": "Kubernetes",
    "subtopic": "CLI",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Declaratively creates/updates cluster objects from a YAML manifest'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Readiness vs Liveness Probe",
        "explanation": "Incorrect. Refers to 'Readiness vs Liveness Probe' (Kubernetes): Prevents routing to warming-up or deadlocked apps."
      },
      {
        "id": "opt-02",
        "text": "OpenStack Neutron",
        "explanation": "Incorrect. Refers to 'OpenStack Neutron' (OpenStack): Connects private tenant networks externally."
      },
      {
        "id": "opt-03",
        "text": "docker logs",
        "explanation": "Incorrect. Refers to 'docker logs' (Docker): First diagnostic command for crashed containers."
      },
      {
        "id": "opt-04",
        "text": "kubectl apply -f",
        "explanation": "Correct. kubectl apply -f matches this exact definition."
      },
      {
        "id": "opt-05",
        "text": "Linux cgroups",
        "explanation": "Incorrect. Refers to 'Linux cgroups' (Virtualization): Stops one runaway container from starving the host."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "The described concept is kubectl apply -f: Declaratively creates/updates cluster objects from a YAML manifest.",
    "example": "Standard reproducible GitOps deployment workflow",
    "examTrap": "Do not confuse apply with delete",
    "keyTakeaway": "kubectl apply -f: Declaratively creates/updates cluster objects from a YAML manifest",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q124",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-scaling"
    ],
    "topic": "Kubernetes",
    "subtopic": "Scaling",
    "difficulty": "Medium",
    "questionType": "Conceptual",
    "question": "Which term or construct corresponds to: 'Auto-scales Pod replica count using CPU/memory or custom metrics'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Measured Service",
        "explanation": "Incorrect. Refers to 'Measured Service' (Cloud Fundamentals): Tracks exact monthly spend per team."
      },
      {
        "id": "opt-02",
        "text": "SSH Key Pair",
        "explanation": "Incorrect. Refers to 'SSH Key Pair' (OpenStack): Login via ssh -i key.pem ubuntu@<ip>."
      },
      {
        "id": "opt-03",
        "text": "Horizontal Pod Autoscaler (HPA)",
        "explanation": "Correct. Horizontal Pod Autoscaler (HPA) matches this exact definition."
      },
      {
        "id": "opt-04",
        "text": "kubectl apply -f",
        "explanation": "Incorrect. Refers to 'kubectl apply -f' (Kubernetes): Standard reproducible GitOps deployment workflow."
      },
      {
        "id": "opt-05",
        "text": "docker logs",
        "explanation": "Incorrect. Refers to 'docker logs' (Docker): First diagnostic command for crashed containers."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "The described concept is Horizontal Pod Autoscaler (HPA): Auto-scales Pod replica count using CPU/memory or custom metrics.",
    "example": "Handles traffic spikes and scales down when idle",
    "examTrap": "Requires metrics-server and resource requests",
    "keyTakeaway": "Horizontal Pod Autoscaler (HPA): Auto-scales Pod replica count using CPU/memory or custom metrics",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q125",
    "subjectId": "cloud",
    "moduleId": "cloud-m1",
    "topicIds": [
      "cloud-m1"
    ],
    "subtopicIds": [
      "cloud-m1-nist"
    ],
    "topic": "Cloud Fundamentals",
    "subtopic": "NIST",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Cloud Fundamentals workflow, why or when is **On-Demand Self-Service** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Examples: App Engine, Azure App Service, Heroku",
        "explanation": "Incorrect. Refers to 'Platform as a Service (PaaS)' (Service Models): Examples: App Engine, Azure App Service, Heroku."
      },
      {
        "id": "opt-02",
        "text": "Reports node and Pod health to control plane",
        "explanation": "Incorrect. Refers to 'kubelet' (Kubernetes): Reports node and Pod health to control plane."
      },
      {
        "id": "opt-03",
        "text": "Handles traffic spikes and scales down when idle",
        "explanation": "Incorrect. Refers to 'Horizontal Pod Autoscaler (HPA)' (Kubernetes): Handles traffic spikes and scales down when idle."
      },
      {
        "id": "opt-04",
        "text": "Spin up VMs or buckets in seconds via console/API",
        "explanation": "Correct practical application of On-Demand Self-Service."
      },
      {
        "id": "opt-05",
        "text": "Boosts disk and network I/O inside VMs",
        "explanation": "Incorrect. Refers to 'Paravirtualization' (Virtualization): Boosts disk and network I/O inside VMs."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "In practice, On-Demand Self-Service is used for: Spin up VMs or buckets in seconds via console/API.",
    "example": "Spin up VMs or buckets in seconds via console/API",
    "examTrap": "Requires no manual support tickets",
    "keyTakeaway": "On-Demand Self-Service: Provision compute/storage automatically without human provider intervention",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q126",
    "subjectId": "cloud",
    "moduleId": "cloud-m1",
    "topicIds": [
      "cloud-m1"
    ],
    "subtopicIds": [
      "cloud-m1-nist"
    ],
    "topic": "Cloud Fundamentals",
    "subtopic": "NIST",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Cloud Fundamentals workflow, why or when is **Rapid Elasticity** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Auto-scale web servers during traffic spikes",
        "explanation": "Correct practical application of Rapid Elasticity."
      },
      {
        "id": "opt-02",
        "text": "Retains DB files even after VM termination",
        "explanation": "Incorrect. Refers to 'OpenStack Cinder' (OpenStack): Retains DB files even after VM termination."
      },
      {
        "id": "opt-03",
        "text": "Sets reliability targets when selecting cloud vendors",
        "explanation": "Incorrect. Refers to 'SLA (Service Level Agreement)' (Operations): Sets reliability targets when selecting cloud vendors."
      },
      {
        "id": "opt-04",
        "text": "Only component communicating directly with etcd",
        "explanation": "Incorrect. Refers to 'kube-apiserver' (Kubernetes): Only component communicating directly with etcd."
      },
      {
        "id": "opt-05",
        "text": "Avoids chained cd /app && commands",
        "explanation": "Incorrect. Refers to 'WORKDIR' (Docker): Avoids chained cd /app && commands."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, Rapid Elasticity is used for: Auto-scale web servers during traffic spikes.",
    "example": "Auto-scale web servers during traffic spikes",
    "examTrap": "Differs from static over-provisioning",
    "keyTakeaway": "Rapid Elasticity: Scale compute outward or inward quickly to match fluctuating demand",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q127",
    "subjectId": "cloud",
    "moduleId": "cloud-m1",
    "topicIds": [
      "cloud-m1"
    ],
    "subtopicIds": [
      "cloud-m1-nist"
    ],
    "topic": "Cloud Fundamentals",
    "subtopic": "NIST",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Cloud Fundamentals workflow, why or when is **Measured Service** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Use RAID 1 for OS/configs; RAID 0 for scratch",
        "explanation": "Incorrect. Refers to 'RAID 0 vs RAID 1' (Storage): Use RAID 1 for OS/configs; RAID 0 for scratch."
      },
      {
        "id": "opt-02",
        "text": "Tracks exact monthly spend per team",
        "explanation": "Correct practical application of Measured Service."
      },
      {
        "id": "opt-03",
        "text": "Avoids chained cd /app && commands",
        "explanation": "Incorrect. Refers to 'WORKDIR' (Docker): Avoids chained cd /app && commands."
      },
      {
        "id": "opt-04",
        "text": "Shrinks build transfer and keeps secrets out of images",
        "explanation": "Incorrect. Refers to '.dockerignore' (Docker): Shrinks build transfer and keeps secrets out of images."
      },
      {
        "id": "opt-05",
        "text": "Authorizes every API call across OpenStack services",
        "explanation": "Incorrect. Refers to 'OpenStack Keystone' (OpenStack): Authorizes every API call across OpenStack services."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, Measured Service is used for: Tracks exact monthly spend per team.",
    "example": "Tracks exact monthly spend per team",
    "examTrap": "Flat fixed lease ignoring idle time is not measured service",
    "keyTakeaway": "Measured Service: Meters resource usage (vCPU-hrs, GB, requests) for pay-per-use billing",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q128",
    "subjectId": "cloud",
    "moduleId": "cloud-m1",
    "topicIds": [
      "cloud-m1"
    ],
    "subtopicIds": [
      "cloud-m1-nist"
    ],
    "topic": "Cloud Fundamentals",
    "subtopic": "NIST",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Cloud Fundamentals workflow, why or when is **Resource Pooling** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Wastes budget and widens attack surface",
        "explanation": "Incorrect. Refers to 'VM Sprawl' (Virtualization): Wastes budget and widens attack surface."
      },
      {
        "id": "opt-02",
        "text": "Login via ssh -i key.pem ubuntu@<ip>",
        "explanation": "Incorrect. Refers to 'SSH Key Pair' (OpenStack): Login via ssh -i key.pem ubuntu@<ip>."
      },
      {
        "id": "opt-03",
        "text": "Enable encryption-at-rest in etcd for production",
        "explanation": "Incorrect. Refers to 'Kubernetes Secret' (Kubernetes): Enable encryption-at-rest in etcd for production."
      },
      {
        "id": "opt-04",
        "text": "Maximizes utilization with tenant isolation",
        "explanation": "Correct practical application of Resource Pooling."
      },
      {
        "id": "opt-05",
        "text": "Schedules VMs onto healthy hypervisor nodes",
        "explanation": "Incorrect. Refers to 'OpenStack Nova' (OpenStack): Schedules VMs onto healthy hypervisor nodes."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "In practice, Resource Pooling is used for: Maximizes utilization with tenant isolation.",
    "example": "Maximizes utilization with tenant isolation",
    "examTrap": "Tenants generally do not pick the exact physical rack",
    "keyTakeaway": "Resource Pooling: Multi-tenant dynamic assignment of physical compute/storage across customers",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q129",
    "subjectId": "cloud",
    "moduleId": "cloud-m1",
    "topicIds": [
      "cloud-m1"
    ],
    "subtopicIds": [
      "cloud-m1-economics"
    ],
    "topic": "Cloud Fundamentals",
    "subtopic": "Economics",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Cloud Fundamentals workflow, why or when is **CapEx vs OpEx** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Improves financial agility for startups and labs",
        "explanation": "Correct practical application of CapEx vs OpEx."
      },
      {
        "id": "opt-02",
        "text": "Run stock Ubuntu or Windows Server guests safely",
        "explanation": "Incorrect. Refers to 'Full Virtualization' (Virtualization): Run stock Ubuntu or Windows Server guests safely."
      },
      {
        "id": "opt-03",
        "text": "Avoids chained cd /app && commands",
        "explanation": "Incorrect. Refers to 'WORKDIR' (Docker): Avoids chained cd /app && commands."
      },
      {
        "id": "opt-04",
        "text": "Tracks exact monthly spend per team",
        "explanation": "Incorrect. Refers to 'Measured Service' (Cloud Fundamentals): Tracks exact monthly spend per team."
      },
      {
        "id": "opt-05",
        "text": "Provides Ubuntu 22.04 base images for VM launch",
        "explanation": "Incorrect. Refers to 'OpenStack Glance' (OpenStack): Provides Ubuntu 22.04 base images for VM launch."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, CapEx vs OpEx is used for: Improves financial agility for startups and labs.",
    "example": "Improves financial agility for startups and labs",
    "examTrap": "Idle always-on VMs can still exceed on-prem costs",
    "keyTakeaway": "CapEx vs OpEx: Shifts from upfront hardware purchases (CapEx) to variable pay-as-you-go (OpEx)",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q130",
    "subjectId": "cloud",
    "moduleId": "cloud-m1",
    "topicIds": [
      "cloud-m1"
    ],
    "subtopicIds": [
      "cloud-m1-aws"
    ],
    "topic": "Cloud Vendors",
    "subtopic": "AWS",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Cloud Vendors workflow, why or when is **AWS EC2 & S3** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Core IaaS blocks for apps and backups",
        "explanation": "Correct practical application of AWS EC2 & S3."
      },
      {
        "id": "opt-02",
        "text": "Standard reproducible GitOps deployment workflow",
        "explanation": "Incorrect. Refers to 'kubectl apply -f' (Kubernetes): Standard reproducible GitOps deployment workflow."
      },
      {
        "id": "opt-03",
        "text": "Boosts density when VMs are mostly idle",
        "explanation": "Incorrect. Refers to 'Overcommitment' (Virtualization): Boosts density when VMs are mostly idle."
      },
      {
        "id": "opt-04",
        "text": "Provides Ubuntu 22.04 base images for VM launch",
        "explanation": "Incorrect. Refers to 'OpenStack Glance' (OpenStack): Provides Ubuntu 22.04 base images for VM launch."
      },
      {
        "id": "opt-05",
        "text": "Prefer COPY for predictable transparent builds",
        "explanation": "Incorrect. Refers to 'COPY vs ADD' (Docker): Prefer COPY for predictable transparent builds."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, AWS EC2 & S3 is used for: Core IaaS blocks for apps and backups.",
    "example": "Core IaaS blocks for apps and backups",
    "examTrap": "S3 is object storage, not a POSIX local disk",
    "keyTakeaway": "AWS EC2 & S3: Elastic Compute Cloud (VMs) and Simple Storage Service (object storage)",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q131",
    "subjectId": "cloud",
    "moduleId": "cloud-m1",
    "topicIds": [
      "cloud-m1"
    ],
    "subtopicIds": [
      "cloud-m1-azure/gcp"
    ],
    "topic": "Cloud Vendors",
    "subtopic": "Azure/GCP",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Cloud Vendors workflow, why or when is **Azure VMs & GCP Compute Engine** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Preserves database files across restarts/deletes",
        "explanation": "Incorrect. Refers to 'Docker Volume' (Docker): Preserves database files across restarts/deletes."
      },
      {
        "id": "opt-02",
        "text": "Off-site backups, RAID volumes, and archives",
        "explanation": "Incorrect. Refers to 'Storage as a Service (StaaS)' (Service Models): Off-site backups, RAID volumes, and archives."
      },
      {
        "id": "opt-03",
        "text": "Meets strict compliance and data sovereignty needs",
        "explanation": "Incorrect. Refers to 'Private Cloud' (Deployment Models): Meets strict compliance and data sovereignty needs."
      },
      {
        "id": "opt-04",
        "text": "Deploy Linux/Windows servers across global regions",
        "explanation": "Correct practical application of Azure VMs & GCP Compute Engine."
      },
      {
        "id": "opt-05",
        "text": "Inspect live app with docker exec -it web bash",
        "explanation": "Incorrect. Refers to 'docker exec -it' (Docker): Inspect live app with docker exec -it web bash."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "In practice, Azure VMs & GCP Compute Engine is used for: Deploy Linux/Windows servers across global regions.",
    "example": "Deploy Linux/Windows servers across global regions",
    "examTrap": "Do not confuse IaaS VMs with serverless functions",
    "keyTakeaway": "Azure VMs & GCP Compute Engine: Flagship IaaS virtual machine services from Microsoft and Google",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q132",
    "subjectId": "cloud",
    "moduleId": "cloud-m2",
    "topicIds": [
      "cloud-m2"
    ],
    "subtopicIds": [
      "cloud-m2-hypervisor"
    ],
    "topic": "Virtualization",
    "subtopic": "Hypervisor",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Virtualization workflow, why or when is **KVM** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Only component communicating directly with etcd",
        "explanation": "Incorrect. Refers to 'kube-apiserver' (Kubernetes): Only component communicating directly with etcd."
      },
      {
        "id": "opt-02",
        "text": "Off-site backups, RAID volumes, and archives",
        "explanation": "Incorrect. Refers to 'Storage as a Service (StaaS)' (Service Models): Off-site backups, RAID volumes, and archives."
      },
      {
        "id": "opt-03",
        "text": "Examples: App Engine, Azure App Service, Heroku",
        "explanation": "Incorrect. Refers to 'Platform as a Service (PaaS)' (Service Models): Examples: App Engine, Azure App Service, Heroku."
      },
      {
        "id": "opt-04",
        "text": "Default hypervisor behind most OpenStack clouds",
        "explanation": "Correct practical application of KVM."
      },
      {
        "id": "opt-05",
        "text": "Low upfront cost and massive global scale",
        "explanation": "Incorrect. Refers to 'Public Cloud' (Deployment Models): Low upfront cost and massive global scale."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "In practice, KVM is used for: Default hypervisor behind most OpenStack clouds.",
    "example": "Default hypervisor behind most OpenStack clouds",
    "examTrap": "Requires BIOS virtualization enabled",
    "keyTakeaway": "KVM: Open-source Type 1 virtualization built into Linux kernel using VT-x/AMD-V",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q133",
    "subjectId": "cloud",
    "moduleId": "cloud-m2",
    "topicIds": [
      "cloud-m2"
    ],
    "subtopicIds": [
      "cloud-m2-hypervisor"
    ],
    "topic": "Virtualization",
    "subtopic": "Hypervisor",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Virtualization workflow, why or when is **Full Virtualization** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Core IaaS blocks for apps and backups",
        "explanation": "Incorrect. Refers to 'AWS EC2 & S3' (Cloud Vendors): Core IaaS blocks for apps and backups."
      },
      {
        "id": "opt-02",
        "text": "Run stock Ubuntu or Windows Server guests safely",
        "explanation": "Correct practical application of Full Virtualization."
      },
      {
        "id": "opt-03",
        "text": "Preserves database files across restarts/deletes",
        "explanation": "Incorrect. Refers to 'Docker Volume' (Docker): Preserves database files across restarts/deletes."
      },
      {
        "id": "opt-04",
        "text": "Inject settings as env vars or files without rebuild",
        "explanation": "Incorrect. Refers to 'ConfigMap' (Kubernetes): Inject settings as env vars or files without rebuild."
      },
      {
        "id": "opt-05",
        "text": "Prefer COPY for predictable transparent builds",
        "explanation": "Incorrect. Refers to 'COPY vs ADD' (Docker): Prefer COPY for predictable transparent builds."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, Full Virtualization is used for: Run stock Ubuntu or Windows Server guests safely.",
    "example": "Run stock Ubuntu or Windows Server guests safely",
    "examTrap": "Higher overhead than OS-level containers",
    "keyTakeaway": "Full Virtualization: Emulates hardware completely so unmodified guest OSes run in isolated VMs",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q134",
    "subjectId": "cloud",
    "moduleId": "cloud-m2",
    "topicIds": [
      "cloud-m2"
    ],
    "subtopicIds": [
      "cloud-m2-hypervisor"
    ],
    "topic": "Virtualization",
    "subtopic": "Hypervisor",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Virtualization workflow, why or when is **Paravirtualization** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Run stock Ubuntu or Windows Server guests safely",
        "explanation": "Incorrect. Refers to 'Full Virtualization' (Virtualization): Run stock Ubuntu or Windows Server guests safely."
      },
      {
        "id": "opt-02",
        "text": "Retains DB files even after VM termination",
        "explanation": "Incorrect. Refers to 'OpenStack Cinder' (OpenStack): Retains DB files even after VM termination."
      },
      {
        "id": "opt-03",
        "text": "Clarifies who patches guest OS and configures firewalls",
        "explanation": "Incorrect. Refers to 'Shared Responsibility Model' (Operations): Clarifies who patches guest OS and configures firewalls."
      },
      {
        "id": "opt-04",
        "text": "Prefer COPY for predictable transparent builds",
        "explanation": "Incorrect. Refers to 'COPY vs ADD' (Docker): Prefer COPY for predictable transparent builds."
      },
      {
        "id": "opt-05",
        "text": "Boosts disk and network I/O inside VMs",
        "explanation": "Correct practical application of Paravirtualization."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, Paravirtualization is used for: Boosts disk and network I/O inside VMs.",
    "example": "Boosts disk and network I/O inside VMs",
    "examTrap": "Requires paravirt drivers or guest kernel support",
    "keyTakeaway": "Paravirtualization: Modified guest OS communicates with hypervisor via efficient hypercalls (VirtIO)",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q135",
    "subjectId": "cloud",
    "moduleId": "cloud-m2",
    "topicIds": [
      "cloud-m2"
    ],
    "subtopicIds": [
      "cloud-m2-os-virtualization"
    ],
    "topic": "Virtualization",
    "subtopic": "OS Virtualization",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Virtualization workflow, why or when is **Linux Namespaces** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Maximizes utilization with tenant isolation",
        "explanation": "Incorrect. Refers to 'Resource Pooling' (Cloud Fundamentals): Maximizes utilization with tenant isolation."
      },
      {
        "id": "opt-02",
        "text": "Schedules VMs onto healthy hypervisor nodes",
        "explanation": "Incorrect. Refers to 'OpenStack Nova' (OpenStack): Schedules VMs onto healthy hypervisor nodes."
      },
      {
        "id": "opt-03",
        "text": "Off-site backups, RAID volumes, and archives",
        "explanation": "Incorrect. Refers to 'Storage as a Service (StaaS)' (Service Models): Off-site backups, RAID volumes, and archives."
      },
      {
        "id": "opt-04",
        "text": "Makes each container feel like an isolated host",
        "explanation": "Correct practical application of Linux Namespaces."
      },
      {
        "id": "opt-05",
        "text": "Enables external SSH/HTTP access to tenant VMs",
        "explanation": "Incorrect. Refers to 'Floating IP' (OpenStack): Enables external SSH/HTTP access to tenant VMs."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "In practice, Linux Namespaces is used for: Makes each container feel like an isolated host.",
    "example": "Makes each container feel like an isolated host",
    "examTrap": "Namespaces isolate; cgroups limit resources",
    "keyTakeaway": "Linux Namespaces: Isolates PID, network, mount, hostname, IPC, and user views per container",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 2 & 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q136",
    "subjectId": "cloud",
    "moduleId": "cloud-m2",
    "topicIds": [
      "cloud-m2"
    ],
    "subtopicIds": [
      "cloud-m2-os-virtualization"
    ],
    "topic": "Virtualization",
    "subtopic": "OS Virtualization",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Virtualization workflow, why or when is **Linux cgroups** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Stops one runaway container from starving the host",
        "explanation": "Correct practical application of Linux cgroups."
      },
      {
        "id": "opt-02",
        "text": "Reports node and Pod health to control plane",
        "explanation": "Incorrect. Refers to 'kubelet' (Kubernetes): Reports node and Pod health to control plane."
      },
      {
        "id": "opt-03",
        "text": "Balances efficiency, read speed, and redundancy",
        "explanation": "Incorrect. Refers to 'RAID 5' (Storage): Balances efficiency, read speed, and redundancy."
      },
      {
        "id": "opt-04",
        "text": "Speeds rebuilds when only app code changes",
        "explanation": "Incorrect. Refers to 'Docker Image Layers' (Docker): Speeds rebuilds when only app code changes."
      },
      {
        "id": "opt-05",
        "text": "Prefer COPY for predictable transparent builds",
        "explanation": "Incorrect. Refers to 'COPY vs ADD' (Docker): Prefer COPY for predictable transparent builds."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, Linux cgroups is used for: Stops one runaway container from starving the host.",
    "example": "Stops one runaway container from starving the host",
    "examTrap": "Do not confuse cgroups with namespaces",
    "keyTakeaway": "Linux cgroups: Limits, accounts for, and prioritizes CPU, RAM, and I/O per container",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 2 & 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q137",
    "subjectId": "cloud",
    "moduleId": "cloud-m2",
    "topicIds": [
      "cloud-m2"
    ],
    "subtopicIds": [
      "cloud-m2-snapshots"
    ],
    "topic": "Virtualization",
    "subtopic": "Snapshots",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Virtualization workflow, why or when is **VM Snapshot** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Connects private tenant networks externally",
        "explanation": "Incorrect. Refers to 'OpenStack Neutron' (OpenStack): Connects private tenant networks externally."
      },
      {
        "id": "opt-02",
        "text": "Boosts disk and network I/O inside VMs",
        "explanation": "Incorrect. Refers to 'Paravirtualization' (Virtualization): Boosts disk and network I/O inside VMs."
      },
      {
        "id": "opt-03",
        "text": "Provides Ubuntu 22.04 base images for VM launch",
        "explanation": "Incorrect. Refers to 'OpenStack Glance' (OpenStack): Provides Ubuntu 22.04 base images for VM launch."
      },
      {
        "id": "opt-04",
        "text": "Preserves database files across restarts/deletes",
        "explanation": "Incorrect. Refers to 'Docker Volume' (Docker): Preserves database files across restarts/deletes."
      },
      {
        "id": "opt-05",
        "text": "Take before risky OS upgrades or kernel patching",
        "explanation": "Correct practical application of VM Snapshot."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, VM Snapshot is used for: Take before risky OS upgrades or kernel patching.",
    "example": "Take before risky OS upgrades or kernel patching",
    "examTrap": "Snapshots are NOT off-site backups",
    "keyTakeaway": "VM Snapshot: Point-in-time capture of a VM disk state for quick rollback",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q138",
    "subjectId": "cloud",
    "moduleId": "cloud-m2",
    "topicIds": [
      "cloud-m2"
    ],
    "subtopicIds": [
      "cloud-m2-provisioning"
    ],
    "topic": "Virtualization",
    "subtopic": "Provisioning",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Virtualization workflow, why or when is **Overcommitment** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "First diagnostic command for crashed containers",
        "explanation": "Incorrect. Refers to 'docker logs' (Docker): First diagnostic command for crashed containers."
      },
      {
        "id": "opt-02",
        "text": "Listens for CLI requests from docker client",
        "explanation": "Incorrect. Refers to 'Docker Daemon (dockerd)' (Docker): Listens for CLI requests from docker client."
      },
      {
        "id": "opt-03",
        "text": "Boosts density when VMs are mostly idle",
        "explanation": "Correct practical application of Overcommitment."
      },
      {
        "id": "opt-04",
        "text": "Core IaaS blocks for apps and backups",
        "explanation": "Incorrect. Refers to 'AWS EC2 & S3' (Cloud Vendors): Core IaaS blocks for apps and backups."
      },
      {
        "id": "opt-05",
        "text": "Clarifies who patches guest OS and configures firewalls",
        "explanation": "Incorrect. Refers to 'Shared Responsibility Model' (Operations): Clarifies who patches guest OS and configures firewalls."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, Overcommitment is used for: Boosts density when VMs are mostly idle.",
    "example": "Boosts density when VMs are mostly idle",
    "examTrap": "Heavy memory overcommit causes thrashing",
    "keyTakeaway": "Overcommitment: Allocating more total vCPUs/RAM to VMs than physically installed",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q139",
    "subjectId": "cloud",
    "moduleId": "cloud-m2",
    "topicIds": [
      "cloud-m2"
    ],
    "subtopicIds": [
      "cloud-m2-challenges"
    ],
    "topic": "Virtualization",
    "subtopic": "Challenges",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Virtualization workflow, why or when is **VM Sprawl** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Enables external SSH/HTTP access to tenant VMs",
        "explanation": "Incorrect. Refers to 'Floating IP' (OpenStack): Enables external SSH/HTTP access to tenant VMs."
      },
      {
        "id": "opt-02",
        "text": "Wastes budget and widens attack surface",
        "explanation": "Correct practical application of VM Sprawl."
      },
      {
        "id": "opt-03",
        "text": "Take before risky OS upgrades or kernel patching",
        "explanation": "Incorrect. Refers to 'VM Snapshot' (Virtualization): Take before risky OS upgrades or kernel patching."
      },
      {
        "id": "opt-04",
        "text": "Spin up VMs or buckets in seconds via console/API",
        "explanation": "Incorrect. Refers to 'On-Demand Self-Service' (Cloud Fundamentals): Spin up VMs or buckets in seconds via console/API."
      },
      {
        "id": "opt-05",
        "text": "Use RAID 1 for OS/configs; RAID 0 for scratch",
        "explanation": "Incorrect. Refers to 'RAID 0 vs RAID 1' (Storage): Use RAID 1 for OS/configs; RAID 0 for scratch."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, VM Sprawl is used for: Wastes budget and widens attack surface.",
    "example": "Wastes budget and widens attack surface",
    "examTrap": "Prevented via quotas, tagging, and cleanup",
    "keyTakeaway": "VM Sprawl: Uncontrolled growth of forgotten, idle, or unpatched VMs",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q140",
    "subjectId": "cloud",
    "moduleId": "cloud-m3",
    "topicIds": [
      "cloud-m3"
    ],
    "subtopicIds": [
      "cloud-m3-compute"
    ],
    "topic": "OpenStack",
    "subtopic": "Compute",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical OpenStack workflow, why or when is **OpenStack Nova** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "User-defined bridges give automatic DNS by name",
        "explanation": "Incorrect. Refers to 'Docker Bridge Network' (Docker): User-defined bridges give automatic DNS by name."
      },
      {
        "id": "opt-02",
        "text": "Prevents routing to warming-up or deadlocked apps",
        "explanation": "Incorrect. Refers to 'Readiness vs Liveness Probe' (Kubernetes): Prevents routing to warming-up or deadlocked apps."
      },
      {
        "id": "opt-03",
        "text": "Schedules VMs onto healthy hypervisor nodes",
        "explanation": "Correct practical application of OpenStack Nova."
      },
      {
        "id": "opt-04",
        "text": "Default Kubernetes Deployment update strategy",
        "explanation": "Incorrect. Refers to 'Rolling Update' (Kubernetes): Default Kubernetes Deployment update strategy."
      },
      {
        "id": "opt-05",
        "text": "Low upfront cost and massive global scale",
        "explanation": "Incorrect. Refers to 'Public Cloud' (Deployment Models): Low upfront cost and massive global scale."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, OpenStack Nova is used for: Schedules VMs onto healthy hypervisor nodes.",
    "example": "Schedules VMs onto healthy hypervisor nodes",
    "examTrap": "Nova manages compute; Neutron handles networking",
    "keyTakeaway": "OpenStack Nova: Core compute service managing VM lifecycle (launch, pause, migrate, terminate)",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q141",
    "subjectId": "cloud",
    "moduleId": "cloud-m3",
    "topicIds": [
      "cloud-m3"
    ],
    "subtopicIds": [
      "cloud-m3-images"
    ],
    "topic": "OpenStack",
    "subtopic": "Images",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical OpenStack workflow, why or when is **OpenStack Glance** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Provides Ubuntu 22.04 base images for VM launch",
        "explanation": "Correct practical application of OpenStack Glance."
      },
      {
        "id": "opt-02",
        "text": "Schedules VMs onto healthy hypervisor nodes",
        "explanation": "Incorrect. Refers to 'OpenStack Nova' (OpenStack): Schedules VMs onto healthy hypervisor nodes."
      },
      {
        "id": "opt-03",
        "text": "Handles traffic spikes and scales down when idle",
        "explanation": "Incorrect. Refers to 'Horizontal Pod Autoscaler (HPA)' (Kubernetes): Handles traffic spikes and scales down when idle."
      },
      {
        "id": "opt-04",
        "text": "Use RAID 1 for OS/configs; RAID 0 for scratch",
        "explanation": "Incorrect. Refers to 'RAID 0 vs RAID 1' (Storage): Use RAID 1 for OS/configs; RAID 0 for scratch."
      },
      {
        "id": "opt-05",
        "text": "Connects private tenant networks externally",
        "explanation": "Incorrect. Refers to 'OpenStack Neutron' (OpenStack): Connects private tenant networks externally."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, OpenStack Glance is used for: Provides Ubuntu 22.04 base images for VM launch.",
    "example": "Provides Ubuntu 22.04 base images for VM launch",
    "examTrap": "Glance stores templates, not running VMs",
    "keyTakeaway": "OpenStack Glance: Image registry storing and serving VM OS disk templates",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q142",
    "subjectId": "cloud",
    "moduleId": "cloud-m3",
    "topicIds": [
      "cloud-m3"
    ],
    "subtopicIds": [
      "cloud-m3-networking"
    ],
    "topic": "OpenStack",
    "subtopic": "Networking",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical OpenStack workflow, why or when is **OpenStack Neutron** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Avoids chained cd /app && commands",
        "explanation": "Incorrect. Refers to 'WORKDIR' (Docker): Avoids chained cd /app && commands."
      },
      {
        "id": "opt-02",
        "text": "Retains DB files even after VM termination",
        "explanation": "Incorrect. Refers to 'OpenStack Cinder' (OpenStack): Retains DB files even after VM termination."
      },
      {
        "id": "opt-03",
        "text": "Preserves database files across restarts/deletes",
        "explanation": "Incorrect. Refers to 'Docker Volume' (Docker): Preserves database files across restarts/deletes."
      },
      {
        "id": "opt-04",
        "text": "Boosts disk and network I/O inside VMs",
        "explanation": "Incorrect. Refers to 'Paravirtualization' (Virtualization): Boosts disk and network I/O inside VMs."
      },
      {
        "id": "opt-05",
        "text": "Connects private tenant networks externally",
        "explanation": "Correct practical application of OpenStack Neutron."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, OpenStack Neutron is used for: Connects private tenant networks externally.",
    "example": "Connects private tenant networks externally",
    "examTrap": "Attach Floating IP for external SSH access",
    "keyTakeaway": "OpenStack Neutron: SDN service providing virtual networks, subnets, routers, and floating IPs",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q143",
    "subjectId": "cloud",
    "moduleId": "cloud-m3",
    "topicIds": [
      "cloud-m3"
    ],
    "subtopicIds": [
      "cloud-m3-storage"
    ],
    "topic": "OpenStack",
    "subtopic": "Storage",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical OpenStack workflow, why or when is **OpenStack Cinder** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Low upfront cost and massive global scale",
        "explanation": "Incorrect. Refers to 'Public Cloud' (Deployment Models): Low upfront cost and massive global scale."
      },
      {
        "id": "opt-02",
        "text": "Retains DB files even after VM termination",
        "explanation": "Correct practical application of OpenStack Cinder."
      },
      {
        "id": "opt-03",
        "text": "Preserves database files across restarts/deletes",
        "explanation": "Incorrect. Refers to 'Docker Volume' (Docker): Preserves database files across restarts/deletes."
      },
      {
        "id": "opt-04",
        "text": "Deploy Linux/Windows servers across global regions",
        "explanation": "Incorrect. Refers to 'Azure VMs & GCP Compute Engine' (Cloud Vendors): Deploy Linux/Windows servers across global regions."
      },
      {
        "id": "opt-05",
        "text": "Off-site backups, RAID volumes, and archives",
        "explanation": "Incorrect. Refers to 'Storage as a Service (StaaS)' (Service Models): Off-site backups, RAID volumes, and archives."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, OpenStack Cinder is used for: Retains DB files even after VM termination.",
    "example": "Retains DB files even after VM termination",
    "examTrap": "Ephemeral root disks vanish when VM is deleted",
    "keyTakeaway": "OpenStack Cinder: Persistent block storage attaching virtual volumes to VM instances",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q144",
    "subjectId": "cloud",
    "moduleId": "cloud-m3",
    "topicIds": [
      "cloud-m3"
    ],
    "subtopicIds": [
      "cloud-m3-identity"
    ],
    "topic": "OpenStack",
    "subtopic": "Identity",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical OpenStack workflow, why or when is **OpenStack Keystone** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Use RAID 1 for OS/configs; RAID 0 for scratch",
        "explanation": "Incorrect. Refers to 'RAID 0 vs RAID 1' (Storage): Use RAID 1 for OS/configs; RAID 0 for scratch."
      },
      {
        "id": "opt-02",
        "text": "Inject settings as env vars or files without rebuild",
        "explanation": "Incorrect. Refers to 'ConfigMap' (Kubernetes): Inject settings as env vars or files without rebuild."
      },
      {
        "id": "opt-03",
        "text": "Boosts disk and network I/O inside VMs",
        "explanation": "Incorrect. Refers to 'Paravirtualization' (Virtualization): Boosts disk and network I/O inside VMs."
      },
      {
        "id": "opt-04",
        "text": "Deploy Linux/Windows servers across global regions",
        "explanation": "Incorrect. Refers to 'Azure VMs & GCP Compute Engine' (Cloud Vendors): Deploy Linux/Windows servers across global regions."
      },
      {
        "id": "opt-05",
        "text": "Authorizes every API call across OpenStack services",
        "explanation": "Correct practical application of OpenStack Keystone."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, OpenStack Keystone is used for: Authorizes every API call across OpenStack services.",
    "example": "Authorizes every API call across OpenStack services",
    "examTrap": "CLI/Horizon calls fail without a Keystone token",
    "keyTakeaway": "OpenStack Keystone: Central identity service handling auth, tokens, roles, and service catalog",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q145",
    "subjectId": "cloud",
    "moduleId": "cloud-m3",
    "topicIds": [
      "cloud-m3"
    ],
    "subtopicIds": [
      "cloud-m3-access"
    ],
    "topic": "OpenStack",
    "subtopic": "Access",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical OpenStack workflow, why or when is **SSH Key Pair** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Clarifies who patches guest OS and configures firewalls",
        "explanation": "Incorrect. Refers to 'Shared Responsibility Model' (Operations): Clarifies who patches guest OS and configures firewalls."
      },
      {
        "id": "opt-02",
        "text": "Login via ssh -i key.pem ubuntu@<ip>",
        "explanation": "Correct practical application of SSH Key Pair."
      },
      {
        "id": "opt-03",
        "text": "Off-site backups, RAID volumes, and archives",
        "explanation": "Incorrect. Refers to 'Storage as a Service (StaaS)' (Service Models): Off-site backups, RAID volumes, and archives."
      },
      {
        "id": "opt-04",
        "text": "Deploy Linux/Windows servers across global regions",
        "explanation": "Incorrect. Refers to 'Azure VMs & GCP Compute Engine' (Cloud Vendors): Deploy Linux/Windows servers across global regions."
      },
      {
        "id": "opt-05",
        "text": "Schedules VMs onto healthy hypervisor nodes",
        "explanation": "Incorrect. Refers to 'OpenStack Nova' (OpenStack): Schedules VMs onto healthy hypervisor nodes."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, SSH Key Pair is used for: Login via ssh -i key.pem ubuntu@<ip>.",
    "example": "Login via ssh -i key.pem ubuntu@<ip>",
    "examTrap": "Protect private key with chmod 400",
    "keyTakeaway": "SSH Key Pair: Public/private key pair injected at VM launch for passwordless login",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q146",
    "subjectId": "cloud",
    "moduleId": "cloud-m3",
    "topicIds": [
      "cloud-m3"
    ],
    "subtopicIds": [
      "cloud-m3-ip-addressing"
    ],
    "topic": "OpenStack",
    "subtopic": "IP Addressing",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical OpenStack workflow, why or when is **Floating IP** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Boosts disk and network I/O inside VMs",
        "explanation": "Incorrect. Refers to 'Paravirtualization' (Virtualization): Boosts disk and network I/O inside VMs."
      },
      {
        "id": "opt-02",
        "text": "Provides Ubuntu 22.04 base images for VM launch",
        "explanation": "Incorrect. Refers to 'OpenStack Glance' (OpenStack): Provides Ubuntu 22.04 base images for VM launch."
      },
      {
        "id": "opt-03",
        "text": "Enables external SSH/HTTP access to tenant VMs",
        "explanation": "Correct practical application of Floating IP."
      },
      {
        "id": "opt-04",
        "text": "Boosts density when VMs are mostly idle",
        "explanation": "Incorrect. Refers to 'Overcommitment' (Virtualization): Boosts density when VMs are mostly idle."
      },
      {
        "id": "opt-05",
        "text": "Handles traffic spikes and scales down when idle",
        "explanation": "Incorrect. Refers to 'Horizontal Pod Autoscaler (HPA)' (Kubernetes): Handles traffic spikes and scales down when idle."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, Floating IP is used for: Enables external SSH/HTTP access to tenant VMs.",
    "example": "Enables external SSH/HTTP access to tenant VMs",
    "examTrap": "Does not alter the VM's internal interface IP",
    "keyTakeaway": "Floating IP: Publicly routable IP mapped via NAT to a VM's private tenant IP",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q147",
    "subjectId": "cloud",
    "moduleId": "cloud-m4",
    "topicIds": [
      "cloud-m4"
    ],
    "subtopicIds": [
      "cloud-m4-paas"
    ],
    "topic": "Service Models",
    "subtopic": "PaaS",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Service Models workflow, why or when is **Platform as a Service (PaaS)** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Connects private tenant networks externally",
        "explanation": "Incorrect. Refers to 'OpenStack Neutron' (OpenStack): Connects private tenant networks externally."
      },
      {
        "id": "opt-02",
        "text": "Examples: App Engine, Azure App Service, Heroku",
        "explanation": "Correct practical application of Platform as a Service (PaaS)."
      },
      {
        "id": "opt-03",
        "text": "Stops one runaway container from starving the host",
        "explanation": "Incorrect. Refers to 'Linux cgroups' (Virtualization): Stops one runaway container from starving the host."
      },
      {
        "id": "opt-04",
        "text": "Default Kubernetes Deployment update strategy",
        "explanation": "Incorrect. Refers to 'Rolling Update' (Kubernetes): Default Kubernetes Deployment update strategy."
      },
      {
        "id": "opt-05",
        "text": "Off-site backups, RAID volumes, and archives",
        "explanation": "Incorrect. Refers to 'Storage as a Service (StaaS)' (Service Models): Off-site backups, RAID volumes, and archives."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, Platform as a Service (PaaS) is used for: Examples: App Engine, Azure App Service, Heroku.",
    "example": "Examples: App Engine, Azure App Service, Heroku",
    "examTrap": "Less low-level OS kernel control",
    "keyTakeaway": "Platform as a Service (PaaS): Managed OS, runtime, middleware, and scaling so devs only deploy code",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q148",
    "subjectId": "cloud",
    "moduleId": "cloud-m4",
    "topicIds": [
      "cloud-m4"
    ],
    "subtopicIds": [
      "cloud-m4-staas"
    ],
    "topic": "Service Models",
    "subtopic": "StaaS",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Service Models workflow, why or when is **Storage as a Service (StaaS)** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Stops one runaway container from starving the host",
        "explanation": "Incorrect. Refers to 'Linux cgroups' (Virtualization): Stops one runaway container from starving the host."
      },
      {
        "id": "opt-02",
        "text": "Provides Ubuntu 22.04 base images for VM launch",
        "explanation": "Incorrect. Refers to 'OpenStack Glance' (OpenStack): Provides Ubuntu 22.04 base images for VM launch."
      },
      {
        "id": "opt-03",
        "text": "Off-site backups, RAID volumes, and archives",
        "explanation": "Correct practical application of Storage as a Service (StaaS)."
      },
      {
        "id": "opt-04",
        "text": "Forwards Service virtual IP traffic to healthy Pods",
        "explanation": "Incorrect. Refers to 'kube-proxy' (Kubernetes): Forwards Service virtual IP traffic to healthy Pods."
      },
      {
        "id": "opt-05",
        "text": "Makes each container feel like an isolated host",
        "explanation": "Incorrect. Refers to 'Linux Namespaces' (Virtualization): Makes each container feel like an isolated host."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, Storage as a Service (StaaS) is used for: Off-site backups, RAID volumes, and archives.",
    "example": "Off-site backups, RAID volumes, and archives",
    "examTrap": "RAID protects against disk failure, NOT accidental delete",
    "keyTakeaway": "Storage as a Service (StaaS): Cloud-hosted persistent storage billed by capacity and tier",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q149",
    "subjectId": "cloud",
    "moduleId": "cloud-m4",
    "topicIds": [
      "cloud-m4"
    ],
    "subtopicIds": [
      "cloud-m4-raid"
    ],
    "topic": "Storage",
    "subtopic": "RAID",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Storage workflow, why or when is **RAID 0 vs RAID 1** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Spin up VMs or buckets in seconds via console/API",
        "explanation": "Incorrect. Refers to 'On-Demand Self-Service' (Cloud Fundamentals): Spin up VMs or buckets in seconds via console/API."
      },
      {
        "id": "opt-02",
        "text": "Balances efficiency, read speed, and redundancy",
        "explanation": "Incorrect. Refers to 'RAID 5' (Storage): Balances efficiency, read speed, and redundancy."
      },
      {
        "id": "opt-03",
        "text": "Makes each container feel like an isolated host",
        "explanation": "Incorrect. Refers to 'Linux Namespaces' (Virtualization): Makes each container feel like an isolated host."
      },
      {
        "id": "opt-04",
        "text": "Connects private tenant networks externally",
        "explanation": "Incorrect. Refers to 'OpenStack Neutron' (OpenStack): Connects private tenant networks externally."
      },
      {
        "id": "opt-05",
        "text": "Use RAID 1 for OS/configs; RAID 0 for scratch",
        "explanation": "Correct practical application of RAID 0 vs RAID 1."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, RAID 0 vs RAID 1 is used for: Use RAID 1 for OS/configs; RAID 0 for scratch.",
    "example": "Use RAID 1 for OS/configs; RAID 0 for scratch",
    "examTrap": "One failed disk kills all RAID 0 data",
    "keyTakeaway": "RAID 0 vs RAID 1: RAID 0 stripes for speed (zero redundancy); RAID 1 mirrors for fault tolerance",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q150",
    "subjectId": "cloud",
    "moduleId": "cloud-m4",
    "topicIds": [
      "cloud-m4"
    ],
    "subtopicIds": [
      "cloud-m4-raid"
    ],
    "topic": "Storage",
    "subtopic": "RAID",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Storage workflow, why or when is **RAID 5** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Balances efficiency, read speed, and redundancy",
        "explanation": "Correct practical application of RAID 5."
      },
      {
        "id": "opt-02",
        "text": "Only component communicating directly with etcd",
        "explanation": "Incorrect. Refers to 'kube-apiserver' (Kubernetes): Only component communicating directly with etcd."
      },
      {
        "id": "opt-03",
        "text": "Login via ssh -i key.pem ubuntu@<ip>",
        "explanation": "Incorrect. Refers to 'SSH Key Pair' (OpenStack): Login via ssh -i key.pem ubuntu@<ip>."
      },
      {
        "id": "opt-04",
        "text": "Low upfront cost and massive global scale",
        "explanation": "Incorrect. Refers to 'Public Cloud' (Deployment Models): Low upfront cost and massive global scale."
      },
      {
        "id": "opt-05",
        "text": "Use RAID 1 for OS/configs; RAID 0 for scratch",
        "explanation": "Incorrect. Refers to 'RAID 0 vs RAID 1' (Storage): Use RAID 1 for OS/configs; RAID 0 for scratch."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, RAID 5 is used for: Balances efficiency, read speed, and redundancy.",
    "example": "Balances efficiency, read speed, and redundancy",
    "examTrap": "Second disk failure during rebuild loses data",
    "keyTakeaway": "RAID 5: Stripes with distributed parity across 3+ disks, surviving 1 disk failure",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q151",
    "subjectId": "cloud",
    "moduleId": "cloud-m4",
    "topicIds": [
      "cloud-m4"
    ],
    "subtopicIds": [
      "cloud-m4-private-cloud"
    ],
    "topic": "Deployment Models",
    "subtopic": "Private Cloud",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Deployment Models workflow, why or when is **Private Cloud** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Run stock Ubuntu or Windows Server guests safely",
        "explanation": "Incorrect. Refers to 'Full Virtualization' (Virtualization): Run stock Ubuntu or Windows Server guests safely."
      },
      {
        "id": "opt-02",
        "text": "Meets strict compliance and data sovereignty needs",
        "explanation": "Correct practical application of Private Cloud."
      },
      {
        "id": "opt-03",
        "text": "Only component communicating directly with etcd",
        "explanation": "Incorrect. Refers to 'kube-apiserver' (Kubernetes): Only component communicating directly with etcd."
      },
      {
        "id": "opt-04",
        "text": "Used by docker pull nginx / python",
        "explanation": "Incorrect. Refers to 'Docker Hub' (Docker): Used by docker pull nginx / python."
      },
      {
        "id": "opt-05",
        "text": "Matches CPU/RAM requests, affinity, and taints",
        "explanation": "Incorrect. Refers to 'kube-scheduler' (Kubernetes): Matches CPU/RAM requests, affinity, and taints."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, Private Cloud is used for: Meets strict compliance and data sovereignty needs.",
    "example": "Meets strict compliance and data sovereignty needs",
    "examTrap": "Higher upfront management than public cloud",
    "keyTakeaway": "Private Cloud: Infrastructure dedicated to a single organization",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q152",
    "subjectId": "cloud",
    "moduleId": "cloud-m4",
    "topicIds": [
      "cloud-m4"
    ],
    "subtopicIds": [
      "cloud-m4-public-cloud"
    ],
    "topic": "Deployment Models",
    "subtopic": "Public Cloud",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Deployment Models workflow, why or when is **Public Cloud** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Low upfront cost and massive global scale",
        "explanation": "Correct practical application of Public Cloud."
      },
      {
        "id": "opt-02",
        "text": "Wastes budget and widens attack surface",
        "explanation": "Incorrect. Refers to 'VM Sprawl' (Virtualization): Wastes budget and widens attack surface."
      },
      {
        "id": "opt-03",
        "text": "Connects private tenant networks externally",
        "explanation": "Incorrect. Refers to 'OpenStack Neutron' (OpenStack): Connects private tenant networks externally."
      },
      {
        "id": "opt-04",
        "text": "Handles traffic spikes and scales down when idle",
        "explanation": "Incorrect. Refers to 'Horizontal Pod Autoscaler (HPA)' (Kubernetes): Handles traffic spikes and scales down when idle."
      },
      {
        "id": "opt-05",
        "text": "Improves financial agility for startups and labs",
        "explanation": "Incorrect. Refers to 'CapEx vs OpEx' (Cloud Fundamentals): Improves financial agility for startups and labs."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, Public Cloud is used for: Low upfront cost and massive global scale.",
    "example": "Low upfront cost and massive global scale",
    "examTrap": "Requires careful IAM and security groups",
    "keyTakeaway": "Public Cloud: Multi-tenant infrastructure operated by a third-party provider",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q153",
    "subjectId": "cloud",
    "moduleId": "cloud-m4",
    "topicIds": [
      "cloud-m4"
    ],
    "subtopicIds": [
      "cloud-m4-security"
    ],
    "topic": "Operations",
    "subtopic": "Security",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Operations workflow, why or when is **Shared Responsibility Model** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Standard reproducible GitOps deployment workflow",
        "explanation": "Incorrect. Refers to 'kubectl apply -f' (Kubernetes): Standard reproducible GitOps deployment workflow."
      },
      {
        "id": "opt-02",
        "text": "Back up regularly for disaster recovery",
        "explanation": "Incorrect. Refers to 'etcd' (Kubernetes): Back up regularly for disaster recovery."
      },
      {
        "id": "opt-03",
        "text": "Clarifies who patches guest OS and configures firewalls",
        "explanation": "Correct practical application of Shared Responsibility Model."
      },
      {
        "id": "opt-04",
        "text": "Login via ssh -i key.pem ubuntu@<ip>",
        "explanation": "Incorrect. Refers to 'SSH Key Pair' (OpenStack): Login via ssh -i key.pem ubuntu@<ip>."
      },
      {
        "id": "opt-05",
        "text": "Stops one runaway container from starving the host",
        "explanation": "Incorrect. Refers to 'Linux cgroups' (Virtualization): Stops one runaway container from starving the host."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, Shared Responsibility Model is used for: Clarifies who patches guest OS and configures firewalls.",
    "example": "Clarifies who patches guest OS and configures firewalls",
    "examTrap": "Open S3 buckets are customer misconfigurations",
    "keyTakeaway": "Shared Responsibility Model: Provider secures 'of the cloud'; customer secures 'in the cloud' (data/IAM/OS)",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q154",
    "subjectId": "cloud",
    "moduleId": "cloud-m4",
    "topicIds": [
      "cloud-m4"
    ],
    "subtopicIds": [
      "cloud-m4-sla"
    ],
    "topic": "Operations",
    "subtopic": "SLA",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Operations workflow, why or when is **SLA (Service Level Agreement)** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Sets reliability targets when selecting cloud vendors",
        "explanation": "Correct practical application of SLA (Service Level Agreement)."
      },
      {
        "id": "opt-02",
        "text": "Tracks exact monthly spend per team",
        "explanation": "Incorrect. Refers to 'Measured Service' (Cloud Fundamentals): Tracks exact monthly spend per team."
      },
      {
        "id": "opt-03",
        "text": "Off-site backups, RAID volumes, and archives",
        "explanation": "Incorrect. Refers to 'Storage as a Service (StaaS)' (Service Models): Off-site backups, RAID volumes, and archives."
      },
      {
        "id": "opt-04",
        "text": "Authorizes every API call across OpenStack services",
        "explanation": "Incorrect. Refers to 'OpenStack Keystone' (OpenStack): Authorizes every API call across OpenStack services."
      },
      {
        "id": "opt-05",
        "text": "Connects private tenant networks externally",
        "explanation": "Incorrect. Refers to 'OpenStack Neutron' (OpenStack): Connects private tenant networks externally."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, SLA (Service Level Agreement) is used for: Sets reliability targets when selecting cloud vendors.",
    "example": "Sets reliability targets when selecting cloud vendors",
    "examTrap": "99.9% uptime allows ~8.76 hrs downtime/year",
    "keyTakeaway": "SLA (Service Level Agreement): Contract defining guaranteed uptime (e.g., 99.9%) and remedies",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q155",
    "subjectId": "cloud",
    "moduleId": "cloud-m5",
    "topicIds": [
      "cloud-m5"
    ],
    "subtopicIds": [
      "cloud-m5-architecture"
    ],
    "topic": "Docker",
    "subtopic": "Architecture",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Docker workflow, why or when is **Docker Daemon (dockerd)** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Retains DB files even after VM termination",
        "explanation": "Incorrect. Refers to 'OpenStack Cinder' (OpenStack): Retains DB files even after VM termination."
      },
      {
        "id": "opt-02",
        "text": "Auto-scale web servers during traffic spikes",
        "explanation": "Incorrect. Refers to 'Rapid Elasticity' (Cloud Fundamentals): Auto-scale web servers during traffic spikes."
      },
      {
        "id": "opt-03",
        "text": "Back up regularly for disaster recovery",
        "explanation": "Incorrect. Refers to 'etcd' (Kubernetes): Back up regularly for disaster recovery."
      },
      {
        "id": "opt-04",
        "text": "Listens for CLI requests from docker client",
        "explanation": "Correct practical application of Docker Daemon (dockerd)."
      },
      {
        "id": "opt-05",
        "text": "Provides Ubuntu 22.04 base images for VM launch",
        "explanation": "Incorrect. Refers to 'OpenStack Glance' (OpenStack): Provides Ubuntu 22.04 base images for VM launch."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "In practice, Docker Daemon (dockerd) is used for: Listens for CLI requests from docker client.",
    "example": "Listens for CLI requests from docker client",
    "examTrap": "Stopping dockerd halts container management",
    "keyTakeaway": "Docker Daemon (dockerd): Background service building images and managing containers/networks/volumes",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q156",
    "subjectId": "cloud",
    "moduleId": "cloud-m5",
    "topicIds": [
      "cloud-m5"
    ],
    "subtopicIds": [
      "cloud-m5-storage"
    ],
    "topic": "Docker",
    "subtopic": "Storage",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Docker workflow, why or when is **Docker Image Layers** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Off-site backups, RAID volumes, and archives",
        "explanation": "Incorrect. Refers to 'Storage as a Service (StaaS)' (Service Models): Off-site backups, RAID volumes, and archives."
      },
      {
        "id": "opt-02",
        "text": "Core IaaS blocks for apps and backups",
        "explanation": "Incorrect. Refers to 'AWS EC2 & S3' (Cloud Vendors): Core IaaS blocks for apps and backups."
      },
      {
        "id": "opt-03",
        "text": "Speeds rebuilds when only app code changes",
        "explanation": "Correct practical application of Docker Image Layers."
      },
      {
        "id": "opt-04",
        "text": "Separate dev, staging, and prod in one cluster",
        "explanation": "Incorrect. Refers to 'Namespace' (Kubernetes): Separate dev, staging, and prod in one cluster."
      },
      {
        "id": "opt-05",
        "text": "Reports node and Pod health to control plane",
        "explanation": "Incorrect. Refers to 'kubelet' (Kubernetes): Reports node and Pod health to control plane."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, Docker Image Layers is used for: Speeds rebuilds when only app code changes.",
    "example": "Speeds rebuilds when only app code changes",
    "examTrap": "Put apt install BEFORE COPY . . for cache hits",
    "keyTakeaway": "Docker Image Layers: Read-only stacked filesystem layers cached for reuse",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q157",
    "subjectId": "cloud",
    "moduleId": "cloud-m5",
    "topicIds": [
      "cloud-m5"
    ],
    "subtopicIds": [
      "cloud-m5-storage"
    ],
    "topic": "Docker",
    "subtopic": "Storage",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Docker workflow, why or when is **Docker Volume** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Preserves database files across restarts/deletes",
        "explanation": "Correct practical application of Docker Volume."
      },
      {
        "id": "opt-02",
        "text": "Meets strict compliance and data sovereignty needs",
        "explanation": "Incorrect. Refers to 'Private Cloud' (Deployment Models): Meets strict compliance and data sovereignty needs."
      },
      {
        "id": "opt-03",
        "text": "Used by docker pull nginx / python",
        "explanation": "Incorrect. Refers to 'Docker Hub' (Docker): Used by docker pull nginx / python."
      },
      {
        "id": "opt-04",
        "text": "Balances efficiency, read speed, and redundancy",
        "explanation": "Incorrect. Refers to 'RAID 5' (Storage): Balances efficiency, read speed, and redundancy."
      },
      {
        "id": "opt-05",
        "text": "Login via ssh -i key.pem ubuntu@<ip>",
        "explanation": "Incorrect. Refers to 'SSH Key Pair' (OpenStack): Login via ssh -i key.pem ubuntu@<ip>."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, Docker Volume is used for: Preserves database files across restarts/deletes.",
    "example": "Preserves database files across restarts/deletes",
    "examTrap": "Deleting container without volume wipes DB files",
    "keyTakeaway": "Docker Volume: Persistent storage mounted outside a container's ephemeral layer",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q158",
    "subjectId": "cloud",
    "moduleId": "cloud-m5",
    "topicIds": [
      "cloud-m5"
    ],
    "subtopicIds": [
      "cloud-m5-registry"
    ],
    "topic": "Docker",
    "subtopic": "Registry",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Docker workflow, why or when is **Docker Hub** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Balances efficiency, read speed, and redundancy",
        "explanation": "Incorrect. Refers to 'RAID 5' (Storage): Balances efficiency, read speed, and redundancy."
      },
      {
        "id": "opt-02",
        "text": "First diagnostic command for crashed containers",
        "explanation": "Incorrect. Refers to 'docker logs' (Docker): First diagnostic command for crashed containers."
      },
      {
        "id": "opt-03",
        "text": "User-defined bridges give automatic DNS by name",
        "explanation": "Incorrect. Refers to 'Docker Bridge Network' (Docker): User-defined bridges give automatic DNS by name."
      },
      {
        "id": "opt-04",
        "text": "Spin up VMs or buckets in seconds via console/API",
        "explanation": "Incorrect. Refers to 'On-Demand Self-Service' (Cloud Fundamentals): Spin up VMs or buckets in seconds via console/API."
      },
      {
        "id": "opt-05",
        "text": "Used by docker pull nginx / python",
        "explanation": "Correct practical application of Docker Hub."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, Docker Hub is used for: Used by docker pull nginx / python.",
    "example": "Used by docker pull nginx / python",
    "examTrap": "Pin exact tags instead of relying on latest",
    "keyTakeaway": "Docker Hub: Public container image registry hosting official base images",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q159",
    "subjectId": "cloud",
    "moduleId": "cloud-m5",
    "topicIds": [
      "cloud-m5"
    ],
    "subtopicIds": [
      "cloud-m5-cli"
    ],
    "topic": "Docker",
    "subtopic": "CLI",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Docker workflow, why or when is **docker exec -it** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Maximizes utilization with tenant isolation",
        "explanation": "Incorrect. Refers to 'Resource Pooling' (Cloud Fundamentals): Maximizes utilization with tenant isolation."
      },
      {
        "id": "opt-02",
        "text": "User-defined bridges give automatic DNS by name",
        "explanation": "Incorrect. Refers to 'Docker Bridge Network' (Docker): User-defined bridges give automatic DNS by name."
      },
      {
        "id": "opt-03",
        "text": "First diagnostic command for crashed containers",
        "explanation": "Incorrect. Refers to 'docker logs' (Docker): First diagnostic command for crashed containers."
      },
      {
        "id": "opt-04",
        "text": "Balances efficiency, read speed, and redundancy",
        "explanation": "Incorrect. Refers to 'RAID 5' (Storage): Balances efficiency, read speed, and redundancy."
      },
      {
        "id": "opt-05",
        "text": "Inspect live app with docker exec -it web bash",
        "explanation": "Correct practical application of docker exec -it."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, docker exec -it is used for: Inspect live app with docker exec -it web bash.",
    "example": "Inspect live app with docker exec -it web bash",
    "examTrap": "docker exec enters running; docker run starts new",
    "keyTakeaway": "docker exec -it: Runs an interactive shell inside an ALREADY running container",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q160",
    "subjectId": "cloud",
    "moduleId": "cloud-m5",
    "topicIds": [
      "cloud-m5"
    ],
    "subtopicIds": [
      "cloud-m5-cli"
    ],
    "topic": "Docker",
    "subtopic": "CLI",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Docker workflow, why or when is **docker logs** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "First diagnostic command for crashed containers",
        "explanation": "Correct practical application of docker logs."
      },
      {
        "id": "opt-02",
        "text": "Examples: App Engine, Azure App Service, Heroku",
        "explanation": "Incorrect. Refers to 'Platform as a Service (PaaS)' (Service Models): Examples: App Engine, Azure App Service, Heroku."
      },
      {
        "id": "opt-03",
        "text": "Used by docker pull nginx / python",
        "explanation": "Incorrect. Refers to 'Docker Hub' (Docker): Used by docker pull nginx / python."
      },
      {
        "id": "opt-04",
        "text": "Stops one runaway container from starving the host",
        "explanation": "Incorrect. Refers to 'Linux cgroups' (Virtualization): Stops one runaway container from starving the host."
      },
      {
        "id": "opt-05",
        "text": "User-defined bridges give automatic DNS by name",
        "explanation": "Incorrect. Refers to 'Docker Bridge Network' (Docker): User-defined bridges give automatic DNS by name."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, docker logs is used for: First diagnostic command for crashed containers.",
    "example": "First diagnostic command for crashed containers",
    "examTrap": "Log to stdout/stderr instead of hidden files",
    "keyTakeaway": "docker logs: Fetches stdout/stderr streams of a container's main process",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q161",
    "subjectId": "cloud",
    "moduleId": "cloud-m5",
    "topicIds": [
      "cloud-m5"
    ],
    "subtopicIds": [
      "cloud-m5-dockerfile"
    ],
    "topic": "Docker",
    "subtopic": "Dockerfile",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Docker workflow, why or when is **COPY vs ADD** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Makes each container feel like an isolated host",
        "explanation": "Incorrect. Refers to 'Linux Namespaces' (Virtualization): Makes each container feel like an isolated host."
      },
      {
        "id": "opt-02",
        "text": "Prefer COPY for predictable transparent builds",
        "explanation": "Correct practical application of COPY vs ADD."
      },
      {
        "id": "opt-03",
        "text": "Shrinks build transfer and keeps secrets out of images",
        "explanation": "Incorrect. Refers to '.dockerignore' (Docker): Shrinks build transfer and keeps secrets out of images."
      },
      {
        "id": "opt-04",
        "text": "Enable encryption-at-rest in etcd for production",
        "explanation": "Incorrect. Refers to 'Kubernetes Secret' (Kubernetes): Enable encryption-at-rest in etcd for production."
      },
      {
        "id": "opt-05",
        "text": "Core IaaS blocks for apps and backups",
        "explanation": "Incorrect. Refers to 'AWS EC2 & S3' (Cloud Vendors): Core IaaS blocks for apps and backups."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, COPY vs ADD is used for: Prefer COPY for predictable transparent builds.",
    "example": "Prefer COPY for predictable transparent builds",
    "examTrap": "Avoid ADD unless auto-extraction is required",
    "keyTakeaway": "COPY vs ADD: COPY copies files plainly; ADD also extracts local tars and fetches URLs",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q162",
    "subjectId": "cloud",
    "moduleId": "cloud-m5",
    "topicIds": [
      "cloud-m5"
    ],
    "subtopicIds": [
      "cloud-m5-dockerfile"
    ],
    "topic": "Docker",
    "subtopic": "Dockerfile",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Docker workflow, why or when is **WORKDIR** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Deploy Linux/Windows servers across global regions",
        "explanation": "Incorrect. Refers to 'Azure VMs & GCP Compute Engine' (Cloud Vendors): Deploy Linux/Windows servers across global regions."
      },
      {
        "id": "opt-02",
        "text": "Examples: App Engine, Azure App Service, Heroku",
        "explanation": "Incorrect. Refers to 'Platform as a Service (PaaS)' (Service Models): Examples: App Engine, Azure App Service, Heroku."
      },
      {
        "id": "opt-03",
        "text": "Inject settings as env vars or files without rebuild",
        "explanation": "Incorrect. Refers to 'ConfigMap' (Kubernetes): Inject settings as env vars or files without rebuild."
      },
      {
        "id": "opt-04",
        "text": "Speeds rebuilds when only app code changes",
        "explanation": "Incorrect. Refers to 'Docker Image Layers' (Docker): Speeds rebuilds when only app code changes."
      },
      {
        "id": "opt-05",
        "text": "Avoids chained cd /app && commands",
        "explanation": "Correct practical application of WORKDIR."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, WORKDIR is used for: Avoids chained cd /app && commands.",
    "example": "Avoids chained cd /app && commands",
    "examTrap": "Creates directory automatically if missing",
    "keyTakeaway": "WORKDIR: Sets active working directory inside the image for subsequent steps",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q163",
    "subjectId": "cloud",
    "moduleId": "cloud-m5",
    "topicIds": [
      "cloud-m5"
    ],
    "subtopicIds": [
      "cloud-m5-networking"
    ],
    "topic": "Docker",
    "subtopic": "Networking",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Docker workflow, why or when is **Docker Bridge Network** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "User-defined bridges give automatic DNS by name",
        "explanation": "Correct practical application of Docker Bridge Network."
      },
      {
        "id": "opt-02",
        "text": "Use RAID 1 for OS/configs; RAID 0 for scratch",
        "explanation": "Incorrect. Refers to 'RAID 0 vs RAID 1' (Storage): Use RAID 1 for OS/configs; RAID 0 for scratch."
      },
      {
        "id": "opt-03",
        "text": "Stops one runaway container from starving the host",
        "explanation": "Incorrect. Refers to 'Linux cgroups' (Virtualization): Stops one runaway container from starving the host."
      },
      {
        "id": "opt-04",
        "text": "Used by docker pull nginx / python",
        "explanation": "Incorrect. Refers to 'Docker Hub' (Docker): Used by docker pull nginx / python."
      },
      {
        "id": "opt-05",
        "text": "Low upfront cost and massive global scale",
        "explanation": "Incorrect. Refers to 'Public Cloud' (Deployment Models): Low upfront cost and massive global scale."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, Docker Bridge Network is used for: User-defined bridges give automatic DNS by name.",
    "example": "User-defined bridges give automatic DNS by name",
    "examTrap": "Default bridge lacks automatic name resolution",
    "keyTakeaway": "Docker Bridge Network: Private virtual network connecting containers on the same host",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q164",
    "subjectId": "cloud",
    "moduleId": "cloud-m5",
    "topicIds": [
      "cloud-m5"
    ],
    "subtopicIds": [
      "cloud-m5-build"
    ],
    "topic": "Docker",
    "subtopic": "Build",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Docker workflow, why or when is **.dockerignore** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Back up regularly for disaster recovery",
        "explanation": "Incorrect. Refers to 'etcd' (Kubernetes): Back up regularly for disaster recovery."
      },
      {
        "id": "opt-02",
        "text": "Shrinks build transfer and keeps secrets out of images",
        "explanation": "Correct practical application of .dockerignore."
      },
      {
        "id": "opt-03",
        "text": "First diagnostic command for crashed containers",
        "explanation": "Incorrect. Refers to 'docker logs' (Docker): First diagnostic command for crashed containers."
      },
      {
        "id": "opt-04",
        "text": "Enable encryption-at-rest in etcd for production",
        "explanation": "Incorrect. Refers to 'Kubernetes Secret' (Kubernetes): Enable encryption-at-rest in etcd for production."
      },
      {
        "id": "opt-05",
        "text": "Authorizes every API call across OpenStack services",
        "explanation": "Incorrect. Refers to 'OpenStack Keystone' (OpenStack): Authorizes every API call across OpenStack services."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, .dockerignore is used for: Shrinks build transfer and keeps secrets out of images.",
    "example": "Shrinks build transfer and keeps secrets out of images",
    "examTrap": "Never COPY .env or private keys into layers",
    "keyTakeaway": ".dockerignore: Lists files/folders excluded from Docker build context",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q165",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-control-plane"
    ],
    "topic": "Kubernetes",
    "subtopic": "Control Plane",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Kubernetes workflow, why or when is **kube-apiserver** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Used by docker pull nginx / python",
        "explanation": "Incorrect. Refers to 'Docker Hub' (Docker): Used by docker pull nginx / python."
      },
      {
        "id": "opt-02",
        "text": "Separate dev, staging, and prod in one cluster",
        "explanation": "Incorrect. Refers to 'Namespace' (Kubernetes): Separate dev, staging, and prod in one cluster."
      },
      {
        "id": "opt-03",
        "text": "Spin up VMs or buckets in seconds via console/API",
        "explanation": "Incorrect. Refers to 'On-Demand Self-Service' (Cloud Fundamentals): Spin up VMs or buckets in seconds via console/API."
      },
      {
        "id": "opt-04",
        "text": "Boosts disk and network I/O inside VMs",
        "explanation": "Incorrect. Refers to 'Paravirtualization' (Virtualization): Boosts disk and network I/O inside VMs."
      },
      {
        "id": "opt-05",
        "text": "Only component communicating directly with etcd",
        "explanation": "Correct practical application of kube-apiserver."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, kube-apiserver is used for: Only component communicating directly with etcd.",
    "example": "Only component communicating directly with etcd",
    "examTrap": "All control-plane parts talk via apiserver",
    "keyTakeaway": "kube-apiserver: Central REST gateway validating all Kubernetes API and kubectl requests",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q166",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-control-plane"
    ],
    "topic": "Kubernetes",
    "subtopic": "Control Plane",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Kubernetes workflow, why or when is **etcd** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Back up regularly for disaster recovery",
        "explanation": "Correct practical application of etcd."
      },
      {
        "id": "opt-02",
        "text": "Maximizes utilization with tenant isolation",
        "explanation": "Incorrect. Refers to 'Resource Pooling' (Cloud Fundamentals): Maximizes utilization with tenant isolation."
      },
      {
        "id": "opt-03",
        "text": "Deploy Linux/Windows servers across global regions",
        "explanation": "Incorrect. Refers to 'Azure VMs & GCP Compute Engine' (Cloud Vendors): Deploy Linux/Windows servers across global regions."
      },
      {
        "id": "opt-04",
        "text": "Makes each container feel like an isolated host",
        "explanation": "Incorrect. Refers to 'Linux Namespaces' (Virtualization): Makes each container feel like an isolated host."
      },
      {
        "id": "opt-05",
        "text": "Spin up VMs or buckets in seconds via console/API",
        "explanation": "Incorrect. Refers to 'On-Demand Self-Service' (Cloud Fundamentals): Spin up VMs or buckets in seconds via console/API."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, etcd is used for: Back up regularly for disaster recovery.",
    "example": "Back up regularly for disaster recovery",
    "examTrap": "Never store large app blobs inside etcd",
    "keyTakeaway": "etcd: Distributed consistent key-value store persisting cluster desired state",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q167",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-control-plane"
    ],
    "topic": "Kubernetes",
    "subtopic": "Control Plane",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Kubernetes workflow, why or when is **kube-scheduler** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Matches CPU/RAM requests, affinity, and taints",
        "explanation": "Correct practical application of kube-scheduler."
      },
      {
        "id": "opt-02",
        "text": "Boosts disk and network I/O inside VMs",
        "explanation": "Incorrect. Refers to 'Paravirtualization' (Virtualization): Boosts disk and network I/O inside VMs."
      },
      {
        "id": "opt-03",
        "text": "Listens for CLI requests from docker client",
        "explanation": "Incorrect. Refers to 'Docker Daemon (dockerd)' (Docker): Listens for CLI requests from docker client."
      },
      {
        "id": "opt-04",
        "text": "Tracks exact monthly spend per team",
        "explanation": "Incorrect. Refers to 'Measured Service' (Cloud Fundamentals): Tracks exact monthly spend per team."
      },
      {
        "id": "opt-05",
        "text": "Improves financial agility for startups and labs",
        "explanation": "Incorrect. Refers to 'CapEx vs OpEx' (Cloud Fundamentals): Improves financial agility for startups and labs."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, kube-scheduler is used for: Matches CPU/RAM requests, affinity, and taints.",
    "example": "Matches CPU/RAM requests, affinity, and taints",
    "examTrap": "Scheduler selects node; kubelet runs container",
    "keyTakeaway": "kube-scheduler: Assigns newly created unscheduled Pods to suitable worker nodes",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q168",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-worker-node"
    ],
    "topic": "Kubernetes",
    "subtopic": "Worker Node",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Kubernetes workflow, why or when is **kubelet** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Auto-scale web servers during traffic spikes",
        "explanation": "Incorrect. Refers to 'Rapid Elasticity' (Cloud Fundamentals): Auto-scale web servers during traffic spikes."
      },
      {
        "id": "opt-02",
        "text": "Deploy Linux/Windows servers across global regions",
        "explanation": "Incorrect. Refers to 'Azure VMs & GCP Compute Engine' (Cloud Vendors): Deploy Linux/Windows servers across global regions."
      },
      {
        "id": "opt-03",
        "text": "Inspect live app with docker exec -it web bash",
        "explanation": "Incorrect. Refers to 'docker exec -it' (Docker): Inspect live app with docker exec -it web bash."
      },
      {
        "id": "opt-04",
        "text": "Default Kubernetes Deployment update strategy",
        "explanation": "Incorrect. Refers to 'Rolling Update' (Kubernetes): Default Kubernetes Deployment update strategy."
      },
      {
        "id": "opt-05",
        "text": "Reports node and Pod health to control plane",
        "explanation": "Correct practical application of kubelet."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, kubelet is used for: Reports node and Pod health to control plane.",
    "example": "Reports node and Pod health to control plane",
    "examTrap": "If kubelet stops, node goes NotReady",
    "keyTakeaway": "kubelet: Node agent ensuring containers in assigned PodSpecs run healthily",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q169",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-worker-node"
    ],
    "topic": "Kubernetes",
    "subtopic": "Worker Node",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Kubernetes workflow, why or when is **kube-proxy** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Inspect live app with docker exec -it web bash",
        "explanation": "Incorrect. Refers to 'docker exec -it' (Docker): Inspect live app with docker exec -it web bash."
      },
      {
        "id": "opt-02",
        "text": "Forwards Service virtual IP traffic to healthy Pods",
        "explanation": "Correct practical application of kube-proxy."
      },
      {
        "id": "opt-03",
        "text": "Shrinks build transfer and keeps secrets out of images",
        "explanation": "Incorrect. Refers to '.dockerignore' (Docker): Shrinks build transfer and keeps secrets out of images."
      },
      {
        "id": "opt-04",
        "text": "Reports node and Pod health to control plane",
        "explanation": "Incorrect. Refers to 'kubelet' (Kubernetes): Reports node and Pod health to control plane."
      },
      {
        "id": "opt-05",
        "text": "Boosts density when VMs are mostly idle",
        "explanation": "Incorrect. Refers to 'Overcommitment' (Virtualization): Boosts density when VMs are mostly idle."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, kube-proxy is used for: Forwards Service virtual IP traffic to healthy Pods.",
    "example": "Forwards Service virtual IP traffic to healthy Pods",
    "examTrap": "Does not launch containers directly",
    "keyTakeaway": "kube-proxy: Maintains iptables/IPVS rules on each node for Service traffic routing",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q170",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-config"
    ],
    "topic": "Kubernetes",
    "subtopic": "Config",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Kubernetes workflow, why or when is **ConfigMap** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Maximizes utilization with tenant isolation",
        "explanation": "Incorrect. Refers to 'Resource Pooling' (Cloud Fundamentals): Maximizes utilization with tenant isolation."
      },
      {
        "id": "opt-02",
        "text": "Sets reliability targets when selecting cloud vendors",
        "explanation": "Incorrect. Refers to 'SLA (Service Level Agreement)' (Operations): Sets reliability targets when selecting cloud vendors."
      },
      {
        "id": "opt-03",
        "text": "Avoids chained cd /app && commands",
        "explanation": "Incorrect. Refers to 'WORKDIR' (Docker): Avoids chained cd /app && commands."
      },
      {
        "id": "opt-04",
        "text": "Inject settings as env vars or files without rebuild",
        "explanation": "Correct practical application of ConfigMap."
      },
      {
        "id": "opt-05",
        "text": "Provides Ubuntu 22.04 base images for VM launch",
        "explanation": "Incorrect. Refers to 'OpenStack Glance' (OpenStack): Provides Ubuntu 22.04 base images for VM launch."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "In practice, ConfigMap is used for: Inject settings as env vars or files without rebuild.",
    "example": "Inject settings as env vars or files without rebuild",
    "examTrap": "Never store passwords in plain ConfigMaps",
    "keyTakeaway": "ConfigMap: Stores non-sensitive configuration key-value pairs decoupled from images",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q171",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-config"
    ],
    "topic": "Kubernetes",
    "subtopic": "Config",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Kubernetes workflow, why or when is **Kubernetes Secret** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Examples: App Engine, Azure App Service, Heroku",
        "explanation": "Incorrect. Refers to 'Platform as a Service (PaaS)' (Service Models): Examples: App Engine, Azure App Service, Heroku."
      },
      {
        "id": "opt-02",
        "text": "Matches CPU/RAM requests, affinity, and taints",
        "explanation": "Incorrect. Refers to 'kube-scheduler' (Kubernetes): Matches CPU/RAM requests, affinity, and taints."
      },
      {
        "id": "opt-03",
        "text": "Enable encryption-at-rest in etcd for production",
        "explanation": "Correct practical application of Kubernetes Secret."
      },
      {
        "id": "opt-04",
        "text": "Spin up VMs or buckets in seconds via console/API",
        "explanation": "Incorrect. Refers to 'On-Demand Self-Service' (Cloud Fundamentals): Spin up VMs or buckets in seconds via console/API."
      },
      {
        "id": "opt-05",
        "text": "Handles traffic spikes and scales down when idle",
        "explanation": "Incorrect. Refers to 'Horizontal Pod Autoscaler (HPA)' (Kubernetes): Handles traffic spikes and scales down when idle."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, Kubernetes Secret is used for: Enable encryption-at-rest in etcd for production.",
    "example": "Enable encryption-at-rest in etcd for production",
    "examTrap": "Base64 encoding is NOT encryption",
    "keyTakeaway": "Kubernetes Secret: Stores sensitive data (passwords/tokens/TLS) base64-encoded for Pod injection",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q172",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-organization"
    ],
    "topic": "Kubernetes",
    "subtopic": "Organization",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Kubernetes workflow, why or when is **Namespace** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Off-site backups, RAID volumes, and archives",
        "explanation": "Incorrect. Refers to 'Storage as a Service (StaaS)' (Service Models): Off-site backups, RAID volumes, and archives."
      },
      {
        "id": "opt-02",
        "text": "Run stock Ubuntu or Windows Server guests safely",
        "explanation": "Incorrect. Refers to 'Full Virtualization' (Virtualization): Run stock Ubuntu or Windows Server guests safely."
      },
      {
        "id": "opt-03",
        "text": "Separate dev, staging, and prod in one cluster",
        "explanation": "Correct practical application of Namespace."
      },
      {
        "id": "opt-04",
        "text": "Spin up VMs or buckets in seconds via console/API",
        "explanation": "Incorrect. Refers to 'On-Demand Self-Service' (Cloud Fundamentals): Spin up VMs or buckets in seconds via console/API."
      },
      {
        "id": "opt-05",
        "text": "Prefer COPY for predictable transparent builds",
        "explanation": "Incorrect. Refers to 'COPY vs ADD' (Docker): Prefer COPY for predictable transparent builds."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "In practice, Namespace is used for: Separate dev, staging, and prod in one cluster.",
    "example": "Separate dev, staging, and prod in one cluster",
    "examTrap": "Namespaces alone do not isolate network traffic",
    "keyTakeaway": "Namespace: Virtual partition isolating names, quotas, and RBAC for teams/envs",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q173",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-deployment"
    ],
    "topic": "Kubernetes",
    "subtopic": "Deployment",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Kubernetes workflow, why or when is **Rolling Update** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Improves financial agility for startups and labs",
        "explanation": "Incorrect. Refers to 'CapEx vs OpEx' (Cloud Fundamentals): Improves financial agility for startups and labs."
      },
      {
        "id": "opt-02",
        "text": "Spin up VMs or buckets in seconds via console/API",
        "explanation": "Incorrect. Refers to 'On-Demand Self-Service' (Cloud Fundamentals): Spin up VMs or buckets in seconds via console/API."
      },
      {
        "id": "opt-03",
        "text": "Take before risky OS upgrades or kernel patching",
        "explanation": "Incorrect. Refers to 'VM Snapshot' (Virtualization): Take before risky OS upgrades or kernel patching."
      },
      {
        "id": "opt-04",
        "text": "Wastes budget and widens attack surface",
        "explanation": "Incorrect. Refers to 'VM Sprawl' (Virtualization): Wastes budget and widens attack surface."
      },
      {
        "id": "opt-05",
        "text": "Default Kubernetes Deployment update strategy",
        "explanation": "Correct practical application of Rolling Update."
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "In practice, Rolling Update is used for: Default Kubernetes Deployment update strategy.",
    "example": "Default Kubernetes Deployment update strategy",
    "examTrap": "Configure readiness probes to guard live traffic",
    "keyTakeaway": "Rolling Update: Gradually replaces old Pods with new ones maintaining zero downtime",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q174",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-probes"
    ],
    "topic": "Kubernetes",
    "subtopic": "Probes",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Kubernetes workflow, why or when is **Readiness vs Liveness Probe** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Inject settings as env vars or files without rebuild",
        "explanation": "Incorrect. Refers to 'ConfigMap' (Kubernetes): Inject settings as env vars or files without rebuild."
      },
      {
        "id": "opt-02",
        "text": "Prevents routing to warming-up or deadlocked apps",
        "explanation": "Correct practical application of Readiness vs Liveness Probe."
      },
      {
        "id": "opt-03",
        "text": "Auto-scale web servers during traffic spikes",
        "explanation": "Incorrect. Refers to 'Rapid Elasticity' (Cloud Fundamentals): Auto-scale web servers during traffic spikes."
      },
      {
        "id": "opt-04",
        "text": "Inspect live app with docker exec -it web bash",
        "explanation": "Incorrect. Refers to 'docker exec -it' (Docker): Inspect live app with docker exec -it web bash."
      },
      {
        "id": "opt-05",
        "text": "Separate dev, staging, and prod in one cluster",
        "explanation": "Incorrect. Refers to 'Namespace' (Kubernetes): Separate dev, staging, and prod in one cluster."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "In practice, Readiness vs Liveness Probe is used for: Prevents routing to warming-up or deadlocked apps.",
    "example": "Prevents routing to warming-up or deadlocked apps",
    "examTrap": "Failing readiness removes Pod from Endpoints without restart",
    "keyTakeaway": "Readiness vs Liveness Probe: Readiness controls Service traffic routing; Liveness restarts stuck containers",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q175",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-cli"
    ],
    "topic": "Kubernetes",
    "subtopic": "CLI",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Kubernetes workflow, why or when is **kubectl apply -f** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Standard reproducible GitOps deployment workflow",
        "explanation": "Correct practical application of kubectl apply -f."
      },
      {
        "id": "opt-02",
        "text": "Default Kubernetes Deployment update strategy",
        "explanation": "Incorrect. Refers to 'Rolling Update' (Kubernetes): Default Kubernetes Deployment update strategy."
      },
      {
        "id": "opt-03",
        "text": "Improves financial agility for startups and labs",
        "explanation": "Incorrect. Refers to 'CapEx vs OpEx' (Cloud Fundamentals): Improves financial agility for startups and labs."
      },
      {
        "id": "opt-04",
        "text": "Examples: App Engine, Azure App Service, Heroku",
        "explanation": "Incorrect. Refers to 'Platform as a Service (PaaS)' (Service Models): Examples: App Engine, Azure App Service, Heroku."
      },
      {
        "id": "opt-05",
        "text": "Prevents routing to warming-up or deadlocked apps",
        "explanation": "Incorrect. Refers to 'Readiness vs Liveness Probe' (Kubernetes): Prevents routing to warming-up or deadlocked apps."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "In practice, kubectl apply -f is used for: Standard reproducible GitOps deployment workflow.",
    "example": "Standard reproducible GitOps deployment workflow",
    "examTrap": "Do not confuse apply with delete",
    "keyTakeaway": "kubectl apply -f: Declaratively creates/updates cluster objects from a YAML manifest",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q176",
    "subjectId": "cloud",
    "moduleId": "cloud-m6",
    "topicIds": [
      "cloud-m6"
    ],
    "subtopicIds": [
      "cloud-m6-scaling"
    ],
    "topic": "Kubernetes",
    "subtopic": "Scaling",
    "difficulty": "Medium",
    "questionType": "Practical",
    "question": "In a practical Kubernetes workflow, why or when is **Horizontal Pod Autoscaler (HPA)** used?",
    "options": [
      {
        "id": "opt-01",
        "text": "Used by docker pull nginx / python",
        "explanation": "Incorrect. Refers to 'Docker Hub' (Docker): Used by docker pull nginx / python."
      },
      {
        "id": "opt-02",
        "text": "User-defined bridges give automatic DNS by name",
        "explanation": "Incorrect. Refers to 'Docker Bridge Network' (Docker): User-defined bridges give automatic DNS by name."
      },
      {
        "id": "opt-03",
        "text": "Speeds rebuilds when only app code changes",
        "explanation": "Incorrect. Refers to 'Docker Image Layers' (Docker): Speeds rebuilds when only app code changes."
      },
      {
        "id": "opt-04",
        "text": "Handles traffic spikes and scales down when idle",
        "explanation": "Correct practical application of Horizontal Pod Autoscaler (HPA)."
      },
      {
        "id": "opt-05",
        "text": "Meets strict compliance and data sovereignty needs",
        "explanation": "Incorrect. Refers to 'Private Cloud' (Deployment Models): Meets strict compliance and data sovereignty needs."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "In practice, Horizontal Pod Autoscaler (HPA) is used for: Handles traffic spikes and scales down when idle.",
    "example": "Handles traffic spikes and scales down when idle",
    "examTrap": "Requires metrics-server and resource requests",
    "keyTakeaway": "Horizontal Pod Autoscaler (HPA): Auto-scales Pod replica count using CPU/memory or custom metrics",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 6"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q177",
    "subjectId": "cloud",
    "moduleId": "cloud-m1",
    "topicIds": [
      "cloud-m1"
    ],
    "subtopicIds": [
      "cloud-m1-nist"
    ],
    "topic": "Cloud Fundamentals",
    "subtopic": "NIST",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Cloud Fundamentals misconception: 'Requires no manual support tickets'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Scale compute outward or inward quickly to match fluctuating demand",
        "explanation": "Incorrect. Refers to 'Rapid Elasticity' (Cloud Fundamentals): Auto-scale web servers during traffic spikes."
      },
      {
        "id": "opt-02",
        "text": "Provision compute/storage automatically without human provider intervention",
        "explanation": "Correctly clarifies the rule: Requires no manual support tickets"
      },
      {
        "id": "opt-03",
        "text": "Flagship IaaS virtual machine services from Microsoft and Google",
        "explanation": "Incorrect. Refers to 'Azure VMs & GCP Compute Engine' (Cloud Vendors): Deploy Linux/Windows servers across global regions."
      },
      {
        "id": "opt-04",
        "text": "Core compute service managing VM lifecycle (launch, pause, migrate, terminate)",
        "explanation": "Incorrect. Refers to 'OpenStack Nova' (OpenStack): Schedules VMs onto healthy hypervisor nodes."
      },
      {
        "id": "opt-05",
        "text": "Provider secures 'of the cloud'; customer secures 'in the cloud' (data/IAM/OS)",
        "explanation": "Incorrect. Refers to 'Shared Responsibility Model' (Operations): Clarifies who patches guest OS and configures firewalls."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Clarification on On-Demand Self-Service: Provision compute/storage automatically without human provider intervention Avoid the trap: Requires no manual support tickets.",
    "example": "Spin up VMs or buckets in seconds via console/API",
    "examTrap": "Requires no manual support tickets",
    "keyTakeaway": "On-Demand Self-Service: Provision compute/storage automatically without human provider intervention",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q178",
    "subjectId": "cloud",
    "moduleId": "cloud-m1",
    "topicIds": [
      "cloud-m1"
    ],
    "subtopicIds": [
      "cloud-m1-nist"
    ],
    "topic": "Cloud Fundamentals",
    "subtopic": "NIST",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Cloud Fundamentals misconception: 'Differs from static over-provisioning'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Stores sensitive data (passwords/tokens/TLS) base64-encoded for Pod injection",
        "explanation": "Incorrect. Refers to 'Kubernetes Secret' (Kubernetes): Enable encryption-at-rest in etcd for production."
      },
      {
        "id": "opt-02",
        "text": "Read-only stacked filesystem layers cached for reuse",
        "explanation": "Incorrect. Refers to 'Docker Image Layers' (Docker): Speeds rebuilds when only app code changes."
      },
      {
        "id": "opt-03",
        "text": "Private virtual network connecting containers on the same host",
        "explanation": "Incorrect. Refers to 'Docker Bridge Network' (Docker): User-defined bridges give automatic DNS by name."
      },
      {
        "id": "opt-04",
        "text": "Scale compute outward or inward quickly to match fluctuating demand",
        "explanation": "Correctly clarifies the rule: Differs from static over-provisioning"
      },
      {
        "id": "opt-05",
        "text": "Image registry storing and serving VM OS disk templates",
        "explanation": "Incorrect. Refers to 'OpenStack Glance' (OpenStack): Provides Ubuntu 22.04 base images for VM launch."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Clarification on Rapid Elasticity: Scale compute outward or inward quickly to match fluctuating demand Avoid the trap: Differs from static over-provisioning.",
    "example": "Auto-scale web servers during traffic spikes",
    "examTrap": "Differs from static over-provisioning",
    "keyTakeaway": "Rapid Elasticity: Scale compute outward or inward quickly to match fluctuating demand",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q179",
    "subjectId": "cloud",
    "moduleId": "cloud-m1",
    "topicIds": [
      "cloud-m1"
    ],
    "subtopicIds": [
      "cloud-m1-nist"
    ],
    "topic": "Cloud Fundamentals",
    "subtopic": "NIST",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Cloud Fundamentals misconception: 'Flat fixed lease ignoring idle time is not measured service'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Managed OS, runtime, middleware, and scaling so devs only deploy code",
        "explanation": "Incorrect. Refers to 'Platform as a Service (PaaS)' (Service Models): Examples: App Engine, Azure App Service, Heroku."
      },
      {
        "id": "opt-02",
        "text": "RAID 0 stripes for speed (zero redundancy); RAID 1 mirrors for fault tolerance",
        "explanation": "Incorrect. Refers to 'RAID 0 vs RAID 1' (Storage): Use RAID 1 for OS/configs; RAID 0 for scratch."
      },
      {
        "id": "opt-03",
        "text": "Cloud-hosted persistent storage billed by capacity and tier",
        "explanation": "Incorrect. Refers to 'Storage as a Service (StaaS)' (Service Models): Off-site backups, RAID volumes, and archives."
      },
      {
        "id": "opt-04",
        "text": "Meters resource usage (vCPU-hrs, GB, requests) for pay-per-use billing",
        "explanation": "Correctly clarifies the rule: Flat fixed lease ignoring idle time is not measured service"
      },
      {
        "id": "opt-05",
        "text": "Stores sensitive data (passwords/tokens/TLS) base64-encoded for Pod injection",
        "explanation": "Incorrect. Refers to 'Kubernetes Secret' (Kubernetes): Enable encryption-at-rest in etcd for production."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Clarification on Measured Service: Meters resource usage (vCPU-hrs, GB, requests) for pay-per-use billing Avoid the trap: Flat fixed lease ignoring idle time is not measured service.",
    "example": "Tracks exact monthly spend per team",
    "examTrap": "Flat fixed lease ignoring idle time is not measured service",
    "keyTakeaway": "Measured Service: Meters resource usage (vCPU-hrs, GB, requests) for pay-per-use billing",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q180",
    "subjectId": "cloud",
    "moduleId": "cloud-m1",
    "topicIds": [
      "cloud-m1"
    ],
    "subtopicIds": [
      "cloud-m1-nist"
    ],
    "topic": "Cloud Fundamentals",
    "subtopic": "NIST",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Cloud Fundamentals misconception: 'Tenants generally do not pick the exact physical rack'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Multi-tenant dynamic assignment of physical compute/storage across customers",
        "explanation": "Correctly clarifies the rule: Tenants generally do not pick the exact physical rack"
      },
      {
        "id": "opt-02",
        "text": "Persistent block storage attaching virtual volumes to VM instances",
        "explanation": "Incorrect. Refers to 'OpenStack Cinder' (OpenStack): Retains DB files even after VM termination."
      },
      {
        "id": "opt-03",
        "text": "RAID 0 stripes for speed (zero redundancy); RAID 1 mirrors for fault tolerance",
        "explanation": "Incorrect. Refers to 'RAID 0 vs RAID 1' (Storage): Use RAID 1 for OS/configs; RAID 0 for scratch."
      },
      {
        "id": "opt-04",
        "text": "Provider secures 'of the cloud'; customer secures 'in the cloud' (data/IAM/OS)",
        "explanation": "Incorrect. Refers to 'Shared Responsibility Model' (Operations): Clarifies who patches guest OS and configures firewalls."
      },
      {
        "id": "opt-05",
        "text": "Contract defining guaranteed uptime (e.g., 99.9%) and remedies",
        "explanation": "Incorrect. Refers to 'SLA (Service Level Agreement)' (Operations): Sets reliability targets when selecting cloud vendors."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Clarification on Resource Pooling: Multi-tenant dynamic assignment of physical compute/storage across customers Avoid the trap: Tenants generally do not pick the exact physical rack.",
    "example": "Maximizes utilization with tenant isolation",
    "examTrap": "Tenants generally do not pick the exact physical rack",
    "keyTakeaway": "Resource Pooling: Multi-tenant dynamic assignment of physical compute/storage across customers",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q181",
    "subjectId": "cloud",
    "moduleId": "cloud-m1",
    "topicIds": [
      "cloud-m1"
    ],
    "subtopicIds": [
      "cloud-m1-economics"
    ],
    "topic": "Cloud Fundamentals",
    "subtopic": "Economics",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Cloud Fundamentals misconception: 'Idle always-on VMs can still exceed on-prem costs'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Meters resource usage (vCPU-hrs, GB, requests) for pay-per-use billing",
        "explanation": "Incorrect. Refers to 'Measured Service' (Cloud Fundamentals): Tracks exact monthly spend per team."
      },
      {
        "id": "opt-02",
        "text": "Shifts from upfront hardware purchases (CapEx) to variable pay-as-you-go (OpEx)",
        "explanation": "Correctly clarifies the rule: Idle always-on VMs can still exceed on-prem costs"
      },
      {
        "id": "opt-03",
        "text": "Private virtual network connecting containers on the same host",
        "explanation": "Incorrect. Refers to 'Docker Bridge Network' (Docker): User-defined bridges give automatic DNS by name."
      },
      {
        "id": "opt-04",
        "text": "Scale compute outward or inward quickly to match fluctuating demand",
        "explanation": "Incorrect. Refers to 'Rapid Elasticity' (Cloud Fundamentals): Auto-scale web servers during traffic spikes."
      },
      {
        "id": "opt-05",
        "text": "Fetches stdout/stderr streams of a container's main process",
        "explanation": "Incorrect. Refers to 'docker logs' (Docker): First diagnostic command for crashed containers."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Clarification on CapEx vs OpEx: Shifts from upfront hardware purchases (CapEx) to variable pay-as-you-go (OpEx) Avoid the trap: Idle always-on VMs can still exceed on-prem costs.",
    "example": "Improves financial agility for startups and labs",
    "examTrap": "Idle always-on VMs can still exceed on-prem costs",
    "keyTakeaway": "CapEx vs OpEx: Shifts from upfront hardware purchases (CapEx) to variable pay-as-you-go (OpEx)",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q182",
    "subjectId": "cloud",
    "moduleId": "cloud-m1",
    "topicIds": [
      "cloud-m1"
    ],
    "subtopicIds": [
      "cloud-m1-aws"
    ],
    "topic": "Cloud Vendors",
    "subtopic": "AWS",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Cloud Vendors misconception: 'S3 is object storage, not a POSIX local disk'?",
    "options": [
      {
        "id": "opt-01",
        "text": "SDN service providing virtual networks, subnets, routers, and floating IPs",
        "explanation": "Incorrect. Refers to 'OpenStack Neutron' (OpenStack): Connects private tenant networks externally."
      },
      {
        "id": "opt-02",
        "text": "Modified guest OS communicates with hypervisor via efficient hypercalls (VirtIO)",
        "explanation": "Incorrect. Refers to 'Paravirtualization' (Virtualization): Boosts disk and network I/O inside VMs."
      },
      {
        "id": "opt-03",
        "text": "Background service building images and managing containers/networks/volumes",
        "explanation": "Incorrect. Refers to 'Docker Daemon (dockerd)' (Docker): Listens for CLI requests from docker client."
      },
      {
        "id": "opt-04",
        "text": "Stores sensitive data (passwords/tokens/TLS) base64-encoded for Pod injection",
        "explanation": "Incorrect. Refers to 'Kubernetes Secret' (Kubernetes): Enable encryption-at-rest in etcd for production."
      },
      {
        "id": "opt-05",
        "text": "Elastic Compute Cloud (VMs) and Simple Storage Service (object storage)",
        "explanation": "Correctly clarifies the rule: S3 is object storage, not a POSIX local disk"
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Clarification on AWS EC2 & S3: Elastic Compute Cloud (VMs) and Simple Storage Service (object storage) Avoid the trap: S3 is object storage, not a POSIX local disk.",
    "example": "Core IaaS blocks for apps and backups",
    "examTrap": "S3 is object storage, not a POSIX local disk",
    "keyTakeaway": "AWS EC2 & S3: Elastic Compute Cloud (VMs) and Simple Storage Service (object storage)",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q183",
    "subjectId": "cloud",
    "moduleId": "cloud-m1",
    "topicIds": [
      "cloud-m1"
    ],
    "subtopicIds": [
      "cloud-m1-azure/gcp"
    ],
    "topic": "Cloud Vendors",
    "subtopic": "Azure/GCP",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Cloud Vendors misconception: 'Do not confuse IaaS VMs with serverless functions'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Cloud-hosted persistent storage billed by capacity and tier",
        "explanation": "Incorrect. Refers to 'Storage as a Service (StaaS)' (Service Models): Off-site backups, RAID volumes, and archives."
      },
      {
        "id": "opt-02",
        "text": "Flagship IaaS virtual machine services from Microsoft and Google",
        "explanation": "Correctly clarifies the rule: Do not confuse IaaS VMs with serverless functions"
      },
      {
        "id": "opt-03",
        "text": "Isolates PID, network, mount, hostname, IPC, and user views per container",
        "explanation": "Incorrect. Refers to 'Linux Namespaces' (Virtualization): Makes each container feel like an isolated host."
      },
      {
        "id": "opt-04",
        "text": "Provision compute/storage automatically without human provider intervention",
        "explanation": "Incorrect. Refers to 'On-Demand Self-Service' (Cloud Fundamentals): Spin up VMs or buckets in seconds via console/API."
      },
      {
        "id": "opt-05",
        "text": "Allocating more total vCPUs/RAM to VMs than physically installed",
        "explanation": "Incorrect. Refers to 'Overcommitment' (Virtualization): Boosts density when VMs are mostly idle."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Clarification on Azure VMs & GCP Compute Engine: Flagship IaaS virtual machine services from Microsoft and Google Avoid the trap: Do not confuse IaaS VMs with serverless functions.",
    "example": "Deploy Linux/Windows servers across global regions",
    "examTrap": "Do not confuse IaaS VMs with serverless functions",
    "keyTakeaway": "Azure VMs & GCP Compute Engine: Flagship IaaS virtual machine services from Microsoft and Google",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 1"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q184",
    "subjectId": "cloud",
    "moduleId": "cloud-m2",
    "topicIds": [
      "cloud-m2"
    ],
    "subtopicIds": [
      "cloud-m2-hypervisor"
    ],
    "topic": "Virtualization",
    "subtopic": "Hypervisor",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Virtualization misconception: 'Requires BIOS virtualization enabled'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Read-only stacked filesystem layers cached for reuse",
        "explanation": "Incorrect. Refers to 'Docker Image Layers' (Docker): Speeds rebuilds when only app code changes."
      },
      {
        "id": "opt-02",
        "text": "Assigns newly created unscheduled Pods to suitable worker nodes",
        "explanation": "Incorrect. Refers to 'kube-scheduler' (Kubernetes): Matches CPU/RAM requests, affinity, and taints."
      },
      {
        "id": "opt-03",
        "text": "Provision compute/storage automatically without human provider intervention",
        "explanation": "Incorrect. Refers to 'On-Demand Self-Service' (Cloud Fundamentals): Spin up VMs or buckets in seconds via console/API."
      },
      {
        "id": "opt-04",
        "text": "Open-source Type 1 virtualization built into Linux kernel using VT-x/AMD-V",
        "explanation": "Correctly clarifies the rule: Requires BIOS virtualization enabled"
      },
      {
        "id": "opt-05",
        "text": "Persistent storage mounted outside a container's ephemeral layer",
        "explanation": "Incorrect. Refers to 'Docker Volume' (Docker): Preserves database files across restarts/deletes."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Clarification on KVM: Open-source Type 1 virtualization built into Linux kernel using VT-x/AMD-V Avoid the trap: Requires BIOS virtualization enabled.",
    "example": "Default hypervisor behind most OpenStack clouds",
    "examTrap": "Requires BIOS virtualization enabled",
    "keyTakeaway": "KVM: Open-source Type 1 virtualization built into Linux kernel using VT-x/AMD-V",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q185",
    "subjectId": "cloud",
    "moduleId": "cloud-m2",
    "topicIds": [
      "cloud-m2"
    ],
    "subtopicIds": [
      "cloud-m2-hypervisor"
    ],
    "topic": "Virtualization",
    "subtopic": "Hypervisor",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Virtualization misconception: 'Higher overhead than OS-level containers'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Elastic Compute Cloud (VMs) and Simple Storage Service (object storage)",
        "explanation": "Incorrect. Refers to 'AWS EC2 & S3' (Cloud Vendors): Core IaaS blocks for apps and backups."
      },
      {
        "id": "opt-02",
        "text": "Emulates hardware completely so unmodified guest OSes run in isolated VMs",
        "explanation": "Correctly clarifies the rule: Higher overhead than OS-level containers"
      },
      {
        "id": "opt-03",
        "text": "Stores non-sensitive configuration key-value pairs decoupled from images",
        "explanation": "Incorrect. Refers to 'ConfigMap' (Kubernetes): Inject settings as env vars or files without rebuild."
      },
      {
        "id": "opt-04",
        "text": "SDN service providing virtual networks, subnets, routers, and floating IPs",
        "explanation": "Incorrect. Refers to 'OpenStack Neutron' (OpenStack): Connects private tenant networks externally."
      },
      {
        "id": "opt-05",
        "text": "Isolates PID, network, mount, hostname, IPC, and user views per container",
        "explanation": "Incorrect. Refers to 'Linux Namespaces' (Virtualization): Makes each container feel like an isolated host."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Clarification on Full Virtualization: Emulates hardware completely so unmodified guest OSes run in isolated VMs Avoid the trap: Higher overhead than OS-level containers.",
    "example": "Run stock Ubuntu or Windows Server guests safely",
    "examTrap": "Higher overhead than OS-level containers",
    "keyTakeaway": "Full Virtualization: Emulates hardware completely so unmodified guest OSes run in isolated VMs",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q186",
    "subjectId": "cloud",
    "moduleId": "cloud-m2",
    "topicIds": [
      "cloud-m2"
    ],
    "subtopicIds": [
      "cloud-m2-hypervisor"
    ],
    "topic": "Virtualization",
    "subtopic": "Hypervisor",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Virtualization misconception: 'Requires paravirt drivers or guest kernel support'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Uncontrolled growth of forgotten, idle, or unpatched VMs",
        "explanation": "Incorrect. Refers to 'VM Sprawl' (Virtualization): Wastes budget and widens attack surface."
      },
      {
        "id": "opt-02",
        "text": "Stores sensitive data (passwords/tokens/TLS) base64-encoded for Pod injection",
        "explanation": "Incorrect. Refers to 'Kubernetes Secret' (Kubernetes): Enable encryption-at-rest in etcd for production."
      },
      {
        "id": "opt-03",
        "text": "Auto-scales Pod replica count using CPU/memory or custom metrics",
        "explanation": "Incorrect. Refers to 'Horizontal Pod Autoscaler (HPA)' (Kubernetes): Handles traffic spikes and scales down when idle."
      },
      {
        "id": "opt-04",
        "text": "Modified guest OS communicates with hypervisor via efficient hypercalls (VirtIO)",
        "explanation": "Correctly clarifies the rule: Requires paravirt drivers or guest kernel support"
      },
      {
        "id": "opt-05",
        "text": "Image registry storing and serving VM OS disk templates",
        "explanation": "Incorrect. Refers to 'OpenStack Glance' (OpenStack): Provides Ubuntu 22.04 base images for VM launch."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Clarification on Paravirtualization: Modified guest OS communicates with hypervisor via efficient hypercalls (VirtIO) Avoid the trap: Requires paravirt drivers or guest kernel support.",
    "example": "Boosts disk and network I/O inside VMs",
    "examTrap": "Requires paravirt drivers or guest kernel support",
    "keyTakeaway": "Paravirtualization: Modified guest OS communicates with hypervisor via efficient hypercalls (VirtIO)",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q187",
    "subjectId": "cloud",
    "moduleId": "cloud-m2",
    "topicIds": [
      "cloud-m2"
    ],
    "subtopicIds": [
      "cloud-m2-os-virtualization"
    ],
    "topic": "Virtualization",
    "subtopic": "OS Virtualization",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Virtualization misconception: 'Namespaces isolate; cgroups limit resources'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Declaratively creates/updates cluster objects from a YAML manifest",
        "explanation": "Incorrect. Refers to 'kubectl apply -f' (Kubernetes): Standard reproducible GitOps deployment workflow."
      },
      {
        "id": "opt-02",
        "text": "Publicly routable IP mapped via NAT to a VM's private tenant IP",
        "explanation": "Incorrect. Refers to 'Floating IP' (OpenStack): Enables external SSH/HTTP access to tenant VMs."
      },
      {
        "id": "opt-03",
        "text": "Background service building images and managing containers/networks/volumes",
        "explanation": "Incorrect. Refers to 'Docker Daemon (dockerd)' (Docker): Listens for CLI requests from docker client."
      },
      {
        "id": "opt-04",
        "text": "Isolates PID, network, mount, hostname, IPC, and user views per container",
        "explanation": "Correctly clarifies the rule: Namespaces isolate; cgroups limit resources"
      },
      {
        "id": "opt-05",
        "text": "Provider secures 'of the cloud'; customer secures 'in the cloud' (data/IAM/OS)",
        "explanation": "Incorrect. Refers to 'Shared Responsibility Model' (Operations): Clarifies who patches guest OS and configures firewalls."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Clarification on Linux Namespaces: Isolates PID, network, mount, hostname, IPC, and user views per container Avoid the trap: Namespaces isolate; cgroups limit resources.",
    "example": "Makes each container feel like an isolated host",
    "examTrap": "Namespaces isolate; cgroups limit resources",
    "keyTakeaway": "Linux Namespaces: Isolates PID, network, mount, hostname, IPC, and user views per container",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 2 & 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q188",
    "subjectId": "cloud",
    "moduleId": "cloud-m2",
    "topicIds": [
      "cloud-m2"
    ],
    "subtopicIds": [
      "cloud-m2-os-virtualization"
    ],
    "topic": "Virtualization",
    "subtopic": "OS Virtualization",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Virtualization misconception: 'Do not confuse cgroups with namespaces'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Stores non-sensitive configuration key-value pairs decoupled from images",
        "explanation": "Incorrect. Refers to 'ConfigMap' (Kubernetes): Inject settings as env vars or files without rebuild."
      },
      {
        "id": "opt-02",
        "text": "Contract defining guaranteed uptime (e.g., 99.9%) and remedies",
        "explanation": "Incorrect. Refers to 'SLA (Service Level Agreement)' (Operations): Sets reliability targets when selecting cloud vendors."
      },
      {
        "id": "opt-03",
        "text": "Limits, accounts for, and prioritizes CPU, RAM, and I/O per container",
        "explanation": "Correctly clarifies the rule: Do not confuse cgroups with namespaces"
      },
      {
        "id": "opt-04",
        "text": "Public container image registry hosting official base images",
        "explanation": "Incorrect. Refers to 'Docker Hub' (Docker): Used by docker pull nginx / python."
      },
      {
        "id": "opt-05",
        "text": "Isolates PID, network, mount, hostname, IPC, and user views per container",
        "explanation": "Incorrect. Refers to 'Linux Namespaces' (Virtualization): Makes each container feel like an isolated host."
      }
    ],
    "correctOptionId": "opt-03",
    "explanation": "Clarification on Linux cgroups: Limits, accounts for, and prioritizes CPU, RAM, and I/O per container Avoid the trap: Do not confuse cgroups with namespaces.",
    "example": "Stops one runaway container from starving the host",
    "examTrap": "Do not confuse cgroups with namespaces",
    "keyTakeaway": "Linux cgroups: Limits, accounts for, and prioritizes CPU, RAM, and I/O per container",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 2 & 5"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q189",
    "subjectId": "cloud",
    "moduleId": "cloud-m2",
    "topicIds": [
      "cloud-m2"
    ],
    "subtopicIds": [
      "cloud-m2-snapshots"
    ],
    "topic": "Virtualization",
    "subtopic": "Snapshots",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Virtualization misconception: 'Snapshots are NOT off-site backups'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Cloud-hosted persistent storage billed by capacity and tier",
        "explanation": "Incorrect. Refers to 'Storage as a Service (StaaS)' (Service Models): Off-site backups, RAID volumes, and archives."
      },
      {
        "id": "opt-02",
        "text": "Persistent storage mounted outside a container's ephemeral layer",
        "explanation": "Incorrect. Refers to 'Docker Volume' (Docker): Preserves database files across restarts/deletes."
      },
      {
        "id": "opt-03",
        "text": "Public container image registry hosting official base images",
        "explanation": "Incorrect. Refers to 'Docker Hub' (Docker): Used by docker pull nginx / python."
      },
      {
        "id": "opt-04",
        "text": "Point-in-time capture of a VM disk state for quick rollback",
        "explanation": "Correctly clarifies the rule: Snapshots are NOT off-site backups"
      },
      {
        "id": "opt-05",
        "text": "Maintains iptables/IPVS rules on each node for Service traffic routing",
        "explanation": "Incorrect. Refers to 'kube-proxy' (Kubernetes): Forwards Service virtual IP traffic to healthy Pods."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Clarification on VM Snapshot: Point-in-time capture of a VM disk state for quick rollback Avoid the trap: Snapshots are NOT off-site backups.",
    "example": "Take before risky OS upgrades or kernel patching",
    "examTrap": "Snapshots are NOT off-site backups",
    "keyTakeaway": "VM Snapshot: Point-in-time capture of a VM disk state for quick rollback",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q190",
    "subjectId": "cloud",
    "moduleId": "cloud-m2",
    "topicIds": [
      "cloud-m2"
    ],
    "subtopicIds": [
      "cloud-m2-provisioning"
    ],
    "topic": "Virtualization",
    "subtopic": "Provisioning",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Virtualization misconception: 'Heavy memory overcommit causes thrashing'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Allocating more total vCPUs/RAM to VMs than physically installed",
        "explanation": "Correctly clarifies the rule: Heavy memory overcommit causes thrashing"
      },
      {
        "id": "opt-02",
        "text": "Core compute service managing VM lifecycle (launch, pause, migrate, terminate)",
        "explanation": "Incorrect. Refers to 'OpenStack Nova' (OpenStack): Schedules VMs onto healthy hypervisor nodes."
      },
      {
        "id": "opt-03",
        "text": "Distributed consistent key-value store persisting cluster desired state",
        "explanation": "Incorrect. Refers to 'etcd' (Kubernetes): Back up regularly for disaster recovery."
      },
      {
        "id": "opt-04",
        "text": "Open-source Type 1 virtualization built into Linux kernel using VT-x/AMD-V",
        "explanation": "Incorrect. Refers to 'KVM' (Virtualization): Default hypervisor behind most OpenStack clouds."
      },
      {
        "id": "opt-05",
        "text": "Stripes with distributed parity across 3+ disks, surviving 1 disk failure",
        "explanation": "Incorrect. Refers to 'RAID 5' (Storage): Balances efficiency, read speed, and redundancy."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Clarification on Overcommitment: Allocating more total vCPUs/RAM to VMs than physically installed Avoid the trap: Heavy memory overcommit causes thrashing.",
    "example": "Boosts density when VMs are mostly idle",
    "examTrap": "Heavy memory overcommit causes thrashing",
    "keyTakeaway": "Overcommitment: Allocating more total vCPUs/RAM to VMs than physically installed",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q191",
    "subjectId": "cloud",
    "moduleId": "cloud-m2",
    "topicIds": [
      "cloud-m2"
    ],
    "subtopicIds": [
      "cloud-m2-challenges"
    ],
    "topic": "Virtualization",
    "subtopic": "Challenges",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Virtualization misconception: 'Prevented via quotas, tagging, and cleanup'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Uncontrolled growth of forgotten, idle, or unpatched VMs",
        "explanation": "Correctly clarifies the rule: Prevented via quotas, tagging, and cleanup"
      },
      {
        "id": "opt-02",
        "text": "Elastic Compute Cloud (VMs) and Simple Storage Service (object storage)",
        "explanation": "Incorrect. Refers to 'AWS EC2 & S3' (Cloud Vendors): Core IaaS blocks for apps and backups."
      },
      {
        "id": "opt-03",
        "text": "Node agent ensuring containers in assigned PodSpecs run healthily",
        "explanation": "Incorrect. Refers to 'kubelet' (Kubernetes): Reports node and Pod health to control plane."
      },
      {
        "id": "opt-04",
        "text": "Stores non-sensitive configuration key-value pairs decoupled from images",
        "explanation": "Incorrect. Refers to 'ConfigMap' (Kubernetes): Inject settings as env vars or files without rebuild."
      },
      {
        "id": "opt-05",
        "text": "Isolates PID, network, mount, hostname, IPC, and user views per container",
        "explanation": "Incorrect. Refers to 'Linux Namespaces' (Virtualization): Makes each container feel like an isolated host."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Clarification on VM Sprawl: Uncontrolled growth of forgotten, idle, or unpatched VMs Avoid the trap: Prevented via quotas, tagging, and cleanup.",
    "example": "Wastes budget and widens attack surface",
    "examTrap": "Prevented via quotas, tagging, and cleanup",
    "keyTakeaway": "VM Sprawl: Uncontrolled growth of forgotten, idle, or unpatched VMs",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 2"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q192",
    "subjectId": "cloud",
    "moduleId": "cloud-m3",
    "topicIds": [
      "cloud-m3"
    ],
    "subtopicIds": [
      "cloud-m3-compute"
    ],
    "topic": "OpenStack",
    "subtopic": "Compute",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common OpenStack misconception: 'Nova manages compute; Neutron handles networking'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Uncontrolled growth of forgotten, idle, or unpatched VMs",
        "explanation": "Incorrect. Refers to 'VM Sprawl' (Virtualization): Wastes budget and widens attack surface."
      },
      {
        "id": "opt-02",
        "text": "Core compute service managing VM lifecycle (launch, pause, migrate, terminate)",
        "explanation": "Correctly clarifies the rule: Nova manages compute; Neutron handles networking"
      },
      {
        "id": "opt-03",
        "text": "Allocating more total vCPUs/RAM to VMs than physically installed",
        "explanation": "Incorrect. Refers to 'Overcommitment' (Virtualization): Boosts density when VMs are mostly idle."
      },
      {
        "id": "opt-04",
        "text": "Persistent block storage attaching virtual volumes to VM instances",
        "explanation": "Incorrect. Refers to 'OpenStack Cinder' (OpenStack): Retains DB files even after VM termination."
      },
      {
        "id": "opt-05",
        "text": "Managed OS, runtime, middleware, and scaling so devs only deploy code",
        "explanation": "Incorrect. Refers to 'Platform as a Service (PaaS)' (Service Models): Examples: App Engine, Azure App Service, Heroku."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Clarification on OpenStack Nova: Core compute service managing VM lifecycle (launch, pause, migrate, terminate) Avoid the trap: Nova manages compute; Neutron handles networking.",
    "example": "Schedules VMs onto healthy hypervisor nodes",
    "examTrap": "Nova manages compute; Neutron handles networking",
    "keyTakeaway": "OpenStack Nova: Core compute service managing VM lifecycle (launch, pause, migrate, terminate)",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q193",
    "subjectId": "cloud",
    "moduleId": "cloud-m3",
    "topicIds": [
      "cloud-m3"
    ],
    "subtopicIds": [
      "cloud-m3-images"
    ],
    "topic": "OpenStack",
    "subtopic": "Images",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common OpenStack misconception: 'Glance stores templates, not running VMs'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Stores sensitive data (passwords/tokens/TLS) base64-encoded for Pod injection",
        "explanation": "Incorrect. Refers to 'Kubernetes Secret' (Kubernetes): Enable encryption-at-rest in etcd for production."
      },
      {
        "id": "opt-02",
        "text": "Image registry storing and serving VM OS disk templates",
        "explanation": "Correctly clarifies the rule: Glance stores templates, not running VMs"
      },
      {
        "id": "opt-03",
        "text": "Limits, accounts for, and prioritizes CPU, RAM, and I/O per container",
        "explanation": "Incorrect. Refers to 'Linux cgroups' (Virtualization): Stops one runaway container from starving the host."
      },
      {
        "id": "opt-04",
        "text": "SDN service providing virtual networks, subnets, routers, and floating IPs",
        "explanation": "Incorrect. Refers to 'OpenStack Neutron' (OpenStack): Connects private tenant networks externally."
      },
      {
        "id": "opt-05",
        "text": "Elastic Compute Cloud (VMs) and Simple Storage Service (object storage)",
        "explanation": "Incorrect. Refers to 'AWS EC2 & S3' (Cloud Vendors): Core IaaS blocks for apps and backups."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Clarification on OpenStack Glance: Image registry storing and serving VM OS disk templates Avoid the trap: Glance stores templates, not running VMs.",
    "example": "Provides Ubuntu 22.04 base images for VM launch",
    "examTrap": "Glance stores templates, not running VMs",
    "keyTakeaway": "OpenStack Glance: Image registry storing and serving VM OS disk templates",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q194",
    "subjectId": "cloud",
    "moduleId": "cloud-m3",
    "topicIds": [
      "cloud-m3"
    ],
    "subtopicIds": [
      "cloud-m3-networking"
    ],
    "topic": "OpenStack",
    "subtopic": "Networking",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common OpenStack misconception: 'Attach Floating IP for external SSH access'?",
    "options": [
      {
        "id": "opt-01",
        "text": "SDN service providing virtual networks, subnets, routers, and floating IPs",
        "explanation": "Correctly clarifies the rule: Attach Floating IP for external SSH access"
      },
      {
        "id": "opt-02",
        "text": "Image registry storing and serving VM OS disk templates",
        "explanation": "Incorrect. Refers to 'OpenStack Glance' (OpenStack): Provides Ubuntu 22.04 base images for VM launch."
      },
      {
        "id": "opt-03",
        "text": "Point-in-time capture of a VM disk state for quick rollback",
        "explanation": "Incorrect. Refers to 'VM Snapshot' (Virtualization): Take before risky OS upgrades or kernel patching."
      },
      {
        "id": "opt-04",
        "text": "Stores non-sensitive configuration key-value pairs decoupled from images",
        "explanation": "Incorrect. Refers to 'ConfigMap' (Kubernetes): Inject settings as env vars or files without rebuild."
      },
      {
        "id": "opt-05",
        "text": "Background service building images and managing containers/networks/volumes",
        "explanation": "Incorrect. Refers to 'Docker Daemon (dockerd)' (Docker): Listens for CLI requests from docker client."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Clarification on OpenStack Neutron: SDN service providing virtual networks, subnets, routers, and floating IPs Avoid the trap: Attach Floating IP for external SSH access.",
    "example": "Connects private tenant networks externally",
    "examTrap": "Attach Floating IP for external SSH access",
    "keyTakeaway": "OpenStack Neutron: SDN service providing virtual networks, subnets, routers, and floating IPs",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q195",
    "subjectId": "cloud",
    "moduleId": "cloud-m3",
    "topicIds": [
      "cloud-m3"
    ],
    "subtopicIds": [
      "cloud-m3-storage"
    ],
    "topic": "OpenStack",
    "subtopic": "Storage",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common OpenStack misconception: 'Ephemeral root disks vanish when VM is deleted'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Elastic Compute Cloud (VMs) and Simple Storage Service (object storage)",
        "explanation": "Incorrect. Refers to 'AWS EC2 & S3' (Cloud Vendors): Core IaaS blocks for apps and backups."
      },
      {
        "id": "opt-02",
        "text": "RAID 0 stripes for speed (zero redundancy); RAID 1 mirrors for fault tolerance",
        "explanation": "Incorrect. Refers to 'RAID 0 vs RAID 1' (Storage): Use RAID 1 for OS/configs; RAID 0 for scratch."
      },
      {
        "id": "opt-03",
        "text": "Publicly routable IP mapped via NAT to a VM's private tenant IP",
        "explanation": "Incorrect. Refers to 'Floating IP' (OpenStack): Enables external SSH/HTTP access to tenant VMs."
      },
      {
        "id": "opt-04",
        "text": "Persistent block storage attaching virtual volumes to VM instances",
        "explanation": "Correctly clarifies the rule: Ephemeral root disks vanish when VM is deleted"
      },
      {
        "id": "opt-05",
        "text": "Isolates PID, network, mount, hostname, IPC, and user views per container",
        "explanation": "Incorrect. Refers to 'Linux Namespaces' (Virtualization): Makes each container feel like an isolated host."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Clarification on OpenStack Cinder: Persistent block storage attaching virtual volumes to VM instances Avoid the trap: Ephemeral root disks vanish when VM is deleted.",
    "example": "Retains DB files even after VM termination",
    "examTrap": "Ephemeral root disks vanish when VM is deleted",
    "keyTakeaway": "OpenStack Cinder: Persistent block storage attaching virtual volumes to VM instances",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q196",
    "subjectId": "cloud",
    "moduleId": "cloud-m3",
    "topicIds": [
      "cloud-m3"
    ],
    "subtopicIds": [
      "cloud-m3-identity"
    ],
    "topic": "OpenStack",
    "subtopic": "Identity",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common OpenStack misconception: 'CLI/Horizon calls fail without a Keystone token'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Central identity service handling auth, tokens, roles, and service catalog",
        "explanation": "Correctly clarifies the rule: CLI/Horizon calls fail without a Keystone token"
      },
      {
        "id": "opt-02",
        "text": "Provision compute/storage automatically without human provider intervention",
        "explanation": "Incorrect. Refers to 'On-Demand Self-Service' (Cloud Fundamentals): Spin up VMs or buckets in seconds via console/API."
      },
      {
        "id": "opt-03",
        "text": "Public/private key pair injected at VM launch for passwordless login",
        "explanation": "Incorrect. Refers to 'SSH Key Pair' (OpenStack): Login via ssh -i key.pem ubuntu@<ip>."
      },
      {
        "id": "opt-04",
        "text": "Fetches stdout/stderr streams of a container's main process",
        "explanation": "Incorrect. Refers to 'docker logs' (Docker): First diagnostic command for crashed containers."
      },
      {
        "id": "opt-05",
        "text": "Maintains iptables/IPVS rules on each node for Service traffic routing",
        "explanation": "Incorrect. Refers to 'kube-proxy' (Kubernetes): Forwards Service virtual IP traffic to healthy Pods."
      }
    ],
    "correctOptionId": "opt-01",
    "explanation": "Clarification on OpenStack Keystone: Central identity service handling auth, tokens, roles, and service catalog Avoid the trap: CLI/Horizon calls fail without a Keystone token.",
    "example": "Authorizes every API call across OpenStack services",
    "examTrap": "CLI/Horizon calls fail without a Keystone token",
    "keyTakeaway": "OpenStack Keystone: Central identity service handling auth, tokens, roles, and service catalog",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q197",
    "subjectId": "cloud",
    "moduleId": "cloud-m3",
    "topicIds": [
      "cloud-m3"
    ],
    "subtopicIds": [
      "cloud-m3-access"
    ],
    "topic": "OpenStack",
    "subtopic": "Access",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common OpenStack misconception: 'Protect private key with chmod 400'?",
    "options": [
      {
        "id": "opt-01",
        "text": "COPY copies files plainly; ADD also extracts local tars and fetches URLs",
        "explanation": "Incorrect. Refers to 'COPY vs ADD' (Docker): Prefer COPY for predictable transparent builds."
      },
      {
        "id": "opt-02",
        "text": "Limits, accounts for, and prioritizes CPU, RAM, and I/O per container",
        "explanation": "Incorrect. Refers to 'Linux cgroups' (Virtualization): Stops one runaway container from starving the host."
      },
      {
        "id": "opt-03",
        "text": "Point-in-time capture of a VM disk state for quick rollback",
        "explanation": "Incorrect. Refers to 'VM Snapshot' (Virtualization): Take before risky OS upgrades or kernel patching."
      },
      {
        "id": "opt-04",
        "text": "Distributed consistent key-value store persisting cluster desired state",
        "explanation": "Incorrect. Refers to 'etcd' (Kubernetes): Back up regularly for disaster recovery."
      },
      {
        "id": "opt-05",
        "text": "Public/private key pair injected at VM launch for passwordless login",
        "explanation": "Correctly clarifies the rule: Protect private key with chmod 400"
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Clarification on SSH Key Pair: Public/private key pair injected at VM launch for passwordless login Avoid the trap: Protect private key with chmod 400.",
    "example": "Login via ssh -i key.pem ubuntu@<ip>",
    "examTrap": "Protect private key with chmod 400",
    "keyTakeaway": "SSH Key Pair: Public/private key pair injected at VM launch for passwordless login",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q198",
    "subjectId": "cloud",
    "moduleId": "cloud-m3",
    "topicIds": [
      "cloud-m3"
    ],
    "subtopicIds": [
      "cloud-m3-ip-addressing"
    ],
    "topic": "OpenStack",
    "subtopic": "IP Addressing",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common OpenStack misconception: 'Does not alter the VM's internal interface IP'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Provision compute/storage automatically without human provider intervention",
        "explanation": "Incorrect. Refers to 'On-Demand Self-Service' (Cloud Fundamentals): Spin up VMs or buckets in seconds via console/API."
      },
      {
        "id": "opt-02",
        "text": "Publicly routable IP mapped via NAT to a VM's private tenant IP",
        "explanation": "Correctly clarifies the rule: Does not alter the VM's internal interface IP"
      },
      {
        "id": "opt-03",
        "text": "Shifts from upfront hardware purchases (CapEx) to variable pay-as-you-go (OpEx)",
        "explanation": "Incorrect. Refers to 'CapEx vs OpEx' (Cloud Fundamentals): Improves financial agility for startups and labs."
      },
      {
        "id": "opt-04",
        "text": "Image registry storing and serving VM OS disk templates",
        "explanation": "Incorrect. Refers to 'OpenStack Glance' (OpenStack): Provides Ubuntu 22.04 base images for VM launch."
      },
      {
        "id": "opt-05",
        "text": "Auto-scales Pod replica count using CPU/memory or custom metrics",
        "explanation": "Incorrect. Refers to 'Horizontal Pod Autoscaler (HPA)' (Kubernetes): Handles traffic spikes and scales down when idle."
      }
    ],
    "correctOptionId": "opt-02",
    "explanation": "Clarification on Floating IP: Publicly routable IP mapped via NAT to a VM's private tenant IP Avoid the trap: Does not alter the VM's internal interface IP.",
    "example": "Enables external SSH/HTTP access to tenant VMs",
    "examTrap": "Does not alter the VM's internal interface IP",
    "keyTakeaway": "Floating IP: Publicly routable IP mapped via NAT to a VM's private tenant IP",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 3"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q199",
    "subjectId": "cloud",
    "moduleId": "cloud-m4",
    "topicIds": [
      "cloud-m4"
    ],
    "subtopicIds": [
      "cloud-m4-paas"
    ],
    "topic": "Service Models",
    "subtopic": "PaaS",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Service Models misconception: 'Less low-level OS kernel control'?",
    "options": [
      {
        "id": "opt-01",
        "text": "COPY copies files plainly; ADD also extracts local tars and fetches URLs",
        "explanation": "Incorrect. Refers to 'COPY vs ADD' (Docker): Prefer COPY for predictable transparent builds."
      },
      {
        "id": "opt-02",
        "text": "Distributed consistent key-value store persisting cluster desired state",
        "explanation": "Incorrect. Refers to 'etcd' (Kubernetes): Back up regularly for disaster recovery."
      },
      {
        "id": "opt-03",
        "text": "Multi-tenant infrastructure operated by a third-party provider",
        "explanation": "Incorrect. Refers to 'Public Cloud' (Deployment Models): Low upfront cost and massive global scale."
      },
      {
        "id": "opt-04",
        "text": "Managed OS, runtime, middleware, and scaling so devs only deploy code",
        "explanation": "Correctly clarifies the rule: Less low-level OS kernel control"
      },
      {
        "id": "opt-05",
        "text": "Auto-scales Pod replica count using CPU/memory or custom metrics",
        "explanation": "Incorrect. Refers to 'Horizontal Pod Autoscaler (HPA)' (Kubernetes): Handles traffic spikes and scales down when idle."
      }
    ],
    "correctOptionId": "opt-04",
    "explanation": "Clarification on Platform as a Service (PaaS): Managed OS, runtime, middleware, and scaling so devs only deploy code Avoid the trap: Less low-level OS kernel control.",
    "example": "Examples: App Engine, Azure App Service, Heroku",
    "examTrap": "Less low-level OS kernel control",
    "keyTakeaway": "Platform as a Service (PaaS): Managed OS, runtime, middleware, and scaling so devs only deploy code",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 4"
    ],
    "verificationStatus": "reviewed"
  },
  {
    "id": "CLOUD-Q200",
    "subjectId": "cloud",
    "moduleId": "cloud-m4",
    "topicIds": [
      "cloud-m4"
    ],
    "subtopicIds": [
      "cloud-m4-staas"
    ],
    "topic": "Service Models",
    "subtopic": "StaaS",
    "difficulty": "Hard",
    "questionType": "Exam Trap",
    "question": "Which option correctly resolves this common Service Models misconception: 'RAID protects against disk failure, NOT accidental delete'?",
    "options": [
      {
        "id": "opt-01",
        "text": "Auto-scales Pod replica count using CPU/memory or custom metrics",
        "explanation": "Incorrect. Refers to 'Horizontal Pod Autoscaler (HPA)' (Kubernetes): Handles traffic spikes and scales down when idle."
      },
      {
        "id": "opt-02",
        "text": "Central REST gateway validating all Kubernetes API and kubectl requests",
        "explanation": "Incorrect. Refers to 'kube-apiserver' (Kubernetes): Only component communicating directly with etcd."
      },
      {
        "id": "opt-03",
        "text": "Modified guest OS communicates with hypervisor via efficient hypercalls (VirtIO)",
        "explanation": "Incorrect. Refers to 'Paravirtualization' (Virtualization): Boosts disk and network I/O inside VMs."
      },
      {
        "id": "opt-04",
        "text": "Isolates PID, network, mount, hostname, IPC, and user views per container",
        "explanation": "Incorrect. Refers to 'Linux Namespaces' (Virtualization): Makes each container feel like an isolated host."
      },
      {
        "id": "opt-05",
        "text": "Cloud-hosted persistent storage billed by capacity and tier",
        "explanation": "Correctly clarifies the rule: RAID protects against disk failure, NOT accidental delete"
      }
    ],
    "correctOptionId": "opt-05",
    "explanation": "Clarification on Storage as a Service (StaaS): Cloud-hosted persistent storage billed by capacity and tier Avoid the trap: RAID protects against disk failure, NOT accidental delete.",
    "example": "Off-site backups, RAID volumes, and archives",
    "examTrap": "RAID protects against disk failure, NOT accidental delete",
    "keyTakeaway": "Storage as a Service (StaaS): Cloud-hosted persistent storage billed by capacity and tier",
    "sourceReferences": [
      "CC & ODS.pdf, Sess. 4"
    ],
    "verificationStatus": "reviewed"
  }
];
