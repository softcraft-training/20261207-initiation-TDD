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

    if(this.serverPoint === 3 && this.receiverPoint === 3) {
      return 'Égalité';
    }
    if(this.serverPoint === 4 && this.receiverPoint === 3) {
      return 'Avantage serveur';
    }
    if(this.serverPoint === 3 && this.receiverPoint === 4) {
      return 'Avantage receveur';
    }
    if(this.serverPoint >= 4) {
      return 'Jeu serveur';
    }
    if(this.receiverPoint >= 4) {
      return 'Jeu receveur';
    }
    if(this.serverPoint === 3 && this.receiverPoint === 3) {
      return 'Égalité';
    }

    return `${points[this.serverPoint]} - ${points[this.receiverPoint]}`;
  }
}
