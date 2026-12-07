import {TennisGame} from "../src/tennisGame";


class TennisGameBuilder
{
    private points: string[] = [];

    public serverScores(numberOfPoints: number): TennisGameBuilder {
        for(let i = 0; i < numberOfPoints; i++) {
            this.points.push("server");
        }
        return this;
    }

    public receiverScores(numberOfPoints: number): TennisGameBuilder {
        for(let i = 0; i < numberOfPoints; i++) {
            this.points.push("receiver");
        }
        return this;
    }

    public build(): TennisGame {
        const tennisGame = new TennisGame();
        this.points.forEach(point => {
            if (point === "server") { tennisGame.serverScores(); } else { tennisGame.receiverScores(); }
        });
        return tennisGame;
    }
}
describe("TennisGame", () => {
    test("score is 0 - 0 at the start of the game", () => {
        // Arrange
        const game = new TennisGame();

        // Act
        const result = game.score();

        // Assert
        expect(result).toBe("0 - 0");
    });

    test("le serveur marque 1 point → \"15 - 0\"", () => {
        // Arrange
        const game = new TennisGame();
        game.serverScores();
        // Act
        const result = game.score();

        // Assert
        expect(result).toBe("15 - 0");
    });

    test("le serveur marque 2 points → \"30 - 0\"", () => {
        // Arrange
        const game = new TennisGame();
        game.serverScores();
        game.serverScores();

        // Act
        const result = game.score();

        // Assert
        expect(result).toBe("30 - 0");
    });

    test("le serveur marque 3 points → \"40 - 0\"", () => {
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
    test("le receveur marque 1 point → \"0 - 15\"", () => {
        // Arrange
        const game = new TennisGame();
        game.receiverScores();

        // Act
        const result = game.score();

        // Assert
        expect(result).toBe("0 - 15");
    });
    test("le serveur marque 1 point et le receveur 2 points → \"15 - 30\"", () => {
        // Arrange
        const game = new TennisGame();
        game.serverScores();
        game.receiverScores();
        game.receiverScores();

        // Act
        const result = game.score();

        // Assert
        expect(result).toBe("15 - 30");
    });

    test("le serveur marque 4 points -> \"Jeu serveur\"", () => {
        // Arrange
        const game = new TennisGame();
        game.serverScores();
        game.serverScores();
        game.serverScores();
        game.serverScores();

        // Act
        const result = game.score();

        // Assert
        expect(result).toBe("Jeu serveur");
    });

    test("le receveur marque 4 points -> \"Jeu receveur\"", () => {
        // Arrange
        const game = new TennisGame();
        game.receiverScores();
        game.receiverScores();
        game.receiverScores();
        game.receiverScores();

        // Act
        const result = game.score();

        // Assert
        expect(result).toBe("Jeu receveur");
    });

    test("les deux joueurs marquent 3 points → \"Égalité\"", () => {
        // Arrange
        const game = new TennisGame();
        game.serverScores();
        game.serverScores();
        game.serverScores();
        game.receiverScores();
        game.receiverScores();
        game.receiverScores();

        // Act
        const result = game.score();

        // Assert
        expect(result).toBe("Égalité");
    });

    test("40 - 40, puis le serveur marque → \"Avantage serveur\"", () => {
        // Arrange
        // const game = new TennisGame();
        // game.serverScores();
        // game.serverScores();
        // game.serverScores();
        // game.receiverScores();
        // game.receiverScores();
        // game.receiverScores();
        // game.serverScores();
        //
        const game = new TennisGameBuilder()
            .serverScores(3)
            .receiverScores(3)
            .serverScores(1).build();

        // Act
        const result = game.score();

        // Assert
        expect(result).toBe("Avantage serveur");
    });

    test("40 - 40, puis le receveur marque → \"Avantage receveur\"", () => {
        // Arrange
        const game = new TennisGame();
        game.serverScores();
        game.serverScores();
        game.serverScores();
        game.receiverScores();
        game.receiverScores();
        game.receiverScores();
        game.receiverScores();

        // Act
        const result = game.score();

        // Assert
        expect(result).toBe("Avantage receveur");
    });

    test("avantage serveur, puis le receveur marque → \"Égalité\"", () => {
        // Arrange
        const game = new TennisGame();
        game.serverScores();
        game.serverScores();
        game.serverScores();
        game.receiverScores();
        game.receiverScores();
        game.receiverScores();
        game.serverScores();

        game.receiverScores()

        // Act
        const result = game.score();

        // Assert
        expect(result).toBe("Égalité");
    })

    test("avantage serveur, puis le serveur marque → \"Jeu serveur\"", () => {
        // Arrange
        const game = new TennisGame();
        game.serverScores();
        game.serverScores();
        game.serverScores();
        game.receiverScores();
        game.receiverScores();
        game.receiverScores();
        game.serverScores();

        game.serverScores()

        // Act
        const result = game.score();

        // Assert
        expect(result).toBe("Jeu serveur");
    });

    test("avantage receveur, puis le receveur marque → \"Jeu receveur\"", () => {
        // Arrange
        const game = new TennisGame();
        game.serverScores();
        game.serverScores();
        game.serverScores();
        game.receiverScores();
        game.receiverScores();
        game.receiverScores();
        game.receiverScores();

        game.receiverScores();

        // Act
        const result = game.score();

        // Assert
        expect(result).toBe("Jeu receveur");
    });
});

