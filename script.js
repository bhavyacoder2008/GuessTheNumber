let inp = document.querySelector('#guessednum')
let tries = 10; 

let rn = Math.floor(Math.random()*100 + 1)
console.log(rn);

document.querySelector('form').addEventListener('submit',function(e){
    e.preventDefault()

    let guess = inp.value;
    let res = document.querySelector('.result')
    if(tries>=0){
        if(guess>=0 && guess<=10){
            if(guess == rn){
                res.textContent = "correct";
                document.querySelector('span').textContent = tries
                res.textContent = "Congrats 🎉🎉 You Won !!"
                
            }
            else if (guess!=rn){
                res.textContent = "Incorrect❌❌ Try Again.";
                tries -=1
                document.querySelector('span').textContent = tries
                inp.value = ""


            }

        }
        else{
            alert("Pls enter a number between 0 and 10")
            tries-=2
            document.querySelector('span').textContent = tries
            inp.value = ""
        }       
    }
    

    
})