const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("result");

// أسئلة
const questions = {
    easy: [
        {q:"كم عدد اللاعبين في فريق كرة القدم؟",options:["9","10","11","12"],answer:"11"},
        {q:"أين أقيمت كأس العالم 2018؟",options:["روسيا","البرازيل","فرنسا","ألمانيا"],answer:"روسيا"},
        {q:"ما هو لون بطاقة الطرد؟",options:["أصفر","أحمر","أزرق","أخضر"],answer:"أحمر"},
        {q:"كم عدد الأهداف في كرة القدم العادية؟",options:["1","2","3","غير محدد"],answer:"غير محدد"},
        {q:"ما اسم الكرة الذهبية؟",options:["Ballon d'Or","Golden Boot","FIFA Best","Champion's Trophy"],answer:"Ballon d'Or"}
    ],
    medium: [
        {q:"من هو هداف كأس العالم 2014؟",options:["ميسي","كريستيانو","جيمس رودريغيز","نيمار"],answer:"جيمس رودريغيز"},
        {q:"كم عدد لاعبي برشلونة في تشكيلة الأساسية؟",options:["10","11","12","13"],answer:"11"},
        {q:"أي منتخب يعرف بـالأسود الثلاثة؟",options:["إيطاليا","إنجلترا","فرنسا","إسبانيا"],answer:"إنجلترا"},
        {q:"في أي سنة تأسس نادي ريال مدريد؟",options:["1902","1910","1920","1899"],answer:"1902"},
        {q:"أيهما يلعب في مركز حراسة المرمى؟",options:["مدافع","هجوم","حارس","وسط"],answer:"حارس"}
    ],
    hard: [
        {q:"كم عدد بطولات دوري أبطال أوروبا التي فاز بها ريال مدريد؟",options:["11","12","13","14"],answer:"14"},
        {q:"من هو أكثر لاعب مشاركة في كأس العالم؟",options:["ميسي","كافو","ماركا","فيسينتي دل بوسكي"],answer:"كافو"},
        {q:"أين أقيمت أول بطولة كأس عالم؟",options:["الأرجنتين","البرازيل","أوروجواي","إيطاليا"],answer:"أوروجواي"},
        {q:"من سجل أسرع هدف في تاريخ كأس العالم؟",options:["هاري كين","هاينز فيس","ميروسلاف كلوزه","بابتيستا"],answer:"هاينز فيس"},
        {q:"أي منتخب فاز بكأس أمم إفريقيا 2019؟",options:["مصر","الجزائر","المغرب","نيجيريا"],answer:"الجزائر"}
    ]
};

// وظائف مساعدة
function shuffle(array){
    for(let i=array.length-1;i>0;i--){
        const j=Math.floor(Math.random()*(i+1));
        [array[i],array[j]]=[array[j],array[i]];
    }
    return array;
}

// المتغيرات
let currentLevel = "easy";
let score = 0;
let qIndex = 0;
let currentQuestions = shuffle([...questions[currentLevel]]);

function loadQuestion(){
    const q = currentQuestions[qIndex];
    questionEl.innerText = q.q;
    optionsEl.innerHTML = "";
    shuffle(q.options).forEach(opt=>{
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.innerText = opt;
        btn.onclick = ()=>selectAnswer(btn,opt);
        optionsEl.appendChild(btn);
    });
}

function selectAnswer(button, selected){
    const correct = currentQuestions[qIndex].answer;
    if(selected === correct){
        button.classList.add("correct");
        score++;
    } else {
        button.classList.add("wrong");
        // اظهار الاجابة الصحيحة
        Array.from(optionsEl.children).forEach(b=>{
            if(b.innerText===correct) b.classList.add("show-correct");
        });
    }
    // منع الضغط على باقي الاختيارات بعد الإجابة
    Array.from(optionsEl.children).forEach(b=>b.disabled=true);
    setTimeout(()=>{
        qIndex++;
        if(qIndex>=currentQuestions.length){
            showResult();
        }else{
            loadQuestion();
        }
    },1000);
}

function showResult(){
    const percent = Math.round((score/currentQuestions.length)*100);
    resultEl.style.display="block";
    resultEl.innerHTML=`انتهى المستوى ${currentLevel} <br> نتيجتك: ${percent}%`;
    nextBtn.innerText="التالي المستوى";
}

nextBtn.onclick = ()=>{
    resultEl.style.display="none";
    if(currentLevel==="easy") currentLevel="medium";
    else if(currentLevel==="medium") currentLevel="hard";
    else{
        alert("🎉 انتهت المسابقة!");
        location.reload();
        return;
    }
    score=0;
    qIndex=0;
    currentQuestions=shuffle([...questions[currentLevel]]);
    loadQuestion();
}

loadQuestion();