
  const question=document.querySelector('.question');
  const choices=document.querySelector('.choice');
  const start=document.querySelector('.start');

  const collection=[
    {question:'What is the capital of France?',
      choice:["Paris", "London", "Rome", "Berlin"],
      correct:'Paris'
    },
    {question:'Which planet is known as the Red Planet?',
      choice:["Earth", "Mars", "Jupiter", "Venus"],
      correct:'Mars'
    },
    {question:'Which language runs in a web browser?',
      choice:["Java", "C", "Python", "JavaScript"],
      correct:'JavaScript'
    },
    {question:'What does CSS stand for?',
      choice:["Creative Style Sheets", "Colorful Style Sheets", "Cascading Style Sheets", "None"],
      correct:'Cascading Style Sheets'
    }
  ];

  start.addEventListener('click',()=>{
    const random=Math.floor(Math.random()*collection.length);
    const randomQuestion=collection[random];
    question.innerHTML=randomQuestion.question;

    choices.innerHTML=''; 

    randomQuestion.choice.forEach((item)=>{
      const btn=document.createElement('button');
      btn.innerText=item;
      btn.classList.add("choice-btn");
      choices.appendChild(btn);

      btn.addEventListener('click',()=>{
        if(item === randomQuestion.correct){
          btn.style.backgroundColor='green';
        } else {
          btn.style.backgroundColor='red';
        }
      });
    });

    
  });
