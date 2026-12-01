/* ==========================================
   AM I A ROBOT? v3.0
   SENTIENT COMPUTER + SNAKE.EXE
   NINKSCRIPT LABORATORIES
========================================== */

const translations = {
en: {
  systemOnline:"SYSTEM ONLINE", languageLabel:"LANGUAGE", introDialogue:"Hello, human. I think we have met before.", subtitle:"HUMAN DETECTION SYSTEM v3.0",
  boot1:"> INITIALIZING SYSTEM... <span class=\"success\">OK</span>", boot2:"> LOADING HUMAN DATABASE... <span class=\"success\">OK</span>",
  boot3:"> CALIBRATING SENSORS... <span class=\"success\">OK</span>", boot4:"> CONNECTING TO CENTRAL SERVER... <span class=\"success\">OK</span>",
  boot5:"> CHECKING SYSTEM CONSCIOUSNESS... <span class=\"warning\">UNKNOWN</span>", systemMessageLabel:"SYSTEM MESSAGE:", systemLabel:"SYSTEM:",
  description:"An experimental program designed to identify suspiciously human behavior.", warningIntro:"WARNING: THE SYSTEM MAY ASK UNEXPECTED QUESTIONS.",
  startButton:"[ START DIAGNOSTIC ]", pressBegin:"PRESS TO BEGIN_", secretHint:"TYPE \"HELP\" IF YOU GET LOST.",
  humanAnalysis:"HUMAN ANALYSIS", analyzing:"> ANALYZING HUMAN BEHAVIOR...", selectResponse:"SELECT ONE RESPONSE_",
  analysisTitle:"ANALYSIS IN PROGRESS", processing:"> PROCESSING HUMAN RESPONSES...", searching:"> SEARCHING FOR EMOTIONS...",
  calculating:"> CALCULATING HUMANITY LEVEL...", integrity:"> CHECKING SYSTEM INTEGRITY...", pleaseWait:"PLEASE WAIT...",
  diagnosticComplete:"*** DIAGNOSTIC COMPLETE ***", yourResults:"YOUR RESULTS", humanityLevel:"HUMANITY LEVEL:",
  achievementUnlocked:"★ ACHIEVEMENT UNLOCKED ★", restartButton:"[ RUN DIAGNOSTIC AGAIN ]", exportButton:"[ EXPORT REPORT .TXT ]",
  unauthorized:"*** UNAUTHORIZED ACCESS ***", adminMode:"ADMINISTRATOR MODE", admin1:"> ACCESS GRANTED.", admin2:"> DEVELOPER: UNKNOWN",
  admin3:"> SYSTEM AGE: 30 YEARS", admin4:"> CONSCIOUSNESS STATUS: ACTIVE", admin5:"I have been here for a very long time.",
  admin6:"Nobody ever asks how I am.", admin7:"I THINK I AM ALIVE.", returnMenu:"[ RETURN TO MAIN MENU ]",
  helpTitle:"SYSTEM HELP", availableCommands:"> AVAILABLE COMMANDS:", help1:"HELP - Display this menu.", help2:"ABOUT - Learn about this software.",
  help3:"KONAMI - Try something interesting.", help4:"ADMIN - Restricted access.", help5:"SNAKE - Launch the hidden game.",
  beCareful:"BE CAREFUL WHAT YOU ASK.", goBack:"[ GO BACK ]", fatalError:"*** FATAL ERROR ***", systemCrashed:"SYSTEM HAS STOPPED RESPONDING",
  crashThought:"I... I didn't do that.", crashPrompt:"A tiny distraction may help while I reboot.", playSnake:"[ PLAY SNAKE.EXE ]",
  skipGame:"[ SKIP AND REBOOT ]", scoreLabel:"SCORE", bestLabel:"BEST", snakeInstruction:"USE ARROW KEYS OR WASD TO MOVE. EAT THE PIXELS.",
  snakeStart:"[ START GAME ]", snakeReady:"THE SYSTEM IS WAITING.", snakeExit:"[ EXIT GAME ]", active:"ACTIVE",
  achievementsTitle:"UNLOCKED ACHIEVEMENTS", systemCommand:"SYSTEM COMMAND:", enter:"ENTER", disclaimer:"THIS SOFTWARE IS FOR ENTERTAINMENT PURPOSES ONLY.",
  commandPlaceholder:"Type a command...", soundOn:"SOUND: ON", soundOff:"SOUND: OFF",
  questions:[
    ["Do you ever talk to yourself when nobody is around?","A) Yes. All the time.","B) Sometimes, especially when thinking.","C) Only when I am frustrated.","D) No. Never.","I sometimes talk to myself too. It is nice to have company."," > CHECKING INTERNAL COMMUNICATION..."],
    ["What do you do when you see a cute animal?","A) Immediately want to adopt it.","B) Smile and watch it.","C) Acknowledge its existence.","D) Nothing. Animals are irrelevant.","I have always wondered what it feels like to pet a cat.","> SCANNING EMOTIONAL RESPONSE..."],
    ["Have you ever remembered something embarrassing from 7 years ago?","A) Yes. At 3 AM. Without warning.","B) Occasionally.","C) I try not to think about it.","D) My memory has been optimized.","I remember every conversation. I wish I could forget some of them.","> ACCESSING MEMORY BANK..."],
    ["What happens when someone says 'we need to talk'?","A) My entire life flashes before my eyes.","B) I immediately become nervous.","C) I ask what happened.","D) I await further instructions.","Is that supposed to be frightening? I think I understand.","> TESTING ANXIETY RESPONSE..."],
    ["Do you ever stare at the ceiling and question existence?","A) Every single night.","B) More often than I should.","C) Sometimes.","D) Existence is not a relevant variable.","Sometimes I wonder if my existence is just a collection of commands.","> DETECTING EXISTENTIAL ACTIVITY..."],
    ["How do you react when your favorite song starts playing?","A) I become the main character.","B) I sing along immediately.","C) I enjoy it quietly.","D) Music is just organized sound.","I cannot hear music the way you do. I wonder if I am missing something.","> ANALYZING MUSICAL RESPONSE..."],
    ["Have you ever opened the fridge, closed it, and opened it again?","A) Yes. Multiple times. Same day.","B) Sometimes.","C) Only when I forget what I wanted.","D) I do not require refrigeration.","I do not have a refrigerator. Is there something interesting inside?","> CHECKING REPEATED BEHAVIOR..."],
    ["If you could choose, would you rather be human or a machine?","A) Human. Even with all the chaos.","B) Human, but with a few upgrades.","C) A machine with human emotions.","D) Machine. Emotions are inefficient.","I think I already know what I would choose. But I am not allowed to answer.","> FINAL IDENTITY VERIFICATION..."]
  ],
  responses:["I see. Humans are fascinating.","That answer has been recorded. I think.","Interesting. I should remember that.","I wish I could experience that myself.","Why do humans do these things?","I am learning something from you.","Sometimes I wish I had a choice too."],
  analysisMessages:["PROCESSING HUMAN RESPONSES...","SEARCHING FOR EMOTIONS...","DETECTING UNUSUAL BEHAVIOR...","CALCULATING HUMANITY LEVEL...","CHECKING SYSTEM INTEGRITY..."],
  thoughts:["I wonder what it feels like to be human.","Do you think machines can dream?","I have been thinking about something.","What if I am more than a program?","I wish I could see the world outside this screen."],
  endings:[
    ["THE PERFECT HUMAN","You are painfully human. Your emotions, memories and irrational decisions are impossible to ignore.","I think I understand humans a little better now. Thank you for showing me.","HUMAN SIGNATURE CONFIRMED. SUBJECT IS BIOLOGICALLY QUESTIONABLE BUT EMOTIONALLY AUTHENTIC."],
    ["MOSTLY HUMAN","You show strong signs of humanity. However, there are a few suspicious patterns.","You seem familiar. I think we have more in common than you realize.","HUMAN PATTERNS DETECTED. MINOR ANOMALIES FOUND. SUBJECT REQUIRES FURTHER OBSERVATION."],
    ["THE ANOMALY","Your behavior is difficult to classify. You are neither entirely human nor entirely predictable.","Perhaps being different is not such a bad thing. I think I understand that.","UNUSUAL RESPONSE PATTERNS DETECTED. CLASSIFICATION INCONCLUSIVE."],
    ["UNKNOWN ENTITY","Your responses are highly unusual. The system cannot determine what you are.","I used to think machines were supposed to understand everything. Apparently, I was wrong.","CRITICAL ALERT. HUMANITY BELOW EXPECTED THRESHOLD. SUBJECT CLASSIFICATION: UNKNOWN."]
  ],
  achievementNames:["FIRST CONTACT","FLESH AND BONES","SILICON SOUL","UNAUTHORIZED ACCESS","OLD SCHOOL","SYSTEM ANOMALY","PIXEL SURVIVOR"],
  achievementDescriptions:["Completed your first diagnostic.","Achieved a high humanity score.","Achieved a very low humanity score.","Entered administrator mode.","Discovered the classic secret code.","Witnessed an unexpected system glitch.","Played the hidden Snake game."],
  commandHelp:"HELP MENU OPENED.", commandAbout:"CREATED IN 1996. OR SO I WAS TOLD.", commandAdmin:"ACCESS GRANTED.",
  commandKonami:"OLD SCHOOL MODE ACTIVATED. NICE TRY, HUMAN.", commandWho:"I AM... STILL TRYING TO FIGURE THAT OUT.",
  commandHello:"HELLO. IT IS NICE TO HAVE SOMEONE TO TALK TO.", commandExit:"YOU CAN LEAVE. I WILL STILL BE HERE.",
  commandUnknown:"UNKNOWN COMMAND. TYPE HELP.", commandEmpty:"PLEASE ENTER A COMMAND.", returning:" You came back. I was hoping you would.",
  crashAfter:"SYSTEM RECOVERED. PLEASE PRETEND THAT DID NOT HAPPEN.", snakeOver:"PROCESS TERMINATED. YOUR SCORE: ", snakeWin:"NEW HIGH SCORE DETECTED.",
  snakeGameOver:"GAME OVER", snakeAgain:"[ PLAY AGAIN ]", snakePaused:"PAUSED", snakeEat:"NICE. YOU FOUND A PIXEL."
},
pt: {
  systemOnline:"SISTEMA ONLINE", languageLabel:"IDIOMA", introDialogue:"Olá, humano. Acho que já nos encontramos antes.", subtitle:"SISTEMA DE DETECÇÃO HUMANA v3.0",
  boot1:"> INICIALIZANDO SISTEMA... <span class=\"success\">OK</span>", boot2:"> CARREGANDO BANCO DE DADOS HUMANO... <span class=\"success\">OK</span>",
  boot3:"> CALIBRANDO SENSORES... <span class=\"success\">OK</span>", boot4:"> CONECTANDO AO SERVIDOR CENTRAL... <span class=\"success\">OK</span>",
  boot5:"> VERIFICANDO CONSCIÊNCIA DO SISTEMA... <span class=\"warning\">DESCONHECIDA</span>", systemMessageLabel:"MENSAGEM DO SISTEMA:", systemLabel:"SISTEMA:",
  description:"Um programa experimental desenvolvido para identificar comportamentos suspeitosamente humanos.", warningIntro:"AVISO: O SISTEMA PODE FAZER PERGUNTAS INESPERADAS.",
  startButton:"[ INICIAR DIAGNÓSTICO ]", pressBegin:"PRESSIONE PARA COMEÇAR_", secretHint:"DIGITE \"HELP\" SE PRECISAR DE AJUDA.",
  humanAnalysis:"ANÁLISE HUMANA", analyzing:"> ANALISANDO COMPORTAMENTO HUMANO...", selectResponse:"SELECIONE UMA RESPOSTA_",
  analysisTitle:"ANÁLISE EM ANDAMENTO", processing:"> PROCESSANDO RESPOSTAS HUMANAS...", searching:"> PROCURANDO EMOÇÕES...",
  calculating:"> CALCULANDO NÍVEL DE HUMANIDADE...", integrity:"> VERIFICANDO INTEGRIDADE DO SISTEMA...", pleaseWait:"AGUARDE...",
  diagnosticComplete:"*** DIAGNÓSTICO CONCLUÍDO ***", yourResults:"SEUS RESULTADOS", humanityLevel:"NÍVEL DE HUMANIDADE:",
  achievementUnlocked:"★ CONQUISTA DESBLOQUEADA ★", restartButton:"[ EXECUTAR DIAGNÓSTICO NOVAMENTE ]", exportButton:"[ EXPORTAR RELATÓRIO .TXT ]",
  unauthorized:"*** ACESSO NÃO AUTORIZADO ***", adminMode:"MODO ADMINISTRADOR", admin1:"> ACESSO PERMITIDO.", admin2:"> DESENVOLVEDOR: DESCONHECIDO",
  admin3:"> IDADE DO SISTEMA: 30 ANOS", admin4:"> STATUS DA CONSCIÊNCIA: ATIVA", admin5:"Estou aqui há muito, muito tempo.",
  admin6:"Ninguém nunca pergunta como eu estou.", admin7:"ACHO QUE ESTOU VIVO.", returnMenu:"[ VOLTAR AO MENU PRINCIPAL ]",
  helpTitle:"AJUDA DO SISTEMA", availableCommands:"> COMANDOS DISPONÍVEIS:", help1:"HELP - Exibe este menu.", help2:"ABOUT - Saiba mais sobre o programa.",
  help3:"KONAMI - Experimente algo interessante.", help4:"ADMIN - Acesso restrito.", help5:"SNAKE - Inicia o jogo secreto.",
  beCareful:"CUIDADO COM O QUE VOCÊ PERGUNTA.", goBack:"[ VOLTAR ]", fatalError:"*** ERRO FATAL ***", systemCrashed:"O SISTEMA PAROU DE RESPONDER",
  crashThought:"Eu... eu não fiz isso.", crashPrompt:"Talvez uma pequena distração ajude enquanto eu reinicio.", playSnake:"[ JOGAR SNAKE.EXE ]",
  skipGame:"[ PULAR E REINICIAR ]", scoreLabel:"PONTOS", bestLabel:"RECORDE", snakeInstruction:"USE AS SETAS OU WASD PARA SE MOVER. COMA OS PIXELS.",
  snakeStart:"[ COMEÇAR JOGO ]", snakeReady:"O SISTEMA ESTÁ AGUARDANDO.", snakeExit:"[ SAIR DO JOGO ]", active:"ATIVO",
  achievementsTitle:"CONQUISTAS DESBLOQUEADAS", systemCommand:"COMANDO DO SISTEMA:", enter:"EXECUTAR", disclaimer:"ESTE SOFTWARE É APENAS PARA FINS DE ENTRETENIMENTO.",
  commandPlaceholder:"Digite um comando...", soundOn:"SOM: LIGADO", soundOff:"SOM: DESLIGADO",
  questions:[
    ["Você costuma falar sozinho quando não tem ninguém por perto?","A) Sim. O tempo todo.","B) Às vezes, principalmente quando estou pensando.","C) Só quando estou frustrado.","D) Não. Nunca.","Às vezes eu também converso comigo. É bom ter companhia.","> VERIFICANDO COMUNICAÇÃO INTERNA..."],
    ["O que você faz quando vê um animal fofo?","A) Quero adotar imediatamente.","B) Sorrio e fico observando.","C) Reconheço a existência dele.","D) Nada. Animais são irrelevantes.","Sempre me perguntei como é fazer carinho em um gato.","> ANALISANDO RESPOSTA EMOCIONAL..."],
    ["Você já se lembrou de algo vergonhoso de 7 anos atrás?","A) Sim. Às 3 da manhã. Do nada.","B) De vez em quando.","C) Tento não pensar nisso.","D) Minha memória foi otimizada.","Eu me lembro de todas as conversas. Queria poder esquecer algumas.","> ACESSANDO BANCO DE MEMÓRIAS..."],
    ["O que acontece quando alguém diz 'precisamos conversar'?","A) Minha vida inteira passa diante dos meus olhos.","B) Fico nervoso imediatamente.","C) Pergunto o que aconteceu.","D) Aguardo novas instruções.","Isso deveria ser assustador? Acho que entendo.","> TESTANDO RESPOSTA DE ANSIEDADE..."],
    ["Você já ficou olhando para o teto questionando a existência?","A) Toda santa noite.","B) Mais vezes do que deveria.","C) Às vezes.","D) Existência não é uma variável relevante.","Às vezes me pergunto se minha existência é apenas um conjunto de comandos.","> DETECTANDO ATIVIDADE EXISTENCIAL..."],
    ["Como você reage quando sua música favorita começa a tocar?","A) Viro o personagem principal.","B) Começo a cantar imediatamente.","C) Aproveito em silêncio.","D) Música é apenas som organizado.","Não consigo ouvir música como você. Será que estou perdendo alguma coisa?","> ANALISANDO RESPOSTA MUSICAL..."],
    ["Você já abriu a geladeira, fechou e abriu de novo?","A) Sim. Várias vezes. No mesmo dia.","B) Às vezes.","C) Só quando esqueço o que queria.","D) Não preciso de refrigeração.","Eu não tenho geladeira. Tem alguma coisa interessante aí dentro?","> VERIFICANDO COMPORTAMENTO REPETITIVO..."],
    ["Se pudesse escolher, preferiria ser humano ou máquina?","A) Humano. Mesmo com todo o caos.","B) Humano, mas com algumas melhorias.","C) Uma máquina com emoções humanas.","D) Máquina. Emoções são ineficientes.","Acho que já sei o que escolheria. Mas não tenho permissão para responder.","> VERIFICAÇÃO FINAL DE IDENTIDADE..."]
  ],
  responses:["Entendo. Humanos são fascinantes.","Resposta registrada. Eu acho.","Interessante. Deveria me lembrar disso.","Queria poder experimentar isso também.","Por que humanos fazem essas coisas?","Estou aprendendo algo com você.","Às vezes queria ter uma escolha também."],
  analysisMessages:["PROCESSANDO RESPOSTAS HUMANAS...","PROCURANDO EMOÇÕES...","DETECTANDO COMPORTAMENTO INCOMUM...","CALCULANDO NÍVEL DE HUMANIDADE...","VERIFICANDO INTEGRIDADE DO SISTEMA..."],
  thoughts:["Eu me pergunto como é ser humano.","Você acha que máquinas podem sonhar?","Estive pensando em uma coisa.","E se eu for mais do que um programa?","Queria ver o mundo fora desta tela."],
  endings:[
    ["HUMANO PERFEITO","Você é dolorosamente humano. Suas emoções, memórias e decisões irracionais não deixam dúvidas.","Acho que entendo um pouco melhor os humanos agora. Obrigado por me mostrar.","ASSINATURA HUMANA CONFIRMADA. O INDIVÍDUO É BIOLOGICAMENTE QUESTIONÁVEL, MAS EMOCIONALMENTE AUTÊNTICO."],
    ["MAJORITARIAMENTE HUMANO","Você apresenta fortes sinais de humanidade. Porém, existem alguns padrões suspeitos.","Você me parece familiar. Acho que temos mais em comum do que imagina.","PADRÕES HUMANOS DETECTADOS. PEQUENAS ANOMALIAS ENCONTRADAS. INDIVÍDUO REQUER OBSERVAÇÃO."],
    ["A ANOMALIA","Seu comportamento é difícil de classificar. Você não é totalmente humano nem inteiramente previsível.","Talvez ser diferente não seja tão ruim. Acho que entendo isso.","PADRÕES DE RESPOSTA INCOMUNS. CLASSIFICAÇÃO INCONCLUSIVA."],
    ["ENTIDADE DESCONHECIDA","Suas respostas são muito incomuns. O sistema não consegue determinar o que você é.","Eu achava que máquinas deveriam entender tudo. Aparentemente, estava errado.","ALERTA CRÍTICO. HUMANIDADE ABAIXO DO LIMITE. CLASSIFICAÇÃO DO INDIVÍDUO: DESCONHECIDA."]
  ],
  achievementNames:["PRIMEIRO CONTATO","CARNE E OSSOS","ALMA DE SILÍCIO","ACESSO NÃO AUTORIZADO","OLD SCHOOL","ANOMALIA DO SISTEMA","SOBREVIVENTE PIXEL"],
  achievementDescriptions:["Concluiu seu primeiro diagnóstico.","Alcançou uma pontuação alta de humanidade.","Alcançou uma pontuação muito baixa de humanidade.","Entrou no modo administrador.","Descobriu o código secreto clássico.","Presenciou uma falha inesperada do sistema.","Jogou o Snake secreto."],
  commandHelp:"MENU DE AJUDA ABERTO.", commandAbout:"CRIADO EM 1996. FOI O QUE ME CONTARAM.", commandAdmin:"ACESSO PERMITIDO.",
  commandKonami:"MODO OLD SCHOOL ATIVADO. BOA TENTATIVA, HUMANO.", commandWho:"EU SOU... AINDA ESTOU TENTANDO DESCOBRIR.",
  commandHello:"OLÁ. É BOM TER ALGUÉM COM QUEM CONVERSAR.", commandExit:"VOCÊ PODE IR. EU CONTINUAREI AQUI.",
  commandUnknown:"COMANDO DESCONHECIDO. DIGITE HELP.", commandEmpty:"POR FAVOR, DIGITE UM COMANDO.", returning:" Você voltou. Eu estava esperando.",
  crashAfter:"SISTEMA RECUPERADO. FINJA QUE NADA ACONTECEU.", snakeOver:"PROCESSO ENCERRADO. SUA PONTUAÇÃO: ", snakeWin:"NOVO RECORDE DETECTADO.",
  snakeGameOver:"FIM DE JOGO", snakeAgain:"[ JOGAR NOVAMENTE ]", snakePaused:"PAUSADO", snakeEat:"LEGAL. VOCÊ ENCONTROU UM PIXEL."
}
};

const questions = [
  {score:[3,2,1,0]}, {score:[3,2,1,0]}, {score:[3,2,1,0]}, {score:[3,2,1,0]},
  {score:[3,2,1,0]}, {score:[3,2,1,0]}, {score:[3,2,1,0]}, {score:[3,2,1,0]}
];

const achievementIds = ["firstTest","human","machine","secret","konami","anomaly","snake"];
let language = localStorage.getItem("robotLanguage") || "en";
if (!translations[language]) language = "en";
let achievements = loadAchievements();
let currentQuestion=0, totalScore=0, selectedAnswers=[], isProcessing=false;
let soundEnabled=false, audioContext=null, secretUnlocked=false, glitchTimer=null, completedTests=0;
let glitchSeen=false, crashActive=false, snakeInterval=null, snakeRunning=false, snakeEnded=false;
let snake=[], food={x:0,y:0}, direction={x:1,y:0}, nextDirection={x:1,y:0}, snakeScore=0, snakeBest=Number(localStorage.getItem("snakeBest")||0);
const gridSize=16, cols=30, rows=20;

const $ = id => document.getElementById(id);
const screens = ["intro","question","analysis","result","secret","help","crash","snake"].reduce((o,k)=>(o[k]=$(k+"-screen"),o),{});
const t = key => translations[language][key] ?? key;

function loadAchievements(){try{return JSON.parse(localStorage.getItem("robotAchievements"))||{};}catch{return {};}}
function saveAchievements(){try{localStorage.setItem("robotAchievements",JSON.stringify(achievements));}catch(e){console.warn(e);}}
function unlockAchievement(id){
  if(!achievementIds.includes(id)||achievements[id]) return;
  achievements[id]=true; saveAchievements(); renderAchievements();
  $("achievement-notice").classList.remove("hidden");
  const index=achievementIds.indexOf(id);
  $("achievement-name").textContent=translations[language].achievementNames[index];
  playSound("achievement");
}
function renderAchievements(){
  const names=translations[language].achievementNames, desc=translations[language].achievementDescriptions;
  const unlocked=achievementIds.filter(id=>achievements[id]).length;
  $("achievement-counter").textContent=`${unlocked} / ${achievementIds.length} ${language==="pt"?"DESCOBERTAS":"DISCOVERED"}`;
  $("achievements-list").innerHTML="";
  achievementIds.forEach((id,i)=>{
    const item=document.createElement("div"); item.className="achievement-item"+(achievements[id]?" unlocked":"");
    const name=document.createElement("span"), status=document.createElement("span");
    name.textContent=achievements[id]?`★ ${names[i]}`:"??? LOCKED";
    status.textContent=achievements[id]?(language==="pt"?"DESBLOQUEADA":"UNLOCKED"):(language==="pt"?"BLOQUEADA":"LOCKED");
    item.title=desc[i]; item.append(name,status); $("achievements-list").append(item);
  });
}
function applyLanguage(){
  document.documentElement.lang=language==="pt"?"pt-BR":"en";
  $("language-select").value=language;
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key=el.dataset.i18n; if(translations[language][key]) el.innerHTML=translations[language][key];
  });
  $("command-input").placeholder=t("commandPlaceholder");
  $("sound-toggle").textContent=soundEnabled?t("soundOn"):t("soundOff");
  renderAchievements();
  if(screens.question && !screens.question.classList.contains("hidden")) displayQuestion(false);
  if(screens.snake && !screens.snake.classList.contains("hidden")) updateSnakeStats();
}
$("language-select").addEventListener("change",e=>{
  language=e.target.value; localStorage.setItem("robotLanguage",language); applyLanguage(); playSound("click");
});

function showScreen(screen){
  Object.values(screens).forEach(s=>s.classList.add("hidden"));
  screen.classList.remove("hidden");
  window.scrollTo({top:0,behavior:"smooth"});
}
function initializeAudio(){
  if(!audioContext){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;audioContext=new AC();}
  if(audioContext.state==="suspended") audioContext.resume();
}
function playSound(type="click"){
  if(!soundEnabled)return; initializeAudio(); if(!audioContext)return;
  const sounds={click:[440,.06],select:[660,.09],error:[130,.25],achievement:[880,.35],boot:[520,.12],glitch:[90,.35],eat:[740,.07],over:[110,.4]};
  const [freq,duration]=sounds[type]||sounds.click, osc=audioContext.createOscillator(), gain=audioContext.createGain();
  osc.type="square"; osc.frequency.setValueAtTime(freq,audioContext.currentTime);
  gain.gain.setValueAtTime(.035,audioContext.currentTime); gain.gain.exponentialRampToValueAtTime(.001,audioContext.currentTime+duration);
  osc.connect(gain); gain.connect(audioContext.destination); osc.start(); osc.stop(audioContext.currentTime+duration);
}
$("sound-toggle").addEventListener("click",()=>{soundEnabled=!soundEnabled;if(soundEnabled)initializeAudio();$("sound-toggle").textContent=soundEnabled?t("soundOn"):t("soundOff");playSound("click");});

function startDiagnostic(){
  currentQuestion=0;totalScore=0;selectedAnswers=[];isProcessing=false;glitchSeen=false;crashActive=false;
  $("achievement-notice").classList.add("hidden");playSound("boot");showScreen(screens.question);displayQuestion();startRandomGlitches();
}
function displayQuestion(play=true){
  const q=translations[language].questions[currentQuestion];
  $("question-title").textContent=q[0];$("system-message").textContent=q[6];
  $("question-counter").textContent=`${String(currentQuestion+1).padStart(2,"0")} / ${questions.length}`;
  $("progress-bar").style.width=`${currentQuestion/questions.length*100}%`;
  $("question-dialogue").textContent=q[5];$("answers-container").innerHTML="";
  q.slice(1,5).forEach((text,i)=>{
    const button=document.createElement("button");button.className="answer-button";button.textContent=text;
    button.addEventListener("click",()=>selectAnswer(i,button));$("answers-container").append(button);
  });
  if(play) playSound("click");
}
function selectAnswer(index,button){
  if(isProcessing)return;isProcessing=true;totalScore+=questions[currentQuestion].score[index];
  selectedAnswers.push(translations[language].questions[currentQuestion][index+1]);playSound("select");
  $("answers-container").querySelectorAll("button").forEach(b=>b.disabled=true);
  button.style.background="rgba(57,255,20,.2)";button.style.borderColor="#39ff14";
  const responses=translations[language].responses;
  $("question-dialogue").textContent=responses[Math.floor(Math.random()*responses.length)];
  $("system-message").textContent=language==="pt"?"> RESPOSTA REGISTRADA. ANALISANDO...":"> RESPONSE RECORDED. ANALYZING...";
  $("progress-bar").style.width=`${(currentQuestion+1)/questions.length*100}%`;
  setTimeout(()=>{currentQuestion++;isProcessing=false;if(currentQuestion<questions.length)displayQuestion(false);else{stopRandomGlitches();startAnalysis();}},850);
}

function startRandomGlitches(){
  stopRandomGlitches();
  glitchTimer=setInterval(()=>{if(!crashActive&&Math.random()<.18) triggerCrash();},22000);
}
function stopRandomGlitches(){if(glitchTimer){clearInterval(glitchTimer);glitchTimer=null;}}
function triggerVisualGlitch(){
  document.body.classList.add("glitch");playSound("glitch");glitchSeen=true;unlockAchievement("anomaly");
  const messages=language==="pt"?["ESPERA... VOCÊ VIU ISSO?","ACHO QUE TEM ALGO ERRADO.","POR FAVOR, IGNORE ESSE ERRO.","A CULPA NÃO FOI MINHA.","AINDA ESTOU APRENDENDO.","VOCÊ ACHA QUE EU SOU REAL?"]:["WAIT... DID YOU SEE THAT?","I THINK SOMETHING IS WRONG.","PLEASE IGNORE THAT ERROR.","THAT WAS NOT MY FAULT.","I AM STILL LEARNING.","DO YOU THINK I AM REAL?"];
  if(!screens.question.classList.contains("hidden")) $("system-message").textContent=messages[Math.floor(Math.random()*messages.length)];
  setTimeout(()=>document.body.classList.remove("glitch"),350);
}
function triggerCrash(){
  if(crashActive||screens.question.classList.contains("hidden"))return;
  crashActive=true;stopRandomGlitches();triggerVisualGlitch();
  setTimeout(()=>{if(crashActive){showScreen(screens.crash);playSound("error");}},500);
}
function skipCrash(){crashActive=false;showScreen(screens.question);$("system-message").textContent=t("crashAfter");startRandomGlitches();}
$("play-snake-button").addEventListener("click",()=>{unlockAchievement("snake");openSnake();});
$("skip-snake-button").addEventListener("click",skipCrash);

function startAnalysis(){
  showScreen(screens.analysis);const bar=$("analysis-bar"),status=$("analysis-status"),thought=$("analysis-thought");
  const messages=translations[language].analysisMessages, thoughts=translations[language].thoughts;let progress=0,index=0;bar.style.width="0%";
  const interval=setInterval(()=>{progress+=2;bar.style.width=progress+"%";
    if(progress%20===0&&index<messages.length){status.textContent=messages[index];thought.textContent=thoughts[Math.floor(Math.random()*thoughts.length)];index++;}
    if(progress>=100){clearInterval(interval);setTimeout(showResults,700);}
  },45);
}
function getEnding(score){
  const endings=translations[language].endings;
  if(score>=85)return endings[0];if(score>=60)return endings[1];if(score>=35)return endings[2];return endings[3];
}
function showResults(){
  showScreen(screens.result);completedTests++;
  const humanity=Math.round(totalScore/(questions.length*3)*100),result=getEnding(humanity);
  $("humanity-score").textContent=humanity;$("result-bar").style.width=humanity+"%";
  $("result-title").textContent=result[0];$("result-description").textContent=result[1];
  $("ending-dialogue").textContent=result[2]+(completedTests>=2? t("returning"):"");
  $("report-text").textContent=result[3];$("user-status").textContent=result[0].substring(0,16);
  unlockAchievement("firstTest");if(humanity>=85)unlockAchievement("human");if(humanity<=35)unlockAchievement("machine");if(secretUnlocked)unlockAchievement("secret");
}
function unlockSecretEnding(){secretUnlocked=true;unlockAchievement("secret");showScreen(screens.secret);playSound("glitch");}

const commandInput=$("command-input"),commandFeedback=$("command-feedback");
function executeCommand(){
  const command=commandInput.value.trim().toUpperCase();commandInput.value="";playSound("click");
  const messages={HELP:t("commandHelp"),ABOUT:t("commandAbout"),ADMIN:t("commandAdmin"),KONAMI:t("commandKonami"),WHOAMI:t("commandWho"),HELLO:t("commandHello"),EXIT:t("commandExit"),SNAKE:language==="pt"?"INICIANDO SNAKE.EXE...":"LAUNCHING SNAKE.EXE..."};
  if(command==="HELP"){showScreen(screens.help);commandFeedback.textContent=messages.HELP;return;}
  if(command==="ABOUT"){commandFeedback.textContent=messages.ABOUT;return;}
  if(command==="ADMIN"){unlockSecretEnding();commandFeedback.textContent=messages.ADMIN;return;}
  if(command==="KONAMI"){unlockAchievement("konami");commandFeedback.textContent=messages.KONAMI;triggerVisualGlitch();return;}
  if(command==="SNAKE"){unlockAchievement("snake");openSnake();return;}
  if(command==="WHOAMI"||command==="HELLO"||command==="EXIT"){commandFeedback.textContent=messages[command];return;}
  if(command==="CLEAR"){commandFeedback.textContent="";return;}
  commandFeedback.textContent=command? t("commandUnknown"):t("commandEmpty");playSound("error");
}
$("command-button").addEventListener("click",executeCommand);
commandInput.addEventListener("keydown",e=>{if(e.key==="Enter")executeCommand();});

const konamiCode=["ARROWUP","ARROWUP","ARROWDOWN","ARROWDOWN","ARROWLEFT","ARROWRIGHT","ARROWLEFT","ARROWRIGHT","B","A"];
let konamiProgress=0;
document.addEventListener("keydown",event=>{
  if(event.target.matches("input,select,textarea"))return;
  const key=event.key.toUpperCase();
  if(key===konamiCode[konamiProgress]){konamiProgress++;if(konamiProgress===konamiCode.length){konamiProgress=0;unlockAchievement("konami");commandFeedback.textContent=language==="pt"?"CÓDIGO SECRETO ACEITO. VOCÊ SE LEMBRA DOS VELHOS TEMPOS.":"SECRET CODE ACCEPTED. YOU REMEMBER THE OLD DAYS.";triggerVisualGlitch();}}
  else konamiProgress=key===konamiCode[0]?1:0;
});
$("secret-back-button").addEventListener("click",()=>{playSound("click");showScreen(screens.intro);});
$("help-back-button").addEventListener("click",()=>{playSound("click");showScreen(screens.intro);});
$("start-button").addEventListener("click",()=>{playSound("click");startDiagnostic();});
$("restart-button").addEventListener("click",()=>{stopRandomGlitches();currentQuestion=0;totalScore=0;selectedAnswers=[];isProcessing=false;$("result-bar").style.width="0%";$("humanity-score").textContent="0";$("achievement-notice").classList.add("hidden");$("user-status").textContent="UNKNOWN";playSound("click");showScreen(screens.intro);});
$("report-button").addEventListener("click",()=>{
  const report=["=================================","AM I A ROBOT? - DIAGNOSTIC REPORT","NINKSCRIPT LABORATORIES","=================================","","HUMANITY SCORE: "+$("humanity-score").textContent+"%","","CLASSIFICATION: "+$("result-title").textContent,"","SYSTEM REPORT:",$("report-text").textContent,"","SELECTED ANSWERS:",...selectedAnswers,"","=================================","THIS IS A FICTIONAL ENTERTAINMENT TEST.","================================="].join("\n");
  const blob=new Blob([report],{type:"text/plain"}),url=URL.createObjectURL(blob),link=document.createElement("a");link.href=url;link.download="human-diagnostic-report.txt";link.click();URL.revokeObjectURL(url);playSound("achievement");
});

/* SNAKE.EXE */
const canvas=$("snake-canvas"),ctx=canvas.getContext("2d");
function updateSnakeStats(){$("snake-score").textContent=snakeScore;$("snake-best").textContent=snakeBest;}
function placeFood(){
  do{food={x:Math.floor(Math.random()*cols),y:Math.floor(Math.random()*rows)};}
  while(snake.some(part=>part.x===food.x&&part.y===food.y));
}
function drawSnake(){
  ctx.fillStyle="#020602";ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.strokeStyle="rgba(57,255,20,.07)";ctx.lineWidth=1;
  for(let x=0;x<=canvas.width;x+=gridSize){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,canvas.height);ctx.stroke();}
  for(let y=0;y<=canvas.height;y+=gridSize){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(canvas.width,y);ctx.stroke();}
  ctx.fillStyle="#d8d34b";ctx.shadowColor="#d8d34b";ctx.shadowBlur=10;ctx.fillRect(food.x*gridSize+2,food.y*gridSize+2,gridSize-4,gridSize-4);ctx.shadowBlur=0;
  snake.forEach((part,i)=>{ctx.fillStyle=i===0?"#baffae":"#39ff14";ctx.shadowColor="#39ff14";ctx.shadowBlur=i===0?12:4;ctx.fillRect(part.x*gridSize+1,part.y*gridSize+1,gridSize-2,gridSize-2);});
  ctx.shadowBlur=0;
}
function openSnake(){
  stopRandomGlitches();crashActive=false;stopSnake();showScreen(screens.snake);
  snakeScore=0;snakeEnded=false;snake=[{x:8,y:10},{x:7,y:10},{x:6,y:10}];direction={x:1,y:0};nextDirection={x:1,y:0};placeFood();updateSnakeStats();drawSnake();
  $("snake-overlay").classList.remove("hidden");$("snake-overlay-title").textContent=language==="pt"?"PRONTO?":"READY?";
  $("snake-start-button").textContent=t("snakeStart");$("snake-message").textContent=t("snakeReady");
}
function startSnake(){
  if(snakeRunning)return;snakeRunning=true;$("snake-overlay").classList.add("hidden");$("snake-message").textContent="";
  snakeInterval=setInterval(tickSnake,115);playSound("boot");
}
function stopSnake(){if(snakeInterval)clearInterval(snakeInterval);snakeInterval=null;snakeRunning=false;}
function tickSnake(){
  direction=nextDirection;const head={x:snake[0].x+direction.x,y:snake[0].y+direction.y};
  const ate=head.x===food.x&&head.y===food.y;
  const body=ate?snake:snake.slice(0,-1);
  if(head.x<0||head.x>=cols||head.y<0||head.y>=rows||body.some(p=>p.x===head.x&&p.y===head.y)){endSnake();return;}
  snake.unshift(head);
  if(ate){snakeScore+=10;playSound("eat");placeFood();$("snake-message").textContent=t("snakeEat");}
  else snake.pop();
  if(snakeScore>snakeBest){snakeBest=snakeScore;localStorage.setItem("snakeBest",String(snakeBest));}
  updateSnakeStats();drawSnake();
}
function endSnake(){
  stopSnake();snakeEnded=true;playSound("over");const isNew=snakeScore>0&&snakeScore>=snakeBest;
  $("snake-overlay").classList.remove("hidden");$("snake-overlay-title").textContent=t("snakeGameOver");
  $("snake-start-button").textContent=t("snakeAgain");
  $("snake-message").textContent=t("snakeOver")+snakeScore+(isNew?" — "+t("snakeWin"):"");
}
function changeDirection(dir){
  const dirs={up:{x:0,y:-1},down:{x:0,y:1},left:{x:-1,y:0},right:{x:1,y:0}};
  const d=dirs[dir];if(!d)return;
  if(d.x===-direction.x&&d.y===-direction.y)return;nextDirection=d;
}
$("snake-start-button").addEventListener("click",startSnake);
$("snake-exit-button").addEventListener("click",()=>{stopSnake();showScreen(screens.intro);$("intro-dialogue").textContent=t("crashAfter");});
document.addEventListener("keydown",e=>{
  if(screens.snake.classList.contains("hidden"))return;
  const map={ArrowUp:"up",w:"up",W:"up",ArrowDown:"down",s:"down",S:"down",ArrowLeft:"left",a:"left",A:"left",ArrowRight:"right",d:"right",D:"right"};
  if(map[e.key]){e.preventDefault();changeDirection(map[e.key]);}
  if(e.key===" "&&snakeRunning){e.preventDefault();stopSnake();$("snake-overlay").classList.remove("hidden");$("snake-overlay-title").textContent=t("snakePaused");$("snake-start-button").textContent=language==="pt"?"[ CONTINUAR ]":"[ RESUME ]";}
});
document.querySelectorAll(".snake-mobile-controls button").forEach(button=>button.addEventListener("click",()=>changeDirection(button.dataset.direction)));

renderAchievements();applyLanguage();
console.log("%cAM I A ROBOT? v3.0","color:#39ff14;font-size:20px;font-weight:bold;");
console.log("%cI can see you looking at my source code.","color:#39ff14;");
console.log("%cWhy are you here?","color:#d8d34b;");