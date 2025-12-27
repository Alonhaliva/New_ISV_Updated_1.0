export interface Job {
  id: number;
  title: string;
  company: string;
  logo: string;
  location: string;
  type: string;
  salary: string;
  posted: string;
  tags: string[];
  description?: string;
}

export interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  venue: string;
  attendees: number;
  type: string;
  description?: string;
  image?: string;
}

export interface CommunityMember {
  id: number;
  fullName: string;
  email: string;
  phone?: string;
  company?: string;
  jobTitle?: string;
  linkedIn?: string;
  interests: string[];
  joinedAt: string;
}

