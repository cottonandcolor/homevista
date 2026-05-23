"use client";

import { useState, useRef } from "react";
import { FileSpreadsheet, Download, X, CheckCircle, AlertCircle, Upload } from "lucide-react";
import Papa from "papaparse";

export interface CsvRow {
  title: string;
  price: string;
  type: string;
  status: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  beds: string;
  baths: string;
  sqft: string;
  lot_size?: string;
  year_built?: string;
  description: string;
  image_url_1?: string;
  image_url_2?: string;
  image_url_3?: string;
  amenities?: string;
}

type ParsedRow = CsvRow & {
  _valid: boolean;
  _errors: string[];
}

const TEMPLATE_HEADERS = [
  "title", "price", "type", "status", "address", "city", "state", "zip",
  "beds", "baths", "sqft", "lot_size", "year_built", "description",
  "image_url_1", "image_url_2", "image_url_3", "amenities"
];

const SAMPLE_ROW = [
  "Beautiful 3BR Family Home", "450000", "HOUSE", "ACTIVE",
  "123 Main St", "Austin", "TX", "78701",
  "3", "2", "1800", "5000", "2005",
  "A charming home with modern finishes and a spacious backyard.",
  "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600",
  "", "", "Pool,Garage,AC"
];

function validateRow(row: CsvRow): ParsedRow {
  const errors: string[] = [];
  if (!row.title?.trim()) errors.push("Title required");
  if (!row.price || isNaN(Number(row.price))) errors.push("Valid price required");
  if (!row.address?.trim()) errors.push("Address required");
  if (!row.city?.trim()) errors.push("City required");
  if (!row.beds || isNaN(Number(row.beds))) errors.push("Valid beds required");
  if (!row.baths || isNaN(Number(row.baths))) errors.push("Valid baths required");
  if (!row.sqft || isNaN(Number(row.sqft))) errors.push("Valid sqft required");
  return { ...row, _valid: errors.length === 0, _errors: errors };
}

interface CsvUploadProps {
  onImport: (listings: CsvRow[]) => Promise<void>;
}

export default function CsvUpload({ onImport }: CsvUploadProps) {
  const [rows, setRows] = useState<ParsedRow[]>([]);
  const [importing, setImporting] = useState(false);
  const [result, setResult] = useState<{ success: number; skipped: number } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    Papa.parse<CsvRow>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const parsed = results.data.map(validateRow);
        setRows(parsed);
        setResult(null);
      },
    });
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file?.name.endsWith(".csv")) handleFile(file);
  };

  const downloadTemplate = () => {
    const csv = [TEMPLATE_HEADERS.join(","), SAMPLE_ROW.join(",")].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "homevista-listing-template.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = async () => {
    const valid = rows.filter((r) => r._valid);
    if (!valid.length) return;
    setImporting(true);
    try {
      await onImport(valid);
      setResult({ success: valid.length, skipped: rows.length - valid.length });
      setRows([]);
    } finally {
      setImporting(false);
    }
  };

  const validCount = rows.filter((r) => r._valid).length;
  const invalidCount = rows.filter((r) => !r._valid).length;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-700">Bulk CSV Import</h3>
        <button
          type="button"
          onClick={downloadTemplate}
          className="flex items-center gap-1.5 text-sm text-blue-600 hover:text-blue-700 font-medium"
        >
          <Download className="w-4 h-4" />
          Download Template
        </button>
      </div>

      {rows.length === 0 ? (
        <div
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          onClick={() => fileRef.current?.click()}
          className="border-2 border-dashed border-green-200 rounded-xl p-8 text-center cursor-pointer hover:border-green-400 hover:bg-green-50 transition-all"
        >
          <input
            ref={fileRef}
            type="file"
            accept=".csv"
            className="hidden"
            onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
          />
          <FileSpreadsheet className="w-10 h-10 text-green-400 mx-auto mb-3" />
          <p className="font-medium text-gray-700">Drag & drop your CSV file here</p>
          <p className="text-sm text-gray-400 mt-1">or click to browse · .csv files only</p>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex items-center gap-3 text-sm">
            <span className="flex items-center gap-1 text-green-600 font-medium">
              <CheckCircle className="w-4 h-4" /> {validCount} ready to import
            </span>
            {invalidCount > 0 && (
              <span className="flex items-center gap-1 text-red-500 font-medium">
                <AlertCircle className="w-4 h-4" /> {invalidCount} will be skipped
              </span>
            )}
            <button
              type="button"
              onClick={() => setRows([])}
              className="ml-auto text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="border border-gray-200 rounded-xl overflow-hidden">
            <div className="overflow-x-auto max-h-64">
              <table className="w-full text-xs">
                <thead className="bg-gray-50 sticky top-0">
                  <tr>
                    <th className="px-3 py-2 text-left text-gray-500">Status</th>
                    <th className="px-3 py-2 text-left text-gray-500">Title</th>
                    <th className="px-3 py-2 text-left text-gray-500">Price</th>
                    <th className="px-3 py-2 text-left text-gray-500">City</th>
                    <th className="px-3 py-2 text-left text-gray-500">Type</th>
                    <th className="px-3 py-2 text-left text-gray-500">Errors</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {rows.map((row, i) => (
                    <tr key={i} className={row._valid ? "" : "bg-red-50"}>
                      <td className="px-3 py-2">
                        {row._valid ? (
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        ) : (
                          <AlertCircle className="w-4 h-4 text-red-400" />
                        )}
                      </td>
                      <td className="px-3 py-2 font-medium text-gray-800 max-w-32 truncate">{row.title || "—"}</td>
                      <td className="px-3 py-2 text-gray-600">${Number(row.price).toLocaleString() || "—"}</td>
                      <td className="px-3 py-2 text-gray-600">{row.city || "—"}</td>
                      <td className="px-3 py-2 text-gray-600">{row.type || "—"}</td>
                      <td className="px-3 py-2 text-red-500">{row._errors.join(", ")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <button
            type="button"
            onClick={handleImport}
            disabled={importing || validCount === 0}
            className="w-full bg-green-600 text-white py-2.5 rounded-xl font-medium hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
          >
            {importing ? (
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <Upload className="w-4 h-4" />
            )}
            {importing ? "Importing..." : `Import ${validCount} Listing${validCount !== 1 ? "s" : ""}`}
          </button>
        </div>
      )}

      {result && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-sm">
          <p className="font-semibold text-green-700">Import complete!</p>
          <p className="text-green-600 mt-0.5">
            ✅ {result.success} imported{result.skipped > 0 ? ` · ⚠️ ${result.skipped} skipped` : ""}
          </p>
        </div>
      )}
    </div>
  );
}
