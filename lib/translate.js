import * as deepl from 'deepl-node';

const translator = new deepl.Translator(process.env.DEEPL_API_KEY);

export async function translateFrenchToKorean(frenchText) {
  // Step 1: FR → EN
  const enResult = await translator.translateText(frenchText, 'fr', 'en-US');
  const englishText = enResult.text;

  // Step 2: EN → KO
  const koResult = await translator.translateText(englishText, 'en', 'ko');
  const koreanText = koResult.text;

  return {
    original_fr: frenchText,
    translated_en: englishText,
    translated_ko: koreanText,
  };
}

export async function performOCR(imageBuffer) {
  const { default: Tesseract } = await import('tesseract.js');
  const { data: { text } } = await Tesseract.recognize(imageBuffer, 'fra+eng');
  return text.trim();
}
