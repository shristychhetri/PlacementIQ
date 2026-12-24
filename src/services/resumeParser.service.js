
import { PDFParse } from "pdf-parse";

export const extractResumeText = async (fileBuffer) => {
  if (!fileBuffer || fileBuffer.length === 0) {
    throw new Error("Resume file is empty.");
  }

  const parser = new PDFParse({ data: fileBuffer });

  try {
    const result = await parser.getText();
    const extractedText = result.text.trim();

    if (!extractedText) {
      throw new Error("No readable text found in the PDF.");
    }

    return extractedText;
  } finally {
    await parser.destroy();
  }
};
