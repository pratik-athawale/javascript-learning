function game () {

    let score = 0;

    function incrementScore() {
        score++;
    }

    function decrementScore() {
        score--;
    }

    function getScore() {
        return score;
    }

    return {
        incrementScore,
        decrementScore,
        getScore
    }
}

const gameObj = game();
console.log(gameObj.getScore());
gameObj.incrementScore();
console.log(gameObj.getScore());
