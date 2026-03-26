export type Cell = {
    id: string;
    price: number;
    status: "available" | "used";
    type: "def" | "cat" | "auction";
    questionId: string;
}
export type Theme = {
    id: string;
    title: string;
    cells: Cell[];
}
export type Board = {
    themes: Theme[];
    round: 1 | 2;
}