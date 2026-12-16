export type CloudModuleIcon = "server" | "network" | "gauge" | "layers" | "hard-drive";

export interface CloudModule {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: CloudModuleIcon;
}

export interface CloudExperiment {
  id: string;
  number: string;
  title: string;
  status: "COMING SOON";
  description: string;
}

export type CloudToolCategory =
  | "Cloud Platforms"
  | "Virtualization"
  | "Containers and Orchestration"
  | "Infrastructure as Code"
  | "Configuration Management"
  | "Networking"
  | "Operating Systems"
  | "Cloud Storage"
  | "Serverless Computing"
  | "Monitoring"
  | "DevOps and CI/CD"
  | "Cloud Development"
  | "Cloud Databases";

export interface CloudTool {
  id: number;
  name: string;
  category: CloudToolCategory;
  description: string;
  url: string;
  slug: string;
}

export const cloudModules: readonly CloudModule[] = [
  {
    id: "fundamental-cloud-computing-and-virtualization",
    number: "01",
    title: "FUNDAMENTAL CLOUD COMPUTING AND VIRTUALIZATION",
    description:
      "Core cloud computing foundations, virtualization principles, hypervisors, and resource abstraction.",
    icon: "server",
  },
  {
    id: "understanding-cloud-models-and-architectures",
    number: "02",
    title: "UNDERSTANDING CLOUD MODELS AND ARCHITECTURES",
    description:
      "Public, private, hybrid, and community deployment models alongside service-oriented cloud architectures.",
    icon: "network",
  },
  {
    id: "understanding-cloud-services-applications-and-capacity-planning",
    number: "03",
    title: "UNDERSTANDING CLOUD SERVICES, APPLICATIONS AND CAPACITY PLANNING",
    description:
      "Cloud service delivery models, application workloads, scalability patterns, and capacity planning.",
    icon: "gauge",
  },
  {
    id: "exploring-platform-as-a-service",
    number: "04",
    title: "EXPLORING PLATFORM AS A SERVICE (PaaS)",
    description:
      "Managed application runtimes, cloud developer platforms, deployment automation, and PaaS workflows.",
    icon: "layers",
  },
  {
    id: "exploring-infrastructure-as-a-service",
    number: "05",
    title: "EXPLORING INFRASTRUCTURE AS A SERVICE (IaaS)",
    description:
      "On-demand compute instances, cloud storage volumes, virtual networking, and infrastructure control.",
    icon: "hard-drive",
  },
];

export const cloudExperiments: readonly CloudExperiment[] = Array.from({ length: 10 }, (_, i) => ({
  id: String(i + 1),
  number: String(i + 1).padStart(2, "0"),
  title: "COMING SOON",
  status: "COMING SOON" as const,
  description: "Practical cloud computing experiment content will be available soon.",
}));

export const cloudToolCategories: readonly CloudToolCategory[] = [
  "Cloud Platforms",
  "Virtualization",
  "Containers and Orchestration",
  "Infrastructure as Code",
  "Configuration Management",
  "Networking",
  "Operating Systems",
  "Cloud Storage",
  "Serverless Computing",
  "Monitoring",
  "DevOps and CI/CD",
  "Cloud Development",
  "Cloud Databases",
];

export const cloudTools: readonly CloudTool[] = [
  // A. Cloud Platforms — 6
  {
    id: 1,
    name: "Amazon Web Services (AWS)",
    category: "Cloud Platforms",
    description:
      "On-demand cloud computing platform offering compute, storage, and managed services.",
    url: "https://aws.amazon.com/",
    slug: "amazonaws",
  },
  {
    id: 2,
    name: "Microsoft Azure",
    category: "Cloud Platforms",
    description:
      "Cloud computing service for building, testing, deploying, and managing applications.",
    url: "https://azure.microsoft.com/",
    slug: "microsoftazure",
  },
  {
    id: 3,
    name: "Google Cloud Platform",
    category: "Cloud Platforms",
    description: "Suite of modular cloud services for computing, data storage, analytics, and ML.",
    url: "https://cloud.google.com/",
    slug: "googlecloud",
  },
  {
    id: 4,
    name: "IBM Cloud",
    category: "Cloud Platforms",
    description: "Enterprise cloud platform combining IaaS, PaaS, and hybrid cloud capabilities.",
    url: "https://www.ibm.com/cloud",
    slug: "ibmcloud",
  },
  {
    id: 5,
    name: "Oracle Cloud",
    category: "Cloud Platforms",
    description:
      "Cloud infrastructure and platform services for enterprise workloads and databases.",
    url: "https://www.oracle.com/cloud/",
    slug: "oracle",
  },
  {
    id: 6,
    name: "Alibaba Cloud",
    category: "Cloud Platforms",
    description:
      "Global cloud computing services providing elastic compute, storage, and networking.",
    url: "https://www.alibabacloud.com/",
    slug: "alibabacloud",
  },

  // B. Virtualization — 4
  {
    id: 7,
    name: "VMware",
    category: "Virtualization",
    description: "Enterprise virtualization and cloud infrastructure hypervisor software.",
    url: "https://www.vmware.com/",
    slug: "vmware",
  },
  {
    id: 8,
    name: "VirtualBox",
    category: "Virtualization",
    description: "Open-source cross-platform Type-2 hypervisor for desktop virtualization.",
    url: "https://www.virtualbox.org/",
    slug: "virtualbox",
  },
  {
    id: 9,
    name: "Microsoft Hyper-V",
    category: "Virtualization",
    description: "Native hardware virtualization hypervisor built into Windows and Windows Server.",
    url: "https://learn.microsoft.com/en-us/virtualization/hyper-v-on-windows/",
    slug: "hyperv",
  },
  {
    id: 10,
    name: "KVM",
    category: "Virtualization",
    description: "Kernel-based Virtual Machine turning the Linux kernel into a Type-1 hypervisor.",
    url: "https://linux-kvm.org/",
    slug: "kvm",
  },

  // C. Containers and Orchestration — 4
  {
    id: 11,
    name: "Docker",
    category: "Containers and Orchestration",
    description:
      "Platform for packaging, shipping, and running applications inside isolated containers.",
    url: "https://www.docker.com/",
    slug: "docker",
  },
  {
    id: 12,
    name: "Podman",
    category: "Containers and Orchestration",
    description: "Daemonless, rootless OCI container engine for managing containers and pods.",
    url: "https://podman.io/",
    slug: "podman",
  },
  {
    id: 13,
    name: "Kubernetes",
    category: "Containers and Orchestration",
    description:
      "Open-source system for automating deployment, scaling, and management of containers.",
    url: "https://kubernetes.io/",
    slug: "kubernetes",
  },
  {
    id: 14,
    name: "OpenShift",
    category: "Containers and Orchestration",
    description: "Enterprise Kubernetes container platform with integrated developer workflows.",
    url: "https://www.redhat.com/en/technologies/cloud-computing/openshift",
    slug: "redhatopenshift",
  },

  // D. Infrastructure as Code — 4
  {
    id: 15,
    name: "Terraform",
    category: "Infrastructure as Code",
    description: "Declarative infrastructure-as-code tool for provisioning multi-cloud resources.",
    url: "https://www.terraform.io/",
    slug: "terraform",
  },
  {
    id: 16,
    name: "AWS CloudFormation",
    category: "Infrastructure as Code",
    description:
      "Template-based service for modeling and provisioning AWS infrastructure resources.",
    url: "https://aws.amazon.com/cloudformation/",
    slug: "cloudformation",
  },
  {
    id: 17,
    name: "Azure Bicep",
    category: "Infrastructure as Code",
    description: "Domain-specific language using declarative syntax to deploy Azure resources.",
    url: "https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/",
    slug: "azurebicep",
  },
  {
    id: 18,
    name: "Pulumi",
    category: "Infrastructure as Code",
    description:
      "Modern infrastructure-as-code platform using general-purpose programming languages.",
    url: "https://www.pulumi.com/",
    slug: "pulumi",
  },

  // E. Configuration Management — 3
  {
    id: 19,
    name: "Ansible",
    category: "Configuration Management",
    description:
      "Agentless automation engine for configuration management and application deployment.",
    url: "https://docs.ansible.com/",
    slug: "ansible",
  },
  {
    id: 20,
    name: "Chef",
    category: "Configuration Management",
    description:
      "Automation platform turning infrastructure configuration into versioned Ruby code.",
    url: "https://www.chef.io/",
    slug: "chef",
  },
  {
    id: 21,
    name: "Puppet",
    category: "Configuration Management",
    description:
      "Declarative configuration management tool for enforcing consistent server states.",
    url: "https://www.puppet.com/",
    slug: "puppet",
  },

  // F. Networking — 4
  {
    id: 22,
    name: "Cisco Packet Tracer",
    category: "Networking",
    description:
      "Interactive network simulation tool for designing and testing virtual topologies.",
    url: "https://www.netacad.com/cisco-packet-tracer",
    slug: "cisco",
  },
  {
    id: 23,
    name: "Wireshark",
    category: "Networking",
    description: "Network protocol analyzer for deep packet inspection and traffic diagnostics.",
    url: "https://www.wireshark.org/",
    slug: "wireshark",
  },
  {
    id: 24,
    name: "Nginx",
    category: "Networking",
    description: "High-performance web server, reverse proxy, and HTTP load balancer.",
    url: "https://nginx.org/",
    slug: "nginx",
  },
  {
    id: 25,
    name: "HAProxy",
    category: "Networking",
    description:
      "Reliable TCP/HTTP load balancer and proxying solution for high-availability apps.",
    url: "https://www.haproxy.org/",
    slug: "haproxy",
  },

  // G. Operating Systems — 3
  {
    id: 26,
    name: "Linux",
    category: "Operating Systems",
    description:
      "Open-source Unix-like kernel powering the majority of cloud servers and containers.",
    url: "https://www.kernel.org/",
    slug: "linux",
  },
  {
    id: 27,
    name: "Ubuntu Server",
    category: "Operating Systems",
    description:
      "Popular Linux distribution optimized for cloud instances, containers, and clusters.",
    url: "https://ubuntu.com/server",
    slug: "ubuntu",
  },
  {
    id: 28,
    name: "Windows Server",
    category: "Operating Systems",
    description:
      "Enterprise server operating system supporting hybrid cloud and Hyper-V workloads.",
    url: "https://www.microsoft.com/en-us/windows-server",
    slug: "windows",
  },

  // H. Cloud Storage — 4
  {
    id: 29,
    name: "Amazon S3",
    category: "Cloud Storage",
    description: "Scalable object storage service for data lakes, backups, and static web assets.",
    url: "https://aws.amazon.com/s3/",
    slug: "amazons3",
  },
  {
    id: 30,
    name: "Azure Blob Storage",
    category: "Cloud Storage",
    description: "Massively scalable object storage for unstructured cloud-native data workloads.",
    url: "https://azure.microsoft.com/en-us/products/storage/blobs",
    slug: "azurestorage",
  },
  {
    id: 31,
    name: "Google Cloud Storage",
    category: "Cloud Storage",
    description: "Unified object storage service with global edge caching and lifecycle policies.",
    url: "https://cloud.google.com/storage",
    slug: "googlecloudstorage",
  },
  {
    id: 32,
    name: "MinIO",
    category: "Cloud Storage",
    description: "High-performance, S3-compatible open-source object storage for private clouds.",
    url: "https://min.io/",
    slug: "minio",
  },

  // I. Serverless Computing — 3
  {
    id: 33,
    name: "AWS Lambda",
    category: "Serverless Computing",
    description: "Event-driven serverless compute service that runs code without managing servers.",
    url: "https://aws.amazon.com/lambda/",
    slug: "awslambda",
  },
  {
    id: 34,
    name: "Azure Functions",
    category: "Serverless Computing",
    description: "Serverless compute solution for running event-triggered functions in Azure.",
    url: "https://azure.microsoft.com/en-us/products/functions",
    slug: "azurefunctions",
  },
  {
    id: 35,
    name: "Google Cloud Functions",
    category: "Serverless Computing",
    description: "Scalable pay-as-you-go functions-as-a-service for cloud event pipelines.",
    url: "https://cloud.google.com/functions",
    slug: "googlecloudfunctions",
  },

  // J. Monitoring — 4
  {
    id: 36,
    name: "Prometheus",
    category: "Monitoring",
    description: "Open-source systems monitoring and alerting toolkit with a time-series database.",
    url: "https://prometheus.io/",
    slug: "prometheus",
  },
  {
    id: 37,
    name: "Grafana",
    category: "Monitoring",
    description: "Observability platform for interactive metrics dashboards and log visualization.",
    url: "https://grafana.com/",
    slug: "grafana",
  },
  {
    id: 38,
    name: "Nagios",
    category: "Monitoring",
    description:
      "Infrastructure monitoring system tracking servers, switches, and critical services.",
    url: "https://www.nagios.org/",
    slug: "nagios",
  },
  {
    id: 39,
    name: "Datadog",
    category: "Monitoring",
    description: "Cloud-scale monitoring and security platform for infrastructure, APM, and logs.",
    url: "https://www.datadoghq.com/",
    slug: "datadog",
  },

  // K. DevOps and CI/CD — 4
  {
    id: 40,
    name: "Jenkins",
    category: "DevOps and CI/CD",
    description:
      "Open-source automation server supporting continuous integration and delivery pipelines.",
    url: "https://www.jenkins.io/",
    slug: "jenkins",
  },
  {
    id: 41,
    name: "Git",
    category: "DevOps and CI/CD",
    description: "Distributed version control system for tracking source code and configuration.",
    url: "https://git-scm.com/",
    slug: "git",
  },
  {
    id: 42,
    name: "GitHub Actions",
    category: "DevOps and CI/CD",
    description: "Automated CI/CD workflows integrated directly into GitHub repositories.",
    url: "https://github.com/features/actions",
    slug: "githubactions",
  },
  {
    id: 43,
    name: "GitLab CI/CD",
    category: "DevOps and CI/CD",
    description:
      "Built-in continuous integration, testing, and deployment pipeline tool in GitLab.",
    url: "https://docs.gitlab.com/ee/ci/",
    slug: "gitlab",
  },

  // L. Cloud Development — 4
  {
    id: 44,
    name: "Visual Studio Code",
    category: "Cloud Development",
    description: "Extensible code editor with remote containers, SSH, and cloud SDK extensions.",
    url: "https://code.visualstudio.com/",
    slug: "visualstudiocode",
  },
  {
    id: 45,
    name: "AWS CloudShell",
    category: "Cloud Development",
    description: "Browser-based pre-authenticated shell for managing AWS resources directly.",
    url: "https://aws.amazon.com/cloudshell/",
    slug: "awscloudshell",
  },
  {
    id: 46,
    name: "Azure Cloud Shell",
    category: "Cloud Development",
    description:
      "Interactive browser-accessible Bash and PowerShell terminal for Azure management.",
    url: "https://learn.microsoft.com/en-us/azure/cloud-shell/overview",
    slug: "azurecloudshell",
  },
  {
    id: 47,
    name: "Google Cloud Shell",
    category: "Cloud Development",
    description: "Online Linux terminal and code editor preloaded with Google Cloud CLI tools.",
    url: "https://cloud.google.com/shell",
    slug: "googlecloudshell",
  },

  // M. Cloud Databases — 4
  {
    id: 48,
    name: "Amazon RDS",
    category: "Cloud Databases",
    description: "Managed relational database service supporting PostgreSQL, MySQL, and MariaDB.",
    url: "https://aws.amazon.com/rds/",
    slug: "amazonrds",
  },
  {
    id: 49,
    name: "Azure SQL Database",
    category: "Cloud Databases",
    description: "Fully managed intelligent relational SQL database engine running in Azure.",
    url: "https://azure.microsoft.com/en-us/products/azure-sql/database",
    slug: "azuresql",
  },
  {
    id: 50,
    name: "Google Cloud SQL",
    category: "Cloud Databases",
    description: "Fully managed relational database service for MySQL, PostgreSQL, and SQL Server.",
    url: "https://cloud.google.com/sql",
    slug: "googlecloudsql",
  },
  {
    id: 51,
    name: "MongoDB Atlas",
    category: "Cloud Databases",
    description: "Multi-cloud developer data platform providing fully managed MongoDB clusters.",
    url: "https://www.mongodb.com/atlas",
    slug: "mongodb",
  },
];
