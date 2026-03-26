export type QuestionType = {
    id: string;
    price: number;
    text: string;
    answer: string;
}
export type ThemeType = {
    id: string;
    title: string;
    questions: QuestionType[];
}
export type RoundType = {
    id: string;
    title: string;
    themes: ThemeType[];
}
export type CatQuestionType = {
    id: string;
    text: string;
    answer: string;
}
export type SpecialsType = {
    cats: CatQuestionType[];
}
export type FinalType = {
    id: string;
    theme: string;
    text: string;
    answer: string;
}
export type DatasetType = {
  id: string;
  title: string;
  rounds: {
    round1: RoundType;
    round2: RoundType
  };
  specials?: SpecialsType
  final: FinalType
};
