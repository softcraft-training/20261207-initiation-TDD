import { TennisGame } from "../src/tennisGame";

describe("TennisGame", () => {
  test("score is 0 - 0 at the start of the game", () => {
    // Arrange
    const game = new TennisGame();

    // Act
    const result = game.score(0);

    // Assert
    expect(result).toBe("0 - 0");
  });
  test("le serveur marque 1 point → \"15 - 0\"", () => {
    // Arrange
    const game = new TennisGame();

    // Act
    const result = game.score(1);

    // Assert
    expect(result).toBe("15 - 0");
  });
  test("le serveur marque 2 points → \"30 - 0\"", () => {
    // Arrange
    const game = new TennisGame();

    // Act
    const result = game.score(2);

    // Assert
    expect(result).toBe("30 - 0");
  });
  test("le serveur marque 3 points → \"40 - 0\"", () => {
    // Arrange
    const game = new TennisGame();

    // Act
    const result = game.score(3);

    // Assert
    expect(result).toBe("40 - 0");
  });
  test("le receveur marque 1 point → \"0 - 15\"", () => {
    // Arrange
    const game = new TennisGame();

    // Act
    const result = game.score(0);

    // Assert
    expect(result).toBe("0 - 15");
  });
});
