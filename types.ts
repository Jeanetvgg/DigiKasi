
export enum Language {
    English = 'English',
    isiZulu = 'isiZulu',
    Sesotho = 'Sesotho',
    Sepedi = 'Sepedi',
    Afrikaans = 'Afrikaans'
}

export interface Message {
    id: string;
    text: string;
    sender: 'user' | 'ai';
}
