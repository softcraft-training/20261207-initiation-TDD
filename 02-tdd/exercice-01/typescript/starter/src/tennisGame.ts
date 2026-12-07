let serverPoints = 0;
export class TennisGame {

  serverScores(): void {
    serverPoints = 15;
  }

  receiverScores(): void {
    throw new Error("À implémenter");
  }

  score(): string {
    this.serverScores();
    return `${serverPoints} - 0`;
  }
}
