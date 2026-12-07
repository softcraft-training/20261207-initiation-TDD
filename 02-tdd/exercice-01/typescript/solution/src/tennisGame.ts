const points = [0, 15, 30, 40];

export class TennisGame {
    serverPoint: number = 0;
    serverScores(): void {
        this.serverPoint++;
    }

    receiverScores(): void {
        throw new Error("À implémenter");
    }

    score(): string {
        return `${points[this.serverPoint]} - 0`;
    }
}
