export async function extractTextFromFile(buffer, fileName) {
  if (fileName.endsWith('.pdf')) {
    // import from lib path to avoid pdf-parse test file side effect
    const { default: pdfParse } = await import('pdf-parse/lib/pdf-parse.js');
    const data = await pdfParse(buffer);
    return data.text.trim();
  }
  if (fileName.endsWith('.docx') || fileName.endsWith('.doc')) {
    const mammoth = await import('mammoth');
    const { value } = await mammoth.extractRawText({ buffer });
    return value.trim();
  }
  return buffer.toString('utf-8').trim();
}
