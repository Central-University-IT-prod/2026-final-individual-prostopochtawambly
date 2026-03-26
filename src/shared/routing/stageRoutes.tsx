import type { GameState } from "../../entities/game";
export function pathForStage(stage: GameState['stage']): string {
    switch (stage) {
        case "begins":
            return "/"
        case "start_names":
            return "/start"
        case "start_keys":
            return "/start"
        case 'dataset_select':
            return '/select-dataset'
        case 'round_intro':
        case 'round_is':
        case 'question':
        case 'cat':
        case 'auction':
        case 'round_end':
            return '/game'
        case 'round_final':
            return '/final'
        case 'results':
            return '/results'
        default:
            return '/'
    }
}