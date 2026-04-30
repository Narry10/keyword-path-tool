import { franc } from 'franc-min';
import { UNKNOWN_LANGUAGE_CODE, UNKNOWN_LANGUAGE_NAME } from '../../../constants/keyword';

const languageNames = new Intl.DisplayNames(['en'], { type: 'language' });

export function detectKeywordLanguage(keyword: string) {
  const languageCode = franc(keyword, { minLength: 3 });

  if (languageCode === UNKNOWN_LANGUAGE_CODE) {
    return {
      languageCode: UNKNOWN_LANGUAGE_CODE,
      languageName: UNKNOWN_LANGUAGE_NAME,
    };
  }

  return {
    languageCode,
    languageName: languageNames.of(languageCode) ?? languageCode.toUpperCase(),
  };
}

export function getLanguageLabel(languageCode: string, languageName: string) {
  return languageCode === UNKNOWN_LANGUAGE_CODE
    ? UNKNOWN_LANGUAGE_NAME
    : `${languageName} (${languageCode})`;
}
