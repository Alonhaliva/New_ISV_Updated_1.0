# CSV Bulk Import - Quick Reference

## 📥 Quick Start

1. **Login:** `/admin/login` (admin@svisraelhub.com / admin123)
2. **Click:** "Bulk Import" button on any tab
3. **Download:** CSV template
4. **Fill:** Your data in Excel/Sheets
5. **Upload:** Drag & drop or select file
6. **Import:** Review preview and click Import

---

## 📋 CSV Templates

### Companies
**Required:** name, industry, location  
**Optional:** logo, employees, connection, description, website, email, phone, linkedin, latitude, longitude

### Jobs
**Required:** title, company, location  
**Optional:** logo, type, salary, tags, description  
**Tags format:** `Python|AWS|Docker` (pipe-separated)

### Events
**Required:** title, date, time, location, venue  
**Optional:** attendees, type, description

---

## ⚠️ Important Rules

1. **Headers:** First row must match template columns
2. **Commas:** Wrap text with commas in quotes: `"San Francisco, CA"`
3. **Tags:** Separate with pipe `|` not comma: `Python|AWS|Kubernetes`
4. **Required fields:** Cannot be empty
5. **File format:** Must be `.csv` (UTF-8 encoding)
6. **Max size:** 10MB

---

## ✅ CSV Examples

### Companies Example
```csv
name,logo,industry,location,employees
Wiz,W,Cybersecurity,"San Francisco, CA",1000+
monday.com,M,Work Management,"San Francisco, CA",1500+
```

### Jobs Example
```csv
title,company,location,salary,tags
Senior Engineer,Wiz,"San Francisco, CA",$180k - $250k,Python|AWS|Kubernetes
Product Manager,monday.com,"San Francisco, CA",$150k - $200k,B2B SaaS|Agile
```

### Events Example
```csv
title,date,time,location,venue,attendees,type
Tech Founders Meetup,"Jan 15, 2025",6:00 PM PST,"San Francisco, CA",WeWork Mission,120,Networking
```

---

## 🛠️ Common Issues & Fixes

| Problem | Solution |
|---------|----------|
| Parse error | Save as CSV (not Excel) |
| Missing columns | Use exact template headers |
| Validation errors | Check error messages for row/field |
| Special characters | Save with UTF-8 encoding |
| Tags not working | Use pipe `\|` not comma |

---

## 💡 Pro Tips

- **Test first:** Upload 5 items to verify format
- **Use template:** Always start with downloaded template
- **Clean data:** Remove extra spaces, check formatting
- **Split large imports:** 50-100 items per file max
- **Backup:** Keep original data before importing

---

## 📊 Validation Process

1. ✅ File format check (.csv)
2. ✅ Column headers validation
3. ✅ Required fields check
4. ✅ Data format verification
5. ✅ Preview first 5 items
6. ✅ Import confirmation

---

## 🎯 Example Workflow

```
1. Download Template
   ↓
2. Open in Excel/Sheets
   ↓
3. Fill in your data
   ↓
4. Save as CSV (UTF-8)
   ↓
5. Upload to admin panel
   ↓
6. Review validation & preview
   ↓
7. Click "Import"
   ↓
8. ✅ Done!
```

---

## 📞 Need Help?

**Full documentation:** See `CSV_IMPORT_GUIDE.md`

**Template location:** `public/templates/*.csv`

**Download templates from:**
- Admin panel → Bulk Import → Download Template

---

**Ready to import? Download a template and get started!** 🚀

