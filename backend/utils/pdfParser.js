import pdfParse from "pdf-parse/lib/pdf-parse.js";

/**
 * Extracts plain text from a PDF file buffer.
 * @param {Buffer} fileBuffer - raw bytes of the uploaded PDF
 * @returns {Promise<string>} extracted text content
 */
export async function extractTextFromPDF(fileBuffer) {
  try {
    const data = await pdfParse(fileBuffer);
    const text = data.text?.trim();

    if (!text) {
      throw new Error(
        "No readable text found in this PDF. Try a different file.",
      );
    }

    return text;
  } catch (err) {
    throw new Error(`Failed to read PDF: ${err.message}`);
  }
}
