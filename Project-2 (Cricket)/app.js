function ChoiceGenerator() {
    let randomNumber = Math.random() * 3;
    if (randomNumber > 0 && randomNumber <= 1) {
        return 'Bat';
    }
    else if (randomNumber > 1 && randomNumber <= 2) {
        return 'Ball';
    }
    else {
        return 'Stump';
    }
}


/******Store Score*** */
let score = {
    win: 0,
    lost: 0,
    tie: 0
}

function showGameResult(choiceOfUser) {
    let choiceOfComputer = ChoiceGenerator();
    let final_message;

    if (choiceOfUser === 'Bat') {
        if (choiceOfComputer === 'Bat') {
            final_message = 'Tie up';
            score.tie++;
        }
        else if (choiceOfComputer === 'Ball') {
            final_message = 'User Won';
            score.win++;
        }
        else {
            final_message = 'Computer Won';
            score.lost++;
        }
    }

    else if (choiceOfUser === 'Ball') {
        if (choiceOfComputer === 'Ball') {
            final_message = 'Tie up';
            score.tie++;
        }
        else if (choiceOfComputer === 'Bat') {
            final_message = 'Computer Won';
            score.lost++;
        }
        else {
            final_message = 'User Won';
            score.win++;
        }
    }

    else {
        if (choiceOfComputer === 'Stump') {
            final_message = 'Tie up';
            score.tie++;
        }
        else if (choiceOfComputer === 'Ball') {
            final_message = 'Computer Won';
            score.lost++;
        }
        else {
            final_message = 'User Won';
            score.win++;
        }
    }
    return final_message;

}

function showScore(choiceOfUser, choiceOfComputer, final_message) {
    // localStorage.setItem("score",JSON.stringify(score))

    let showResult = document.querySelector('#showResult');
    Object.assign(showResult.style, {
        backgroundColor: 'rgba(17, 88, 88, 1)',
        borderRadius: '10px',
        padding:'5px',
        border:'7px dotted black',
        marginTop:'50px',
        marginLeft:'15px'
    });

    let text = document.querySelector('#text')
    text.innerHTML = "Every Movement of User & Computer"

    let resetBTN=document.querySelector('#reset');
    resetBTN.innerHTML="Reset"
    Object.assign(resetBTN.style, {
        backgroundColor: 'rgba(4, 54, 19, 1)',
        borderRadius: '2px',
        padding:'5px 15px',
        marginTop:'10px',
        marginLeft:'15px',
        cursor:'pointer'
    });

   


    let showMove = document.querySelector('#user_Comp_Move')
    showMove.innerHTML = `User has chosen : ${choiceOfUser}<br>Computer has chosen : ${choiceOfComputer}<br>Result of Game : ${final_message} 🎉🥳<br><br>
    Score:  Win=${score.win}   Lost=${score.lost}    Tie=${score.tie}
    `

    // alert
    //     (`User has chosen : ${choiceOfUser} \nComputer has chosen : ${choiceOfComputer} \nResult of Game : ${final_message} 🎉🥳\n\n
    // Score:  Win=${score.win}   Lost=${score.lost}    Tie=${score.tie}
    // `
    // )


}

