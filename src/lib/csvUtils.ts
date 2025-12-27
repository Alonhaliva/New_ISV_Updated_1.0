import { Company } from "@/types/company";
import { Job, Event } from "@/types/admin";

// CSV Templates
export const companyCSVTemplate = `name,logo,industry,location,employees,connection,description,website,email,phone,linkedin,latitude,longitude
Wiz,W,Cybersecurity,"San Francisco, CA",1000+,"Founded by Israeli entrepreneurs",Cloud security platform,https://wiz.io,info@wiz.io,,https://linkedin.com/company/wizsecurity,37.7749,-122.4194`;

export const jobCSVTemplate = `title,company,logo,location,type,salary,tags,description
Senior Software Engineer,Wiz,W,"San Francisco, CA",Full-time,$180k - $250k,"Python|AWS|Kubernetes",Join our engineering team`;

export const eventCSVTemplate = `title,date,time,location,venue,attendees,type,description
Israeli Tech Founders Meetup,"Jan 15, 2025",6:00 PM PST,"San Francisco, CA","WeWork, Mission Street",120,Networking,Monthly networking event for Israeli founders`;

// Download CSV template
export const downloadCSVTemplate = (type: "company" | "job" | "event") => {
  let template = "";
  let filename = "";

  switch (type) {
    case "company":
      template = companyCSVTemplate;
      filename = "companies_template.csv";
      break;
    case "job":
      template = jobCSVTemplate;
      filename = "jobs_template.csv";
      break;
    case "event":
      template = eventCSVTemplate;
      filename = "events_template.csv";
      break;
  }

  const blob = new Blob([template], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);
  link.setAttribute("href", url);
  link.setAttribute("download", filename);
  link.style.visibility = "hidden";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// Parse CSV
export const parseCSV = (csvText: string): string[][] => {
  const lines = csvText.split("\n").filter(line => line.trim());
  return lines.map(line => {
    const values: string[] = [];
    let current = "";
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      
      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === "," && !inQuotes) {
        values.push(current.trim());
        current = "";
      } else {
        current += char;
      }
    }
    values.push(current.trim());
    return values;
  });
};

// Convert CSV to Companies
export const csvToCompanies = (csvText: string): Company[] => {
  const rows = parseCSV(csvText);
  const headers = rows[0].map(h => h.toLowerCase());
  
  return rows.slice(1).map((row, index) => {
    const obj: any = {};
    headers.forEach((header, i) => {
      obj[header] = row[i] || "";
    });

    return {
      id: Date.now() + index,
      name: obj.name || "",
      logo: obj.logo || obj.name?.charAt(0).toUpperCase() || "?",
      industry: obj.industry || "",
      location: obj.location || "",
      employees: obj.employees || "",
      connection: obj.connection || "",
      description: obj.description || "",
      website: obj.website || "",
      email: obj.email || "",
      phone: obj.phone || "",
      linkedin: obj.linkedin || "",
      coordinates: {
        lat: parseFloat(obj.latitude) || 37.7749,
        lng: parseFloat(obj.longitude) || -122.4194,
      },
    };
  });
};

// Convert CSV to Jobs
export const csvToJobs = (csvText: string): Job[] => {
  const rows = parseCSV(csvText);
  const headers = rows[0].map(h => h.toLowerCase());
  
  return rows.slice(1).map((row, index) => {
    const obj: any = {};
    headers.forEach((header, i) => {
      obj[header] = row[i] || "";
    });

    return {
      id: Date.now() + index,
      title: obj.title || "",
      company: obj.company || "",
      logo: obj.logo || obj.company?.charAt(0).toUpperCase() || "?",
      location: obj.location || "",
      type: obj.type || "Full-time",
      salary: obj.salary || "",
      posted: "Just now",
      tags: obj.tags ? obj.tags.split("|").map((t: string) => t.trim()) : [],
      description: obj.description || "",
    };
  });
};

// Convert CSV to Events
export const csvToEvents = (csvText: string): Event[] => {
  const rows = parseCSV(csvText);
  const headers = rows[0].map(h => h.toLowerCase());
  
  return rows.slice(1).map((row, index) => {
    const obj: any = {};
    headers.forEach((header, i) => {
      obj[header] = row[i] || "";
    });

    return {
      id: Date.now() + index,
      title: obj.title || "",
      date: obj.date || "",
      time: obj.time || "",
      location: obj.location || "",
      venue: obj.venue || "",
      attendees: parseInt(obj.attendees) || 0,
      type: obj.type || "Networking",
      description: obj.description || "",
    };
  });
};

// Validate CSV structure
export const validateCSV = (csvText: string, type: "company" | "job" | "event"): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  try {
    const rows = parseCSV(csvText);
    
    if (rows.length < 2) {
      errors.push("CSV file must contain at least a header row and one data row");
      return { valid: false, errors };
    }

    const headers = rows[0].map(h => h.toLowerCase());
    let requiredFields: string[] = [];

    switch (type) {
      case "company":
        requiredFields = ["name", "industry", "location"];
        break;
      case "job":
        requiredFields = ["title", "company", "location"];
        break;
      case "event":
        requiredFields = ["title", "date", "time", "location", "venue"];
        break;
    }

    const missingFields = requiredFields.filter(field => !headers.includes(field));
    if (missingFields.length > 0) {
      errors.push(`Missing required columns: ${missingFields.join(", ")}`);
    }

    // Validate data rows
    rows.slice(1).forEach((row, index) => {
      requiredFields.forEach(field => {
        const fieldIndex = headers.indexOf(field);
        if (fieldIndex === -1 || !row[fieldIndex] || row[fieldIndex].trim() === "") {
          errors.push(`Row ${index + 2}: Missing value for "${field}"`);
        }
      });
    });

  } catch (error) {
    errors.push("Failed to parse CSV file. Please check the file format.");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};

