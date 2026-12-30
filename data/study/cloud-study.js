window.CCEE_STUDY = window.CCEE_STUDY || {};
window.CCEE_STUDY.cloud = [
  {
    "moduleId": "cloud-m1",
    "title": "Cloud Computing Fundamentals",
    "summary": "On-demand networked delivery of configurable compute, storage, and applications.",
    "points": [
      "5 NIST traits: On-demand self-service, Broad network access, Resource pooling, Rapid elasticity, Measured service",
      "Major public cloud vendors: AWS, Microsoft Azure, GCP"
    ]
  },
  {
    "moduleId": "cloud-m2",
    "title": "Virtualization & Hypervisors",
    "summary": "Abstracts physical hardware into isolated virtual machines (VMs).",
    "points": [
      "Type 1 (bare-metal): KVM, ESXi, Xen, Hyper-V \u2014 runs directly on hardware",
      "Type 2 (hosted): VirtualBox, VMware Workstation \u2014 runs on host OS",
      "Live migration moves running VMs with minimal downtime"
    ]
  },
  {
    "moduleId": "cloud-m3",
    "title": "OpenStack VM Management",
    "summary": "Open-source private cloud platform managed via Horizon web dashboard and CLI.",
    "points": [
      "Flavor = vCPU, RAM, disk size template",
      "Image (Glance) = OS template (e.g., Ubuntu 22.04)",
      "Security Group = virtual stateful firewall (open TCP 22 for SSH)"
    ]
  },
  {
    "moduleId": "cloud-m4",
    "title": "Service & Deployment Models",
    "summary": "Defines shared responsibility and where infrastructure lives.",
    "points": [
      "IaaS: user manages OS upward (EC2, OpenStack VMs)",
      "PaaS: user deploys app code only",
      "SaaS: ready-to-use app (ownCloud lab)",
      "Public, Private, and Hybrid (Private + Public) deployment models"
    ]
  },
  {
    "moduleId": "cloud-m5",
    "title": "Containers & Docker",
    "summary": "OS-level virtualization sharing the host kernel via Linux namespaces and cgroups.",
    "points": [
      "Containers start fast and use far less RAM than full VMs",
      "docker run -d -p HOST:CONTAINER image",
      "RUN executes at build time; CMD sets default startup command",
      "Docker Compose runs multi-container stacks from YAML",
      "docker system prune safely cleans stopped/dangling objects"
    ]
  },
  {
    "moduleId": "cloud-m6",
    "title": "Kubernetes Orchestration",
    "summary": "Automates deployment, scaling, healing, and networking of containerized workloads.",
    "points": [
      "Smallest deployable unit = Pod",
      "Deployment manages ReplicaSets for rolling updates & rollbacks",
      "Service provides stable IP/DNS for ephemeral Pods (ClusterIP, NodePort, LoadBalancer)",
      "spec.selector.matchLabels must match spec.template.metadata.labels"
    ]
  }
];
