import { Language } from './types';

export const CATEGORIES = [
    "Connectivity (Wi-Fi)",
    "Hardware (Laptops, POS)",
    "Digital Marketing",
    "Finance & Admin Tools",
    "Cybersecurity Basics",
];

export const WELCOME_MESSAGES: Record<Language, string> = {
    [Language.English]: "Hello! I am DiGiKaSi, your AI advisor. How can I help your business with IT today? You can ask me a question or select a category below.",
    [Language.isiZulu]: "Sawubona! NginguDiGiKaSi, umeluleki wakho we-AI. Ngingalusiza kanjani ibhizinisi lakho nge-IT namuhla? Ungabuza umbuzo noma ukhethe isigaba ngezansi.",
    [Language.Sesotho]: "Dumela! Ke nna DiGiKaSi, moeletsi wa hao wa AI. Nka thusa kgwebo ya hao ka IT jwang kajeno? O ka botsa potso kapa wa kgetha sehlopha ka tlase.",
    [Language.Sepedi]: "Thobela! Nna ke DiGiKaSi, moeletši wa gago wa AI. Nka thuša kgwebo ya gago ka IT bjang lehono? O ka botsa potšišo goba wa kgetha sehlopha ka tlase.",
    [Language.Afrikaans]: "Hallo! Ek is DiGiKaSi, jou KI-adviseur. Hoe kan ek jou besigheid vandag met IT help? Jy kan 'n vraag vra of 'n kategorie hieronder kies.",
};

// Map to BCP 47 language codes for Web Speech API
export const LANGUAGE_CODE_MAP: Record<Language, string> = {
    [Language.English]: 'en-ZA',
    [Language.isiZulu]: 'zu-ZA',
    [Language.Sesotho]: 'st-ZA',
    [Language.Sepedi]: 'nso-ZA',
    [Language.Afrikaans]: 'af-ZA',
};