let playerbox = document.getElementById("playerbox");

playerbox.innerText ="Player : "+localStorage.getItem("naam");

let questionbox = document.getElementById("question");
let optionbox = document.getElementById("options");
let nxtbtn = document.getElementById("next-btn");
let scoretag = document.getElementById("score");

let questionbank;
let index = 0;
let current;

async function loadQuestion() 
{
    questionbank = await fetch("./quiz.json");
    questionbank = await questionbank.json();
    console.log(questionbank)

    showQuestion();
}
function showQuestion()
{
    current = questionbank[index];
    console.log(current);
    questionbox.innerText = current.question ;

    current.options.forEach(
        (str,i)=>
        {
            let btn = document.createElement("button");
            btn.innerText = str;
            btn.classList.add("option-btn")
            btn.addEventListener("click",()=>{
                selectanswer(i)
            })
            optionbox.appendChild(btn);
        }
        
    );
}
let score=0;
function selectanswer(i)
{
    if(i === current.correct)
    {
        score++;
        scoretag.innerText = "Score "+score;
    }
    let btnArray = document.querySelectorAll(".option-btn");
    console.log(btnArray)
    btnArray.forEach(
        (btn,i)=>{
            btn.disabled = true;
            if(i === current.correct)
            {
                btn.style.backgroundColor = "green";
            }
            else
            {
                btn.style.backgroundColor = "red";
            }
        }
    );
}
loadQuestion()

function nextQuestion()
{

    index++;
    optionbox.innerHTML = "";
    if(index < questionbank.length)
    {
        console.log(index)
        showQuestion();
    }
    else
    {
        questionbank.innerText = "Quiz Com[pleted"
        nxtbtn.style.display = "None";
    }
}

