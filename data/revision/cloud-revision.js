window.CCEE_REVISION = window.CCEE_REVISION || {};
window.CCEE_REVISION.cloud = [
  {
    "front": "Type 1 vs Type 2 hypervisor?",
    "back": "Type 1 runs bare-metal (KVM, ESXi); Type 2 runs on a host OS (VirtualBox)."
  },
  {
    "front": "Docker -p 8080:80 meaning?",
    "back": "Maps HOST port 8080 -> CONTAINER port 80."
  },
  {
    "front": "Dockerfile RUN vs CMD?",
    "back": "RUN executes at build time; CMD sets default startup command at container launch."
  },
  {
    "front": "Smallest deployable Kubernetes unit?",
    "back": "A Pod (wraps 1+ containers sharing network/storage)."
  },
  {
    "front": "ClusterIP vs NodePort?",
    "back": "ClusterIP = internal cluster IP; NodePort = exposes port 30000-32767 on every node."
  }
];
