import mammoth from 'mammoth';

export class DOCXParser {
  static async extractText(file) {
    const arrayBuffer = await file.arrayBuffer();
    const result = await mammoth.extractRawText({ arrayBuffer });
    return result.value;
  }
}
