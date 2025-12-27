# CSV Bulk Import Guide

## 📊 Overview

The admin panel now supports bulk importing of Companies, Jobs, and Events via CSV files. This feature allows you to add multiple entries at once instead of creating them one by one.

## 🚀 Quick Start

1. **Access Admin Panel:** Login at `/admin/login`
2. **Navigate to desired tab:** Companies, Jobs, or Events
3. **Click "Bulk Import" button**
4. **Download template or upload your CSV**

## 📥 How to Use

### Step 1: Download the Template

Each entity type (Companies, Jobs, Events) has its own CSV template with the correct format.

**To download a template:**
1. Click the "Bulk Import" button
2. Click "Download Template" in the modal
3. A CSV file will be downloaded to your computer

### Step 2: Fill in Your Data

Open the downloaded CSV in Excel, Google Sheets, or any text editor and fill in your data following the format.

### Step 3: Upload and Validate

1. Drag & drop your CSV file or click "Select File"
2. The system automatically validates your file
3. View preview of first 5 items
4. Click "Import" if validation passes

### Step 4: Confirm Import

All items will be added to your system immediately!

---

## 📋 CSV Templates & Formats

### 🏢 Companies Template

**Required Columns:**
- `name` - Company name (e.g., "Wiz")
- `industry` - Industry sector (e.g., "Cybersecurity")
- `location` - City and state (e.g., "San Francisco, CA")

**Optional Columns:**
- `logo` - Single letter for logo (e.g., "W")
- `employees` - Employee count (e.g., "1000+")
- `connection` - Israeli connection description
- `description` - Company description
- `website` - Company website URL
- `email` - Contact email
- `phone` - Contact phone
- `linkedin` - LinkedIn profile URL
- `latitude` - Latitude for map (e.g., 37.7749)
- `longitude` - Longitude for map (e.g., -122.4194)

**Example CSV:**
```csv
name,logo,industry,location,employees,connection,description,website,email,phone,linkedin,latitude,longitude
Wiz,W,Cybersecurity,"San Francisco, CA",1000+,"Founded by Israeli entrepreneurs Assaf Rappaport and team",Cloud security platform that provides comprehensive protection,https://wiz.io,info@wiz.io,+1-555-0100,https://linkedin.com/company/wizsecurity,37.7749,-122.4194
monday.com,M,Work Management,"San Francisco, CA",1500+,"Israeli HQ in Tel Aviv, founded by Roy Mann and Eran Zinman",Cloud-based Work OS for team collaboration,https://monday.com,support@monday.com,,https://linkedin.com/company/mondaydotcom,37.7849,-122.4094
```

---

### 💼 Jobs Template

**Required Columns:**
- `title` - Job title (e.g., "Senior Software Engineer")
- `company` - Company name (e.g., "Wiz")
- `location` - Job location (e.g., "San Francisco, CA")

**Optional Columns:**
- `logo` - Single letter for company logo (e.g., "W")
- `type` - Job type: Full-time, Part-time, Contract, Internship (default: Full-time)
- `salary` - Salary range (e.g., "$180k - $250k")
- `tags` - Skills/tags separated by pipe | (e.g., "Python|AWS|Kubernetes")
- `description` - Job description

**Example CSV:**
```csv
title,company,logo,location,type,salary,tags,description
Senior Software Engineer,Wiz,W,"San Francisco, CA",Full-time,$180k - $250k,Python|AWS|Kubernetes,Join our engineering team to build cutting-edge cloud security solutions
Product Manager,monday.com,M,"San Francisco, CA",Full-time,$150k - $200k,B2B SaaS|Agile|Roadmapping,Lead product strategy for our Work OS platform
Full Stack Developer,Fiverr,F,"Mountain View, CA",Full-time,$140k - $190k,React|Node.js|TypeScript,Build features for our marketplace platform
DevOps Engineer,JFrog,J,"Sunnyvale, CA",Contract,$120k - $160k,Docker|Kubernetes|CI/CD,Help scale our DevOps infrastructure
```

**Important Note:** Tags/Skills must be separated by the pipe character `|` (not commas)

---

### 📅 Events Template

**Required Columns:**
- `title` - Event title (e.g., "Israeli Tech Founders Meetup")
- `date` - Event date (e.g., "Jan 15, 2025")
- `time` - Event time (e.g., "6:00 PM PST")
- `location` - City/location (e.g., "San Francisco, CA")
- `venue` - Venue name (e.g., "WeWork, Mission Street")

**Optional Columns:**
- `attendees` - Expected attendee count (e.g., 120)
- `type` - Event type: Networking, Conference, Workshop, Pitch Event, Social (default: Networking)
- `description` - Event description

**Example CSV:**
```csv
title,date,time,location,venue,attendees,type,description
Israeli Tech Founders Meetup,"Jan 15, 2025",6:00 PM PST,"San Francisco, CA","WeWork, Mission Street",120,Networking,Monthly networking event for Israeli founders and entrepreneurs in the Bay Area
Cybersecurity Innovation Summit,"Jan 22, 2025",9:00 AM PST,"Palo Alto, CA",Stanford University,250,Conference,Annual conference showcasing the latest in cybersecurity innovation
VC Office Hours: Israeli Startups,"Feb 5, 2025",2:00 PM PST,Virtual,Zoom,80,Workshop,One-on-one meetings with top VCs for Israeli startups
AI & Machine Learning Happy Hour,"Feb 12, 2025",5:30 PM PST,"San Jose, CA",The Tech Museum,95,Social,Casual networking for AI and ML professionals
```

---

## ⚠️ Important CSV Rules

### 1. Text with Commas
If your data contains commas, wrap it in quotes:
```csv
location,description
"San Francisco, CA","Great company, amazing culture"
```

### 2. Headers Must Match
The first row must contain the exact column names (case-insensitive).

### 3. Required Fields
All required fields must have values. Empty required fields will cause validation errors.

### 4. Special Characters
- Tags: Use pipe `|` to separate (e.g., `Python|AWS|Docker`)
- Quotes: Use `"` for text containing commas
- Line breaks: Use `\n` within quoted text

### 5. File Format
- File extension: `.csv`
- Encoding: UTF-8
- Maximum file size: 10MB

### 6. Numbers
- Coordinates: Use decimal format (e.g., 37.7749, not 37° 46' 29.64")
- Attendees: Whole numbers only (e.g., 120, not "120 people")

---

## ✅ Validation & Error Handling

### Automatic Validation

The system automatically validates your CSV for:

1. **File Format**
   - Must be a `.csv` file
   - Must have valid CSV structure

2. **Required Columns**
   - All required columns must be present
   - Column names are case-insensitive

3. **Required Data**
   - All required fields must have values
   - Empty required fields will be flagged

4. **Data Format**
   - Numbers must be valid (coordinates, attendees)
   - URLs should be properly formatted

### Error Messages

If validation fails, you'll see specific error messages:

```
❌ Missing required columns: name, industry
❌ Row 3: Missing value for "location"
❌ Row 5: Missing value for "title"
```

Fix the errors in your CSV and re-upload.

### Preview Before Import

Before importing, you'll see a preview of the first 5 items to confirm everything looks correct.

---

## 💡 Best Practices

### 1. Start Small
Test with a small CSV (5-10 rows) first to ensure your format is correct.

### 2. Use the Template
Always start with the downloaded template to ensure correct format.

### 3. Clean Your Data
- Remove extra spaces
- Ensure consistent formatting
- Check for special characters

### 4. Backup First
If you're replacing existing data, export it first as a backup.

### 5. Validate in Spreadsheet Software
Use Excel or Google Sheets to validate your data before uploading:
- Check for empty cells in required columns
- Verify number formats
- Look for encoding issues

### 6. Use UTF-8 Encoding
When saving your CSV, always use UTF-8 encoding to support special characters.

---

## 📝 Example Workflows

### Workflow 1: Import 50 Companies

1. Click "Bulk Import" on Companies tab
2. Download `companies_template.csv`
3. Open in Google Sheets
4. Fill in your 50 companies
5. File → Download → CSV (.csv)
6. Upload to admin panel
7. Review preview (first 5 shown)
8. Click "Import Companies"
9. Done! 🎉

### Workflow 2: Import Jobs from Excel

1. Prepare your jobs list in Excel
2. Download the jobs template
3. Copy column headers from template
4. Paste your data below headers
5. Save As → CSV (UTF-8)
6. Upload to admin panel
7. Fix any validation errors
8. Import!

### Workflow 3: Bulk Update Events

1. Export current events (future feature)
2. Make changes in spreadsheet
3. Save as CSV
4. Import updated CSV
5. Delete old events if needed
6. New events are now live!

---

## 🛠️ Troubleshooting

### Problem: "Failed to parse CSV file"
**Solution:** Check that you saved as CSV (not Excel format). Try opening in a text editor to verify it's plain CSV.

### Problem: "Missing required columns"
**Solution:** Ensure the first row has the exact column names from the template (case doesn't matter, but spelling must match).

### Problem: Some rows not importing
**Solution:** Check validation errors - each error message tells you the exact row and field with issues.

### Problem: Special characters display incorrectly
**Solution:** Save your CSV with UTF-8 encoding. In Excel: Save As → Tools → Web Options → Encoding → UTF-8.

### Problem: Tags not working
**Solution:** Tags must be separated by pipe `|` character, not commas. Example: `Python|AWS|Docker`

### Problem: Coordinates not working
**Solution:** Use decimal format: `37.7749,-122.4194` (not degrees/minutes/seconds)

---

## 🎯 Tips & Tricks

### Tip 1: Bulk Generate Coordinates
Use a geocoding service or API to convert addresses to lat/lng coordinates in bulk.

### Tip 2: Formula for Logo Letters
In Excel/Sheets: `=LEFT(A2,1)` to extract first letter of company name for logo.

### Tip 3: Consistent Date Format
Use the same date format throughout: "Jan 15, 2025" or "January 15, 2025"

### Tip 4: Validate Before Upload
Use online CSV validators to check your file structure before uploading.

### Tip 5: Split Large Imports
For 100+ items, split into multiple smaller CSV files for easier error handling.

---

## 📊 Supported File Formats

| Format | Supported | Notes |
|--------|-----------|-------|
| `.csv` | ✅ Yes | Standard CSV format |
| `.xlsx` | ❌ No | Must save as CSV first |
| `.xls` | ❌ No | Must save as CSV first |
| `.txt` | ⚠️ Maybe | If tab or comma-separated |
| `.json` | ❌ No | Not supported |

---

## 🔄 Future Enhancements

Coming soon:
- [ ] Export to CSV
- [ ] Bulk edit via CSV
- [ ] Import history & rollback
- [ ] Duplicate detection
- [ ] Auto-geocoding for addresses
- [ ] Image URL import for logos
- [ ] Scheduled imports
- [ ] CSV templates with example data

---

## 📞 Need Help?

**Common Issues:**
1. File format problems → Use the template
2. Validation errors → Check error messages carefully
3. Encoding issues → Save as UTF-8
4. Special characters → Wrap in quotes

**Still stuck?**
- Check the example CSVs above
- Test with a smaller file first
- Review validation error messages
- Try re-downloading the template

---

## 🎓 Advanced: CSV Structure

For developers or advanced users who want to create CSVs programmatically:

### CSV Format Specification

```csv
column1,column2,"column with, comma",column4
value1,value2,"text with, commas",value4
"line1
line2",value2,value3,value4
```

### Escape Rules
- Commas inside text: Wrap in `"`
- Quotes inside text: Use `""`
- Line breaks: Allowed within `"` quotes
- Special chars: UTF-8 encoding

### Validation Logic
1. Parse CSV into rows
2. Extract headers (row 1)
3. Validate required columns exist
4. For each data row:
   - Check required fields not empty
   - Validate data types
   - Check format constraints
5. Generate preview
6. Import if valid

---

**Your CSV bulk import is ready to use! Start by downloading a template and importing your first batch of data.** 🚀

