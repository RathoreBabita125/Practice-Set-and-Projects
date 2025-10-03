randomNumber=Math.random()*3;
                  
    if(randomNumber>0 && randomNumber<=1){
        computerChoice='Bat';
    }
    else if(randomNumber>1 && randomNumber<=2){
        computerChoice='Ball';
    }
    else {
        computerChoice='Stump';
    }




    let final_message;
                    if(choiceOfComputer==='Bat'){
                        final_message='Tie up';         
                    }
                    else if(choiceOfComputer==='Ball'){
                        final_message='User has won this game';         
                    }
                    else{
                        final_message='Computer has won this game';                        
                    }
                    alert(`The User has chosen Bat && Computer has chosen ${choiceOfComputer} and now result of this game ${final_message}`)
