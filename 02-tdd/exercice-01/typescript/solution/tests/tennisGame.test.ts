import {TennisGame} from "../src/tennisGame";

describe("TennisGame", () => {
    test("score is 0 - 0 at the start of the game", () => {
        // Arrange
        const game = new TennisGame();

        // Act
        const result = game.score();

        // Assert
        expect(result).toBe("0 - 0");
    });

    test("Servers scores -> 15 - 0", () => {
        // Arrange
        const game = new TennisGame();
        game.serverScores();

        // Act
        const result = game.score();

        // Assert
        expect(result).toBe("15 - 0");
    });

    test("Servers scores two time in a row -> 30 - 0", () => {
        // Arrange
        const game = new TennisGame();
        game.serverScores();
        game.serverScores();

        // Act
        const result = game.score();

        // Assert
        expect(result).toBe("30 - 0");
    });

    test("Servers scores two time in a row -> 40 - 0", () => {
        // Arrange
        const game = new TennisGame();
        game.serverScores();
        game.serverScores();
        game.serverScores();

        // Act
        const result = game.score();

        // Assert
        expect(result).toBe("40 - 0");
    });
});
