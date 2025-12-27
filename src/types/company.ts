export interface Company {
  id: number;
  name: string;
  industry: string;
  location: string;
  employees: string;
  connection: string;
  logo: string;
  description: string;
  website?: string;
  email?: string;
  phone?: string;
  linkedin?: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export const companiesData: Company[] = [
  {
    id: 1,
    name: "Wiz",
    industry: "Cybersecurity",
    location: "San Francisco, CA",
    employees: "1000+",
    connection: "Founded by Israeli entrepreneurs Assaf Rappaport, Ami Luttwak, Yinon Costica, and Roy Reznik",
    logo: "W",
    description: "Wiz is a cloud security company that provides a platform for security teams to identify and remove critical risks in cloud environments. The company's agentless solution scans cloud workloads to detect vulnerabilities and misconfigurations.",
    website: "https://www.wiz.io",
    email: "info@wiz.io",
    linkedin: "https://linkedin.com/company/wizsecurity",
    coordinates: { lat: 37.7749, lng: -122.4194 }
  },
  {
    id: 2,
    name: "monday.com",
    industry: "Work Management",
    location: "San Francisco, CA",
    employees: "1500+",
    connection: "Israeli HQ in Tel Aviv, founded by Roy Mann and Eran Zinman",
    logo: "M",
    description: "monday.com is a cloud-based Work OS where teams create workflow apps to run processes, projects, and everyday work. The platform enables organizations to build custom solutions for their needs.",
    website: "https://monday.com",
    email: "support@monday.com",
    linkedin: "https://linkedin.com/company/mondaydotcom",
    coordinates: { lat: 37.7849, lng: -122.4094 }
  },
  {
    id: 3,
    name: "Fiverr",
    industry: "Freelance Marketplace",
    location: "Mountain View, CA",
    employees: "800+",
    connection: "Israeli founded by Micha Kaufman and Shai Wininger in 2010",
    logo: "F",
    description: "Fiverr is an online marketplace for freelance services. The platform connects businesses with freelancers offering digital services in categories including graphic design, digital marketing, programming, and more.",
    website: "https://www.fiverr.com",
    email: "support@fiverr.com",
    linkedin: "https://linkedin.com/company/fiverr-com",
    coordinates: { lat: 37.3861, lng: -122.0839 }
  },
  {
    id: 4,
    name: "JFrog",
    industry: "DevOps",
    location: "Sunnyvale, CA",
    employees: "1200+",
    connection: "Israeli leadership with HQ in Netanya, founded by Shlomi Ben Haim, Yoav Landman, and Frederic Simon",
    logo: "J",
    description: "JFrog provides a DevOps platform for software management and distribution. The JFrog Platform enables organizations to deliver software updates seamlessly and securely at scale.",
    website: "https://jfrog.com",
    email: "info@jfrog.com",
    linkedin: "https://linkedin.com/company/jfrog-ltd",
    coordinates: { lat: 37.3688, lng: -122.0363 }
  },
  {
    id: 5,
    name: "SentinelOne",
    industry: "Cybersecurity",
    location: "Mountain View, CA",
    employees: "2000+",
    connection: "Israeli founded by Tomer Weingarten and Almog Cohen",
    logo: "S",
    description: "SentinelOne is an autonomous cybersecurity platform that uses AI to prevent, detect, respond, and hunt threats across endpoints, containers, cloud workloads, and IoT devices.",
    website: "https://www.sentinelone.com",
    email: "info@sentinelone.com",
    phone: "+1 (855) 868-3733",
    linkedin: "https://linkedin.com/company/sentinelone",
    coordinates: { lat: 37.3861, lng: -122.0639 }
  },
  {
    id: 6,
    name: "Rapyd",
    industry: "Fintech",
    location: "San Francisco, CA",
    employees: "500+",
    connection: "Israeli founders Arik Shtilman, Arkady Karpman, and Omer Priel",
    logo: "R",
    description: "Rapyd is a global fintech platform that enables companies to accept payments, make payouts, and manage their money across markets. The platform provides local payment methods worldwide.",
    website: "https://www.rapyd.net",
    email: "contact@rapyd.net",
    linkedin: "https://linkedin.com/company/rapyd",
    coordinates: { lat: 37.7649, lng: -122.4294 }
  },
  {
    id: 7,
    name: "Hippo Insurance",
    industry: "InsurTech",
    location: "Palo Alto, CA",
    employees: "600+",
    connection: "Israeli CEO Assaf Wand",
    logo: "H",
    description: "Hippo is a home insurance company that uses smart home technology and data to provide proactive protection for homeowners. The company offers modern, intuitive coverage that prevents damage before it happens.",
    website: "https://www.hippo.com",
    email: "support@hippo.com",
    phone: "+1 (800) 585-0705",
    linkedin: "https://linkedin.com/company/hippo-insurance",
    coordinates: { lat: 37.4419, lng: -122.1430 }
  },
  {
    id: 8,
    name: "Verbit",
    industry: "AI/Transcription",
    location: "San Francisco, CA",
    employees: "400+",
    connection: "Israeli founded by Tom Livne and Eric Shellef",
    logo: "V",
    description: "Verbit is an AI-powered transcription and captioning platform that combines human intelligence with advanced AI to deliver accurate and timely transcription services for enterprises.",
    website: "https://verbit.ai",
    email: "info@verbit.ai",
    linkedin: "https://linkedin.com/company/verbit-ai",
    coordinates: { lat: 37.7549, lng: -122.4394 }
  },
  {
    id: 9,
    name: "Aqua Security",
    industry: "Cybersecurity",
    location: "San Jose, CA",
    employees: "500+",
    connection: "Israeli HQ in Ramat Gan, founded by Dror Davidoff and Amir Jerbi",
    logo: "A",
    description: "Aqua Security is the cloud native security company, providing protection across the entire application lifecycle from development to production across VMs, containers, and serverless.",
    website: "https://www.aquasec.com",
    email: "info@aquasec.com",
    linkedin: "https://linkedin.com/company/aquasecteam",
    coordinates: { lat: 37.3382, lng: -121.8863 }
  },
];
