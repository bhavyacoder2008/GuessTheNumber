let inp = document.querySelector('#guessednum')
let tries = 10; 
let hint = document.querySelector('.hint')
let rn = Math.floor(Math.random()*100 + 1)
console.log(rn);

document.querySelector('form').addEventListener('submit',function(e){
    e.preventDefault()

    let guess = inp.value;
    let res = document.querySelector('.result')
    if(tries>0){
        if(guess>=0 && guess<=100){
            if(guess == rn){
                res.textContent = "correct";
                document.querySelector('span').textContent = tries
                res.textContent = "Congrats 🎉🎉 You Won !!"
                
            }
            else if (guess!=rn){
                if (guess<rn) {
                    hint.textContent = "Low!! (Try higher)"
                }
                else if(guess>rn){
                    hint.textContent = "High!! (Try Lower)"
                }
                res.textContent = "Incorrect❌❌ Try Again.";
                tries -=1
                document.querySelector('span').textContent = tries
                inp.value = ""
            }

        }
        else{
            alert("Pls enter a number between 0 and 100")
            tries-=2
            document.querySelector('span').textContent = tries
            inp.value = ""
        }       
    }
    else{
        document.querySelector('form').innerHTML = "<h1>You lost</h1></br> Try Again ??<br><input type='button' value='Retry' onclick='function(e){}'>"
    }
    

    
})