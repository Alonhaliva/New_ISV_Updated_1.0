import { useState } from "react";
import { Button } from "@/components/ui/button";
import { X, Upload, Download, AlertCircle, CheckCircle2 } from "lucide-react";
import { downloadCSVTemplate, validateCSV, csvToCompanies, csvToJobs, csvToEvents } from "@/lib/csvUtils";
import { Company } from "@/types/company";
import { Job, Event } from "@/types/admin";
import { toast } from "@/hooks/use-toast";

interface CSVImportModalProps {
  type: "company" | "job" | "event";
  onImport: (data: Company[] | Job[] | Event[]) => void;
  onClose: () => void;
}

export const CSVImportModal = ({ type, onImport, onClose }: CSVImportModalProps) => {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [validationResult, setValidationResult] = useState<{ valid: boolean; errors: string[] } | null>(null);
  const [previewData, setPreviewData] = useState<any[] | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const entityName = type.charAt(0).toUpperCase() + type.slice(1);
  const entityNamePlural = type === "company" ? "Companies" : type === "job" ? "Jobs" : "Events";

  const handleDownloadTemplate = () => {
    downloadCSVTemplate(type);
    toast({
      title: "Template downloaded",
      description: `${entityName} CSV template has been downloaded.`,
    });
  };

  const handleFileSelect = (selectedFile: File) => {
    if (!selectedFile.name.endsWith(".csv")) {
      toast({
        title: "Invalid file type",
        description: "Please select a CSV file.",
        variant: "destructive",
      });
      return;
    }

    setFile(selectedFile);
    setValidationResult(null);
    setPreviewData(null);

    // Read and validate file
    const reader = new FileReader();
    reader.onload = (e) => {
      const csvText = e.target?.result as string;
      const validation = validateCSV(csvText, type);
      setValidationResult(validation);

      if (validation.valid) {
        // Generate preview
        let data: any[] = [];
        switch (type) {
          case "company":
            data = csvToCompanies(csvText);
            break;
          case "job":
            data = csvToJobs(csvText);
            break;
          case "event":
            data = csvToEvents(csvText);
            break;
        }
        setPreviewData(data.slice(0, 5)); // Show first 5 items
      }
    };
    reader.readAsText(selectedFile);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      handleFileSelect(droppedFile);
    }
  };

  const handleImport = async () => {
    if (!file || !validationResult?.valid) return;

    setIsProcessing(true);

    const reader = new FileReader();
    reader.onload = (e) => {
      const csvText = e.target?.result as string;
      let data: any[] = [];

      switch (type) {
        case "company":
          data = csvToCompanies(csvText);
          break;
        case "job":
          data = csvToJobs(csvText);
          break;
        case "event":
          data = csvToEvents(csvText);
          break;
      }

      onImport(data);
      toast({
        title: "Import successful! 🎉",
        description: `${data.length} ${entityNamePlural.toLowerCase()} have been imported.`,
      });
      setIsProcessing(false);
      onClose();
    };
    reader.readAsText(file);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-2xl border border-border w-full max-w-3xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-card border-b border-border p-6 flex items-center justify-between">
          <div>
            <h3 className="text-xl font-heading font-bold text-foreground">
              Bulk Import {entityNamePlural}
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Upload a CSV file to import multiple {entityNamePlural.toLowerCase()} at once
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="p-6 space-y-6">
          {/* Download Template */}
          <div className="p-4 rounded-xl bg-accent/5 border border-accent/20">
            <div className="flex items-start gap-3">
              <Download className="w-5 h-5 text-accent mt-0.5" />
              <div className="flex-1">
                <h4 className="font-semibold text-foreground mb-1">Download CSV Template</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Get the correct CSV format for importing {entityNamePlural.toLowerCase()}
                </p>
                <Button variant="outline" size="sm" onClick={handleDownloadTemplate} className="gap-2">
                  <Download className="w-4 h-4" />
                  Download Template
                </Button>
              </div>
            </div>
          </div>

          {/* Template Format Info */}
          <div className="p-4 rounded-xl bg-muted/30 border border-border">
            <h4 className="font-semibold text-foreground mb-2">Required CSV Format</h4>
            <div className="text-sm text-muted-foreground space-y-2">
              {type === "company" && (
                <>
                  <p><strong>Required columns:</strong> name, industry, location</p>
                  <p><strong>Optional columns:</strong> logo, employees, connection, description, website, email, phone, linkedin, latitude, longitude</p>
                  <p><strong>Note:</strong> Tags should be separated by pipe (|) character</p>
                </>
              )}
              {type === "job" && (
                <>
                  <p><strong>Required columns:</strong> title, company, location</p>
                  <p><strong>Optional columns:</strong> logo, type, salary, tags, description</p>
                  <p><strong>Note:</strong> Tags should be separated by pipe (|) character, e.g., "Python|AWS|Kubernetes"</p>
                </>
              )}
              {type === "event" && (
                <>
                  <p><strong>Required columns:</strong> title, date, time, location, venue</p>
                  <p><strong>Optional columns:</strong> attendees, type, description</p>
                  <p><strong>Note:</strong> Date format should be like "Jan 15, 2025", time like "6:00 PM PST"</p>
                </>
              )}
            </div>
          </div>

          {/* File Upload Area */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-xl p-8 text-center transition-all ${
              isDragging
                ? "border-accent bg-accent/5"
                : "border-border hover:border-accent/50 hover:bg-accent/5"
            }`}
          >
            <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-foreground font-medium mb-2">
              {file ? file.name : "Drop your CSV file here or click to browse"}
            </p>
            <p className="text-sm text-muted-foreground mb-4">
              Maximum file size: 10MB
            </p>
            <input
              type="file"
              accept=".csv"
              onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
              className="hidden"
              id="csv-file-input"
            />
            <label htmlFor="csv-file-input">
              <Button variant="outline" size="sm" className="gap-2" type="button" onClick={() => document.getElementById("csv-file-input")?.click()}>
                <Upload className="w-4 h-4" />
                Select File
              </Button>
            </label>
          </div>

          {/* Validation Results */}
          {validationResult && (
            <div className={`p-4 rounded-xl border ${
              validationResult.valid
                ? "bg-green-500/5 border-green-500/20"
                : "bg-red-500/5 border-red-500/20"
            }`}>
              <div className="flex items-start gap-3">
                {validationResult.valid ? (
                  <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
                ) : (
                  <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
                )}
                <div className="flex-1">
                  <h4 className={`font-semibold mb-1 ${
                    validationResult.valid ? "text-green-600" : "text-red-600"
                  }`}>
                    {validationResult.valid ? "File is valid!" : "Validation errors found"}
                  </h4>
                  {!validationResult.valid && (
                    <ul className="text-sm text-red-600 space-y-1">
                      {validationResult.errors.map((error, index) => (
                        <li key={index}>• {error}</li>
                      ))}
                    </ul>
                  )}
                  {validationResult.valid && previewData && (
                    <p className="text-sm text-muted-foreground">
                      Ready to import {previewData.length > 5 ? "more than " : ""}{previewData.length} {entityNamePlural.toLowerCase()}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Preview */}
          {previewData && previewData.length > 0 && (
            <div className="border border-border rounded-xl p-4">
              <h4 className="font-semibold text-foreground mb-3">Preview (first 5 items)</h4>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {previewData.map((item, index) => (
                  <div key={index} className="p-3 rounded-lg bg-background border border-border text-sm">
                    {type === "company" && (
                      <div>
                        <span className="font-semibold">{item.name}</span>
                        <span className="text-muted-foreground"> • {item.industry} • {item.location}</span>
                      </div>
                    )}
                    {type === "job" && (
                      <div>
                        <span className="font-semibold">{item.title}</span>
                        <span className="text-muted-foreground"> @ {item.company} • {item.location}</span>
                      </div>
                    )}
                    {type === "event" && (
                      <div>
                        <span className="font-semibold">{item.title}</span>
                        <span className="text-muted-foreground"> • {item.date} • {item.venue}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t border-border">
            <Button
              variant="accent"
              className="flex-1"
              onClick={handleImport}
              disabled={!validationResult?.valid || isProcessing}
            >
              {isProcessing ? "Importing..." : `Import ${entityNamePlural}`}
            </Button>
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

