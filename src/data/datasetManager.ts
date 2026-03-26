import history from "./dataset-history.json"
import programming from "./dataset-programming.json"

export const datasetsList = [history, programming]

export const datasetsById: Record<string, typeof history | typeof programming> = Object.fromEntries(
    datasetsList.map((elem) => [elem.id, elem])
)