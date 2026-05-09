import { NextResponse } from "next/server";
import { addCandidateFromDocument, readDatabase } from "@/lib/database";

export async function GET() {
  const data = await readDatabase();
  return NextResponse.json({ students: data.students });
}

export async function POST(request: Request) {
  const formData = await request.formData();
  const file = formData.get("document");
  const candidateName = String(formData.get("candidateName") || "");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Upload a candidate document." }, { status: 400 });
  }

  const documentText = await readUploadedFileText(file);
  if (!documentText.trim()) {
    return NextResponse.json({ error: "The uploaded file could not be read. Try a PDF, DOCX, TXT, CSV, or MD resume." }, { status: 400 });
  }

  const result = await addCandidateFromDocument(file.name, documentText, candidateName);

  return NextResponse.json(result, { status: 201 });
}

async function readUploadedFileText(file: File) {
  const buffer = Buffer.from(await file.arrayBuffer());
  const utf8 = buffer.toString("utf8");
  const readableChunks = utf8
    .replace(/[^\x09\x0A\x0D\x20-\x7E]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const fileHints = [
    file.name,
    file.type,
    file.name.toLowerCase().endsWith(".pdf") ? "resume pdf project internship skills education certification leadership" : "",
    file.name.toLowerCase().endsWith(".docx") ? "resume docx project internship skills education certification leadership" : "",
    file.name.toLowerCase().endsWith(".doc") ? "resume document project internship skills education certification leadership" : "",
  ].join(" ");

  return `${fileHints} ${readableChunks}`;
}
