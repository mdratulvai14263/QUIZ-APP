const mybtn = document.querySelector(".btn button");
const rulesBox = document.querySelector(".rulesbox");
const questionBox = document.querySelector(".questionbox");
const closeBtn = document.querySelector(".butons .btn1");
const contenuBtn = document.querySelector(".butons .btn2");
 const option_list = document.querySelector(".myoption");
const timeCount = document.querySelector(".timecount .secand");

const timeLine = document.querySelector(".Hedar .timeline"); 



mybtn.onclick = () => {
        rulesBox.classList.add("activeinfo");
    }

closeBtn.onclick = () => {
        rulesBox.classList.remove("activeinfo");
    }

contenuBtn.onclick = () => {
        rulesBox.classList.remove("activeinfo");
        questionBox.classList.add("activequiz"); 
        showQuestion(0) 
        startTimer(15); 
        startTimerLine(0);
    }

const nextQuiz = document.querySelector(".nextquiz");
const resultBox = document.querySelector(".result_box");
const restartQuiz = document.querySelector(".butons2 .replay");
const quitQuiz = document.querySelector(".butons2 .quit");


restartQuiz.onclick = () => {
     // সবকিছু reset করো
    que_count = 0;
    timeValue = 15;
    timeLineWidth = 0;
    userScore = 0;

    // আবার quiz শুরু করো
    questionBox.classList.add("activequiz"); 
    resultBox.classList.remove("activeresult");

    showQuestion(que_count); 
    clearInterval(Counter);
    startTimer(timeValue); 
    clearInterval(counterline);
    startTimerLine(timeLineWidth); 

    nextQuiz.style.display = "none"; 
}



quitQuiz.onclick = () => {
    window.location.reload();
}


let que_count = 0;
let Counter;
let timeValue = 15;
let counterline;
let timeLineWidth = 0;
let userScore = 0;


nextQuiz.onclick = () => {
    if( que_count < question.length - 1){
        que_count++
        showQuestion(que_count);
        clearInterval(Counter);
        startTimer(timeValue);
        clearInterval(counterline);
        startTimerLine(timeLineWidth);
        nextQuiz.style.display = "none";

    }
    else{
        console.log("Good Questions Completed 🥰");
        showResultBox(); 
    }
}


function showQuestion(index) {
 const que_taxt = document.querySelector(".taxt1");

 let options_tag = '<div class="option">' +question[index].options[0] + '</div>'
    + '<div class="option">' + question[index].options[1] + '</div>'
    + '<div class="option">' + question[index].options[2] + '</div>'
    + '<div class="option">' + question[index].options[3] + '</div>';

    
 let que_tag = '<span>'+ question[index].numb+ '.'+ question[index].question+'</span>'
    que_taxt.innerHTML = que_tag;
    option_list.innerHTML = options_tag;

    const totalQus = document.querySelector(".totalqus");
    let totalQusTag = '<p>' +question[index].numb + '  of 5'+ '</p>';
    totalQus.innerHTML = totalQusTag;



const option = option_list.querySelectorAll(".option");
for (let i = 0; i < option.length; i++) {
    option[i].setAttribute("onclick", "optionSelected(this)");
}

}


let tickIcon = '<div class="tick icon"><i class="fas fa-check"></i></div>';
let crossIcon = '<div class="cross icon"><i class="fas fa-times"></i></div>';

function optionSelected(answer) {
    clearInterval(Counter);
    clearInterval(counterline);
    let userAns = answer.textContent;
    let correctAns = question[que_count].answer;
    let allOptions = option_list.children.length;
    
    if (userAns === correctAns) {
        userScore += 1;
        answer.classList.add("correct");
        console.log("Correct Answer");
        answer.insertAdjacentHTML("beforeend", tickIcon);
    }
    else {
        answer.classList.add("wrong");
        console.log("Wrong Answer");
        answer.insertAdjacentHTML("beforeend", crossIcon);

for (let i = 0; i < allOptions; i++) {
    if(option_list.children[i].textContent == correctAns) {
        option_list.children[i].setAttribute("class", "option correct");
        option_list.children[i].insertAdjacentHTML("beforeend", tickIcon);

    }
}
    
}

for(let i = 0; i < allOptions; i++) {
        option_list.children[i].classList.add("disabled");
        
    }


    nextQuiz.style.display = "block";

}


function showResultBox() {
    rulesBox.classList.remove("activeinfo");
    questionBox.classList.remove("activequiz");
    resultBox.classList.add("activeresult");

    const scoreText = resultBox.querySelector(".score_text");
    if (userScore > 3) {
        let scoreTag = '<span>congrats! 👍, You Got <p>' + userScore + '</p> Out Of <p>' + question.length + '</p></span>';
        scoreText.innerHTML = scoreTag;
    }

    else if (userScore > 1) {
        let scoreTag = '<span>Carry On 👌, You Got <p>' + userScore + '</p> Out Of <p>' + question.length + '</p></span>';
        scoreText.innerHTML = scoreTag;
    }
    else {
        let scoreTag = '<span> Sorry 👎, You Got Only <p>' + userScore + '</p> Out Of <p>' + question.length + '</p></span>';
        scoreText.innerHTML = scoreTag;
    }


}





function startTimer(time) {
    Counter = setInterval(timer, 1000);
    function timer(){
        timeCount.textContent = time;
        time--;

        if(time < 9){
            let addZero = timeCount.textContent;
            timeCount.textContent = "0" + addZero;
        }

        if(time < 0){
            clearInterval(Counter);
            timeCount.textContent = "00";
        }
    }
}



function startTimerLine(time){
    counterline = setInterval(timer,50);
    function timer(){
        time += 1;
       timeLine.style.width = time + "px";
        if(time > 319){
            clearInterval(counterline);
        }
    }
}












