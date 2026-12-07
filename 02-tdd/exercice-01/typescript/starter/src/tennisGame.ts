const points = [0, 15, 30, 40];

export class TennisGame {
  serverPoint: number = 0;
  receiverPoint: number = 0;
  serverScores(): void {
    this.serverPoint++;
  }

  receiverScores(): void {
    this.receiverPoint++;
  }

  score(): string {
    if(this.serverPoint >= 4) {
      return 'Jeu serveur';
    }
    if(this.receiverPoint >= 4) {
      return 'Jeu receveur';
    }

    return `${points[this.serverPoint]} - ${points[this.receiverPoint]}`;
  }
}
