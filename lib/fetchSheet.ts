import Papa from "papaparse";

import type { SheetName } from "@/lib/types";

type RawRow = Record<string, string>;

const sheetUrlByName: Record<SheetName, string | undefined> = {
  Profile: process.env.SHEET_PROFILE_URL,
  Projects: process.env.SHEET_PROJECTS_URL,
  Experiences: process.env.SHEET_EXPERIENCES_URL,
  Achievements: process.env.SHEET_ACHIEVEMENTS_URL,
  Skills: process.env.SHEET_SKILLS_URL,
  Certifications: process.env.SHEET_CERTIFICATIONS_URL
};

const normalizeKey = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^\w\s]/g, "")
    .replace(/\s+/g, "_");

const normalizeValue = (value: string | undefined) => value?.trim() ?? "";

function buildRowObject(headers: string[], row: string[]) {
  return headers.reduce<RawRow>((accumulator, header, index) => {
    accumulator[header] = normalizeValue(row[index]);
    return accumulator;
  }, {});
}

async function parseCsv(url: string) {
  const response = await fetch(url, {
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error(`Gagal mengambil CSV dari ${url}`);
  }

  const csvText = await response.text();
  const parsed = Papa.parse<RawRow>(csvText, {
    header: true,
    skipEmptyLines: true,
    transformHeader: normalizeKey
  });

  return parsed.data.map((row) =>
    Object.fromEntries(
      Object.entries(row).map(([key, value]) => [key, normalizeValue(value)])
    )
  );
}

async function parseGoogleSheet(sheetName: SheetName) {
  const spreadsheetId = process.env.GOOGLE_SHEETS_ID;
  const apiKey = process.env.GOOGLE_SHEETS_API_KEY;

  if (!spreadsheetId || !apiKey) {
    throw new Error("Konfigurasi Google Sheets API belum lengkap.");
  }

  const response = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(
      sheetName
    )}?key=${apiKey}`,
    {
      cache: "no-store"
    }
  );

  if (!response.ok) {
    throw new Error(`Gagal mengambil sheet ${sheetName} dari Google Sheets API.`);
  }

  const payload = (await response.json()) as {
    values?: string[][];
  };

  const rows = payload.values ?? [];

  if (rows.length === 0) {
    return [];
  }

  const [headerRow, ...dataRows] = rows;
  const headers = headerRow.map(normalizeKey);

  return dataRows
    .filter((row) => row.some((cell) => normalizeValue(cell)))
    .map((row) => buildRowObject(headers, row));
}

function getCsvUrl(sheetName: SheetName) {
  const perSheetUrl = sheetUrlByName[sheetName];
  if (perSheetUrl) {
    return perSheetUrl;
  }

  const templateUrl = process.env.SHEET_URL;
  if (!templateUrl) {
    return undefined;
  }

  if (templateUrl.includes("{{sheet}}")) {
    return templateUrl.replace("{{sheet}}", encodeURIComponent(sheetName));
  }

  return `${templateUrl}${encodeURIComponent(sheetName)}`;
}

export function splitList(value: string) {
  return value
    .split(/\r?\n|[|;,]/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function readValue(row: RawRow, ...keys: string[]) {
  for (const key of keys) {
    const value = row[normalizeKey(key)] ?? row[key];
    if (value) {
      return value;
    }
  }

  return "";
}

export async function fetchSheetData<T>(
  sheetName: SheetName,
  fallback: T[] = [],
  mapper: (row: RawRow) => T
) {
  try {
    let rows: RawRow[] = [];
    const csvUrl = getCsvUrl(sheetName);

    if (csvUrl) {
      rows = await parseCsv(csvUrl);
    } else if (process.env.GOOGLE_SHEETS_ID && process.env.GOOGLE_SHEETS_API_KEY) {
      rows = await parseGoogleSheet(sheetName);
    } else {
      return fallback;
    }

    if (rows.length === 0) {
      return fallback;
    }

    return rows.map(mapper);
  } catch (error) {
    console.error(`[sheet:${sheetName}]`, error);
    return fallback;
  }
}
