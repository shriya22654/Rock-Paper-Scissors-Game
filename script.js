let userscore=0;
let compscore=0;
const options=document.querySelectorAll(".option");
const msg=document.querySelector("#msg");
const userScore=document.querySelector("#user-score")
const compScore=document.querySelector("#comp-score")
const genCompchoice=()=>{
    const options =["rock","paper","scissors"];
    const randidx=Math.floor(Math.random()*3)
    return options[randidx];
}

const drawgame=()=>{
    console.log("Draw game");
    msg.innerText="Game was Draw. Play Again!"
    msg.style.backgroundColor="#081b31";
}

const showwinner=(userwin,userchoice,compchoice)=>{
    if(userwin){
        userscore++;
        userScore.innerText=userscore;
        console.log(`You win! Your${userchoice} beates ${compchoice}`)
        msg.innerText="Yow win!"
        msg.style.backgroundColor="green";
    }
    else{
        compscore++;
        compScore.innerText=compscore;
        console.log(`You lose! ${compchoice} beates your ${userchoice}`)
        msg.innerText="You lose"
        msg.style.backgroundColor="red";
    }
}

const playGame=(userchoice)=>{
    console.log("user choice = ",userchoice);
    //generate comp choice
    const compchoice=genCompchoice();
    console.log("Comp choice = ",compchoice);

    if(userchoice===compchoice){
        drawgame();
    }else{
        let userwin=true
        if(userchoice==='rock'){
            userwin=compchoice==='paper'?false:true;
        }else if(userwin==='paper'){
            userwin=compchoice==='scissors'?false:true;
        }else{
            userwin=compchoice==='rock'?false:true;
        }
        showwinner(userwin,userchoice,compchoice);
    }
}

options.forEach((option) =>{
    option.addEventListener("click",() =>{
        const userchoice=option.getAttribute("id");
        console.log("choice was clicked",userchoice);
        playGame(userchoice);
    })
})