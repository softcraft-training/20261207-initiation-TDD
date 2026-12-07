let serverPoints = 0;
export class TennisGame {

  serverScores(points: number): void {
    if(points === 1){
      serverPoints = 15;
    } else if(points === 2){
      serverPoints = 30;
    } else if(points === 3){
      serverPoints = 40;
    }
  }

  receiverScores(): void {
    throw new Error("À implémenter");
  }

  score(sPoints: number): string {
    this.serverScores(sPoints);
    return `${serverPoints} - 0`;
  }
}
