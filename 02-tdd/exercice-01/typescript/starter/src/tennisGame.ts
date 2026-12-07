
export class TennisGame {

  calculateScore(points: number): number {
    if(points === 1){
      return 15;
    } else if(points === 2){
      return 30;
    } else if(points === 3){
      return 40;
    } else {
      return 0;
    }
  }

  serverScores(points: number): number {
    return this.calculateScore(points);
  }

  receiverScores(points: number): number {
    return this.calculateScore(points);
  }

  score(sPoints: number, rPoints: number): string {
    const serverPoints = this.serverScores(sPoints);
    const receiverPoints = this.receiverScores(rPoints);
    if(sPoints === 4 && rPoints <= 2 ){
      return 'Jeu serveur';
    }
    return `${serverPoints} - ${receiverPoints}`;
  }
}
