/*********************** 
 * Wsap-Indonesia *
 ***********************/


// store info about the experiment session:
let expName = 'WSAP-Indonesia';  // from the Builder filename that created this script
let expInfo = {
    'Nama Lengkap': '',
};
let PILOTING = util.getUrlParameters().has('__pilotToken');

// Start code blocks for 'Before Experiment'
// init psychoJS:
const psychoJS = new PsychoJS({
  debug: true
});

// open window:
psychoJS.openWindow({
  fullscr: true,
  color: new util.Color([1, 1, 1]),
  units: 'height',
  waitBlanking: true,
  backgroundImage: '',
  backgroundFit: 'none',
});
// schedule the experiment:
psychoJS.schedule(psychoJS.gui.DlgFromDict({
  dictionary: expInfo,
  title: expName
}));

const flowScheduler = new Scheduler(psychoJS);
const dialogCancelScheduler = new Scheduler(psychoJS);
psychoJS.scheduleCondition(function() { return (psychoJS.gui.dialogComponent.button === 'OK'); },flowScheduler, dialogCancelScheduler);

// flowScheduler gets run if the participants presses OK
flowScheduler.add(updateInfo); // add timeStamp
flowScheduler.add(experimentInit);
flowScheduler.add(Instruction1RoutineBegin());
flowScheduler.add(Instruction1RoutineEachFrame());
flowScheduler.add(Instruction1RoutineEnd());
flowScheduler.add(Instruction2RoutineBegin());
flowScheduler.add(Instruction2RoutineEachFrame());
flowScheduler.add(Instruction2RoutineEnd());
flowScheduler.add(Instruction3RoutineBegin());
flowScheduler.add(Instruction3RoutineEachFrame());
flowScheduler.add(Instruction3RoutineEnd());
const PtrialsLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(PtrialsLoopBegin(PtrialsLoopScheduler));
flowScheduler.add(PtrialsLoopScheduler);
flowScheduler.add(PtrialsLoopEnd);




flowScheduler.add(StartInstructionRoutineBegin());
flowScheduler.add(StartInstructionRoutineEachFrame());
flowScheduler.add(StartInstructionRoutineEnd());
const Trials1LoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(Trials1LoopBegin(Trials1LoopScheduler));
flowScheduler.add(Trials1LoopScheduler);
flowScheduler.add(Trials1LoopEnd);




flowScheduler.add(restRoutineBegin());
flowScheduler.add(restRoutineEachFrame());
flowScheduler.add(restRoutineEnd());
const Trials2LoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(Trials2LoopBegin(Trials2LoopScheduler));
flowScheduler.add(Trials2LoopScheduler);
flowScheduler.add(Trials2LoopEnd);




flowScheduler.add(EndRoutineBegin());
flowScheduler.add(EndRoutineEachFrame());
flowScheduler.add(EndRoutineEnd());
flowScheduler.add(quitPsychoJS, 'Thank you for your patience.', true);

// quit if user presses Cancel in dialog box:
dialogCancelScheduler.add(quitPsychoJS, 'Thank you for your patience.', false);

psychoJS.start({
  expName: expName,
  expInfo: expInfo,
  resources: [
    // resources:
    {'name': 'Ptrials.xlsx', 'path': 'Ptrials.xlsx'},
    {'name': 'TrialsSoc.xlsx', 'path': 'TrialsSoc.xlsx'},
    {'name': 'TrialsNonSoc.xlsx', 'path': 'TrialsNonSoc.xlsx'},
    {'name': 'Instruksi awal.wav', 'path': 'Instruksi awal.wav'},
    {'name': 'Alur Tes.jpg', 'path': 'Alur Tes.jpg'},
    {'name': 'Keyboard image.jpg', 'path': 'Keyboard image.jpg'},
    {'name': 'Fokus.wav', 'path': 'Fokus.wav'},
    {'name': 'Tekan spasi.wav', 'path': 'Tekan spasi.wav'},
    {'name': 'Berikan Jawaban.wav', 'path': 'Berikan Jawaban.wav'},
    {'name': 'StartTrial1Voice.wav', 'path': 'StartTrial1Voice.wav'},
  ]
});

psychoJS.experimentLogger.setLevel(core.Logger.ServerLevel.INFO);


var currentLoop;
var frameDur;
async function updateInfo() {
  currentLoop = psychoJS.experiment;  // right now there are no loops
  expInfo['date'] = util.MonotonicClock.getDateStr();  // add a simple timestamp
  expInfo['expName'] = expName;
  expInfo['psychopyVersion'] = '2025.2.3';
  expInfo['OS'] = window.navigator.platform;


  // store frame rate of monitor if we can measure it successfully
  expInfo['frameRate'] = psychoJS.window.getActualFrameRate();
  if (typeof expInfo['frameRate'] !== 'undefined')
    frameDur = 1.0 / Math.round(expInfo['frameRate']);
  else
    frameDur = 1.0 / 60.0; // couldn't get a reliable measure so guess

  // add info from the URL:
  util.addInfoFromUrl(expInfo);
  

  
  psychoJS.experiment.dataFileName = (("." + "/") + `data/${expInfo["Nama Lengkap"]}_${expName}_${expInfo["date"]}`);
  psychoJS.experiment.field_separator = '\t';


  return Scheduler.Event.NEXT;
}


var Instruction1Clock;
var Ins1;
var NextIns1;
var NextKey1;
var Instruction2Clock;
var Ins2;
var NextIns2;
var NextKey2;
var Instruction3Clock;
var StartPractice;
var StartInsP;
var soundp;
var AlurTes;
var Keyboard;
var InsP;
var PfixClock;
var PFix;
var PPrime;
var Fokus;
var PstimuliClock;
var PStimulus;
var PNext;
var PSpace;
var TekanSpasi;
var PanswerClock;
var PQuestion;
var PAnswer;
var BerikanJawaban;
var StartInstructionClock;
var StartTrial;
var StartTrialIns;
var StartTrialIns1;
var sound1;
var fix1Clock;
var Fixcross1;
var Prime1;
var stimuli1Clock;
var Stimuli1;
var Next1;
var Space1;
var answer1Clock;
var Question1;
var Answer1;
var restClock;
var Rest;
var StartTrial2;
var StartTrialIns2;
var fix2Clock;
var Fix2;
var Prime2;
var stimulus2Clock;
var Stimulus2;
var Next2;
var Space2;
var answer2Clock;
var Question2;
var Answer2;
var EndClock;
var Exit;
var globalClock;
var routineTimer;
async function experimentInit() {
  // Initialize components for Routine "Instruction1"
  Instruction1Clock = new util.Clock();
  Ins1 = new visual.TextStim({
    win: psychoJS.window,
    name: 'Ins1',
    text: 'INSTRUKSI PENGERJAAN\n\nAnda akan melihat sebuah kata atau frasa (dua kata)\nselama beberapa saat.\n\nSetelah itu, sebuah kalimat akan muncul.\n\nBacalah dan pahami kalimat tersebut.\n\nSelanjutnya, jawablah pertanyaan mengenai apakah kata/frasa di awal berhubungan dengan kalimat yang muncul setelahnya.\n\nJika IYA, tekan tombol KANAN\nJika TIDAK, tekan tombol KIRI',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1.0000, -1.0000, -1.0000]),  opacity: undefined,
    depth: 0.0 
  });
  
  NextIns1 = new visual.TextStim({
    win: psychoJS.window,
    name: 'NextIns1',
    text: 'Tekan tombol <SPASI> untuk melanjutkan',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.4)], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1.0000, -1.0000, -1.0000]),  opacity: undefined,
    depth: -1.0 
  });
  
  NextKey1 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "Instruction2"
  Instruction2Clock = new util.Clock();
  Ins2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'Ins2',
    text: 'PERLU DIPERHATIKAN!\n\n1. Hanya gunakan jari telunjuk dari tangan dominan Anda ketika menekan tombol keyboard\n\n2. Jawablah secepat mungkin, tapi tetap teliti\n\n3. Tidak ada jawaban benar atau salah\n\n4. Jawablah secara spontan berdasarkan kesan pertama Anda\n\n5. Tetap fokus melihat ke layar selama mengerjakan',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1.0000, -1.0000, -1.0000]),  opacity: undefined,
    depth: 0.0 
  });
  
  NextIns2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'NextIns2',
    text: 'Tekan tombol L untuk melanjutkan',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.4)], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1.0000, -1.0000, -1.0000]),  opacity: undefined,
    depth: -1.0 
  });
  
  NextKey2 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "Instruction3"
  Instruction3Clock = new util.Clock();
  StartPractice = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  StartInsP = new visual.TextStim({
    win: psychoJS.window,
    name: 'StartInsP',
    text: 'Silakan menekan tombol P untuk memulai latihan',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.4)], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1.0000, -1.0000, -1.0000]),  opacity: undefined,
    depth: -1.0 
  });
  
  soundp = new sound.Sound({
      win: psychoJS.window,
      value: 'A',
      secs: (- 1),
      });
  soundp.setVolume(1.0);
  soundp.isPlaying = false;
  soundp.isFinished = false;
  AlurTes = new visual.ImageStim({
    win : psychoJS.window,
    name : 'AlurTes', units : undefined, 
    image : 'Alur Tes.jpg', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0.25], 
    draggable: false,
    size : [0.9, 0.45],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  Keyboard = new visual.ImageStim({
    win : psychoJS.window,
    name : 'Keyboard', units : undefined, 
    image : 'Keyboard image.jpg', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, (- 0.25)], 
    draggable: false,
    size : [0.9, 0.45],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  InsP = new visual.TextStim({
    win: psychoJS.window,
    name: 'InsP',
    text: 'Sebelum melakukan pengerjaan yang sesungguhnya, Anda akan mengerjakan sesi latihan terlebih dahulu.\n\nSilakan bersiap!',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1.0000, -1.0000, -1.0000]),  opacity: undefined,
    depth: -5.0 
  });
  
  // Initialize components for Routine "Pfix"
  PfixClock = new util.Clock();
  PFix = new visual.ShapeStim ({
    win: psychoJS.window, name: 'PFix', 
    vertices: 'cross', size:[0.03, 0.03],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color([-1.0000, -1.0000, -1.0000]), 
    fillColor: new util.Color([-1.0000, -1.0000, -1.0000]), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: 0, 
    interpolate: true, 
  });
  
  PPrime = new visual.TextStim({
    win: psychoJS.window,
    name: 'PPrime',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1.0000, -1.0000, -1.0000]),  opacity: undefined,
    depth: -1.0 
  });
  
  Fokus = new sound.Sound({
      win: psychoJS.window,
      value: 'A',
      secs: 1.25,
      });
  Fokus.setVolume(1.0);
  Fokus.isPlaying = false;
  Fokus.isFinished = false;
  // Initialize components for Routine "Pstimuli"
  PstimuliClock = new util.Clock();
  PStimulus = new visual.TextStim({
    win: psychoJS.window,
    name: 'PStimulus',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1.0000, -1.0000, -1.0000]),  opacity: undefined,
    depth: 0.0 
  });
  
  PNext = new visual.TextStim({
    win: psychoJS.window,
    name: 'PNext',
    text: 'Tekan tombol <SPASI> untuk melanjutkan',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.4)], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1.0000, -1.0000, -1.0000]),  opacity: undefined,
    depth: -1.0 
  });
  
  PSpace = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  TekanSpasi = new sound.Sound({
      win: psychoJS.window,
      value: 'A',
      secs: (- 1),
      });
  TekanSpasi.setVolume(1.0);
  TekanSpasi.isPlaying = false;
  TekanSpasi.isFinished = false;
  // Initialize components for Routine "Panswer"
  PanswerClock = new util.Clock();
  PQuestion = new visual.TextStim({
    win: psychoJS.window,
    name: 'PQuestion',
    text: 'Apakah kata dan kalimat berhubungan?\n\nJika IYA tekan tombol KANAN\nJika Tidak tekan tombol KIRI',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1.0000, -1.0000, -1.0000]),  opacity: undefined,
    depth: 0.0 
  });
  
  PAnswer = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  BerikanJawaban = new sound.Sound({
      win: psychoJS.window,
      value: 'A',
      secs: (- 1),
      });
  BerikanJawaban.setVolume(1.0);
  BerikanJawaban.isPlaying = false;
  BerikanJawaban.isFinished = false;
  // Initialize components for Routine "StartInstruction"
  StartInstructionClock = new util.Clock();
  StartTrial = new visual.TextStim({
    win: psychoJS.window,
    name: 'StartTrial',
    text: 'SESI LATIHAN TELAH SELESAI!\n\nSesi pengerjaan yang sesungguhnya akan segera dimulai.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1.0000, -1.0000, -1.0000]),  opacity: undefined,
    depth: 0.0 
  });
  
  StartTrialIns = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  StartTrialIns1 = new visual.TextStim({
    win: psychoJS.window,
    name: 'StartTrialIns1',
    text: 'Tekan tombol M untuk memulai pengerjaan',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.4)], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1.0000, -1.0000, -1.0000]),  opacity: undefined,
    depth: -2.0 
  });
  
  sound1 = new sound.Sound({
      win: psychoJS.window,
      value: 'A',
      secs: (- 1),
      });
  sound1.setVolume(1.0);
  sound1.isPlaying = false;
  sound1.isFinished = false;
  // Initialize components for Routine "fix1"
  fix1Clock = new util.Clock();
  Fixcross1 = new visual.ShapeStim ({
    win: psychoJS.window, name: 'Fixcross1', units : 'height', 
    vertices: 'cross', size:[0.03, 0.03],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color([-1, -1, -1]), 
    fillColor: new util.Color([-1, -1, -1]), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: 0, 
    interpolate: true, 
  });
  
  Prime1 = new visual.TextStim({
    win: psychoJS.window,
    name: 'Prime1',
    text: '',
    font: 'Arial',
    units: 'height', 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: 1.0, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1, -1, -1]),  opacity: undefined,
    depth: -1.0 
  });
  
  // Initialize components for Routine "stimuli1"
  stimuli1Clock = new util.Clock();
  Stimuli1 = new visual.TextStim({
    win: psychoJS.window,
    name: 'Stimuli1',
    text: '',
    font: 'Arial',
    units: 'height', 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: 2.0, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1, -1, -1]),  opacity: undefined,
    depth: 0.0 
  });
  
  Next1 = new visual.TextStim({
    win: psychoJS.window,
    name: 'Next1',
    text: 'Tekan tombol <SPASI> untuk melanjutkan',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.4)], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1.0000, -1.0000, -1.0000]),  opacity: undefined,
    depth: -1.0 
  });
  
  Space1 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "answer1"
  answer1Clock = new util.Clock();
  Question1 = new visual.TextStim({
    win: psychoJS.window,
    name: 'Question1',
    text: 'Apakah kata dan kalimat berhubungan?\n\nJika IYA tekan tombol KANAN\nJika Tidak tekan tombol KIRI',
    font: 'Arial',
    units: 'height', 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: 1.0, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1.0000, -1.0000, -1.0000]),  opacity: undefined,
    depth: 0.0 
  });
  
  Answer1 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "rest"
  restClock = new util.Clock();
  Rest = new visual.TextStim({
    win: psychoJS.window,
    name: 'Rest',
    text: 'Istirahat Dulu Bentar\n(tunggu 5 detik untuk melanjutkan)',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1.0000, -1.0000, -1.0000]),  opacity: undefined,
    depth: 0.0 
  });
  
  StartTrial2 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  StartTrialIns2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'StartTrialIns2',
    text: 'Tekan tombol T untuk melanjutkan pengerjaan',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.4)], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1.0000, -1.0000, -1.0000]),  opacity: undefined,
    depth: -2.0 
  });
  
  // Initialize components for Routine "fix2"
  fix2Clock = new util.Clock();
  Fix2 = new visual.ShapeStim ({
    win: psychoJS.window, name: 'Fix2', 
    vertices: 'cross', size:[0.5, 0.5],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: 0, 
    interpolate: true, 
  });
  
  Prime2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'Prime2',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: 1.0, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1, -1, -1]),  opacity: undefined,
    depth: -1.0 
  });
  
  // Initialize components for Routine "stimulus2"
  stimulus2Clock = new util.Clock();
  Stimulus2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'Stimulus2',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: 1.0, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1, -1, -1]),  opacity: undefined,
    depth: 0.0 
  });
  
  Next2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'Next2',
    text: 'Tekan tombol <SPASI> untuk melanjutkan',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.4)], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1.0000, -1.0000, -1.0000]),  opacity: undefined,
    depth: -1.0 
  });
  
  Space2 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "answer2"
  answer2Clock = new util.Clock();
  Question2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'Question2',
    text: 'Apakah kata dan kalimat berhubungan?\n\nJika IYA tekan tombol KANAN\nJika Tidak tekan tombol KIRI',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1.0000, -1.0000, -1.0000]),  opacity: undefined,
    depth: 0.0 
  });
  
  Answer2 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "End"
  EndClock = new util.Clock();
  Exit = new visual.TextStim({
    win: psychoJS.window,
    name: 'Exit',
    text: 'Mohon tunggu, sedang menyimpan data.',
    font: 'Arial',
    units: 'height', 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: 1.0, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1, -1, -1]),  opacity: undefined,
    depth: 0.0 
  });
  
  // Create some handy timers
  globalClock = new util.Clock();  // to track the time since experiment started
  routineTimer = new util.CountdownTimer();  // to track time remaining of each (non-slip) routine
  
  return Scheduler.Event.NEXT;
}


var t;
var frameN;
var continueRoutine;
var routineForceEnded;
var Instruction1MaxDurationReached;
var _NextKey1_allKeys;
var Instruction1MaxDuration;
var Instruction1Components;
function Instruction1RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Instruction1' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    Instruction1Clock.reset();
    routineTimer.reset();
    Instruction1MaxDurationReached = false;
    // update component parameters for each repeat
    NextKey1.keys = undefined;
    NextKey1.rt = undefined;
    _NextKey1_allKeys = [];
    psychoJS.experiment.addData('Instruction1.started', globalClock.getTime());
    Instruction1MaxDuration = null
    // keep track of which components have finished
    Instruction1Components = [];
    Instruction1Components.push(Ins1);
    Instruction1Components.push(NextIns1);
    Instruction1Components.push(NextKey1);
    
    Instruction1Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function Instruction1RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Instruction1' ---
    // get current time
    t = Instruction1Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *Ins1* updates
    if (t >= 0.0 && Ins1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Ins1.tStart = t;  // (not accounting for frame time here)
      Ins1.frameNStart = frameN;  // exact frame index
      
      Ins1.setAutoDraw(true);
    }
    
    
    // if Ins1 is active this frame...
    if (Ins1.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *NextIns1* updates
    if (t >= 5 && NextIns1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      NextIns1.tStart = t;  // (not accounting for frame time here)
      NextIns1.frameNStart = frameN;  // exact frame index
      
      NextIns1.setAutoDraw(true);
    }
    
    
    // if NextIns1 is active this frame...
    if (NextIns1.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *NextKey1* updates
    if (t >= 5 && NextKey1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      NextKey1.tStart = t;  // (not accounting for frame time here)
      NextKey1.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { NextKey1.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { NextKey1.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { NextKey1.clearEvents(); });
    }
    
    // if NextKey1 is active this frame...
    if (NextKey1.status === PsychoJS.Status.STARTED) {
      let theseKeys = NextKey1.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _NextKey1_allKeys = _NextKey1_allKeys.concat(theseKeys);
      if (_NextKey1_allKeys.length > 0) {
        NextKey1.keys = _NextKey1_allKeys[_NextKey1_allKeys.length - 1].name;  // just the last key pressed
        NextKey1.rt = _NextKey1_allKeys[_NextKey1_allKeys.length - 1].rt;
        NextKey1.duration = _NextKey1_allKeys[_NextKey1_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    Instruction1Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function Instruction1RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Instruction1' ---
    Instruction1Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Instruction1.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(NextKey1.corr, level);
    }
    psychoJS.experiment.addData('NextKey1.keys', NextKey1.keys);
    if (typeof NextKey1.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('NextKey1.rt', NextKey1.rt);
        psychoJS.experiment.addData('NextKey1.duration', NextKey1.duration);
        routineTimer.reset();
        }
    
    NextKey1.stop();
    // the Routine "Instruction1" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var Instruction2MaxDurationReached;
var _NextKey2_allKeys;
var Instruction2MaxDuration;
var Instruction2Components;
function Instruction2RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Instruction2' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    Instruction2Clock.reset();
    routineTimer.reset();
    Instruction2MaxDurationReached = false;
    // update component parameters for each repeat
    NextKey2.keys = undefined;
    NextKey2.rt = undefined;
    _NextKey2_allKeys = [];
    psychoJS.experiment.addData('Instruction2.started', globalClock.getTime());
    Instruction2MaxDuration = null
    // keep track of which components have finished
    Instruction2Components = [];
    Instruction2Components.push(Ins2);
    Instruction2Components.push(NextIns2);
    Instruction2Components.push(NextKey2);
    
    Instruction2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function Instruction2RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Instruction2' ---
    // get current time
    t = Instruction2Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *Ins2* updates
    if (t >= 0.0 && Ins2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Ins2.tStart = t;  // (not accounting for frame time here)
      Ins2.frameNStart = frameN;  // exact frame index
      
      Ins2.setAutoDraw(true);
    }
    
    
    // if Ins2 is active this frame...
    if (Ins2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *NextIns2* updates
    if (t >= 5 && NextIns2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      NextIns2.tStart = t;  // (not accounting for frame time here)
      NextIns2.frameNStart = frameN;  // exact frame index
      
      NextIns2.setAutoDraw(true);
    }
    
    
    // if NextIns2 is active this frame...
    if (NextIns2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *NextKey2* updates
    if (t >= 5 && NextKey2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      NextKey2.tStart = t;  // (not accounting for frame time here)
      NextKey2.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { NextKey2.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { NextKey2.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { NextKey2.clearEvents(); });
    }
    
    // if NextKey2 is active this frame...
    if (NextKey2.status === PsychoJS.Status.STARTED) {
      let theseKeys = NextKey2.getKeys({
        keyList: typeof 'l' === 'string' ? ['l'] : 'l', 
        waitRelease: false
      });
      _NextKey2_allKeys = _NextKey2_allKeys.concat(theseKeys);
      if (_NextKey2_allKeys.length > 0) {
        NextKey2.keys = _NextKey2_allKeys[_NextKey2_allKeys.length - 1].name;  // just the last key pressed
        NextKey2.rt = _NextKey2_allKeys[_NextKey2_allKeys.length - 1].rt;
        NextKey2.duration = _NextKey2_allKeys[_NextKey2_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    Instruction2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function Instruction2RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Instruction2' ---
    Instruction2Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Instruction2.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(NextKey2.corr, level);
    }
    psychoJS.experiment.addData('NextKey2.keys', NextKey2.keys);
    if (typeof NextKey2.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('NextKey2.rt', NextKey2.rt);
        psychoJS.experiment.addData('NextKey2.duration', NextKey2.duration);
        routineTimer.reset();
        }
    
    NextKey2.stop();
    // the Routine "Instruction2" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var Instruction3MaxDurationReached;
var _StartPractice_allKeys;
var Instruction3MaxDuration;
var Instruction3Components;
function Instruction3RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Instruction3' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    Instruction3Clock.reset();
    routineTimer.reset();
    Instruction3MaxDurationReached = false;
    // update component parameters for each repeat
    StartPractice.keys = undefined;
    StartPractice.rt = undefined;
    _StartPractice_allKeys = [];
    soundp.isFinished = false;
    soundp.setValue('Instruksi awal.wav');
    soundp.setVolume(1.0);
    psychoJS.experiment.addData('Instruction3.started', globalClock.getTime());
    Instruction3MaxDuration = null
    // keep track of which components have finished
    Instruction3Components = [];
    Instruction3Components.push(StartPractice);
    Instruction3Components.push(StartInsP);
    Instruction3Components.push(soundp);
    Instruction3Components.push(AlurTes);
    Instruction3Components.push(Keyboard);
    Instruction3Components.push(InsP);
    
    Instruction3Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


var frameRemains;
function Instruction3RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Instruction3' ---
    // get current time
    t = Instruction3Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *StartPractice* updates
    if (t >= 101 && StartPractice.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      StartPractice.tStart = t;  // (not accounting for frame time here)
      StartPractice.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { StartPractice.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { StartPractice.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { StartPractice.clearEvents(); });
    }
    
    // if StartPractice is active this frame...
    if (StartPractice.status === PsychoJS.Status.STARTED) {
      let theseKeys = StartPractice.getKeys({
        keyList: typeof 'p' === 'string' ? ['p'] : 'p', 
        waitRelease: false
      });
      _StartPractice_allKeys = _StartPractice_allKeys.concat(theseKeys);
      if (_StartPractice_allKeys.length > 0) {
        StartPractice.keys = _StartPractice_allKeys[_StartPractice_allKeys.length - 1].name;  // just the last key pressed
        StartPractice.rt = _StartPractice_allKeys[_StartPractice_allKeys.length - 1].rt;
        StartPractice.duration = _StartPractice_allKeys[_StartPractice_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *StartInsP* updates
    if (t >= 101 && StartInsP.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      StartInsP.tStart = t;  // (not accounting for frame time here)
      StartInsP.frameNStart = frameN;  // exact frame index
      
      StartInsP.setAutoDraw(true);
    }
    
    
    // if StartInsP is active this frame...
    if (StartInsP.status === PsychoJS.Status.STARTED) {
    }
    
    if (soundp.status === STARTED) {
        soundp.isPlaying = true;
        if (t >= (soundp.getDuration() + soundp.tStart)) {
            soundp.isFinished = true;
        }
    }
    // start/stop soundp
    if (t >= 0.0 && soundp.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      soundp.tStart = t;  // (not accounting for frame time here)
      soundp.frameNStart = frameN;  // exact frame index
      
      psychoJS.window.callOnFlip(function(){ soundp.play(); });  // screen flip
      soundp.status = PsychoJS.Status.STARTED;
    }
    if (soundp.status === PsychoJS.Status.STARTED && Boolean(false) || soundp.isFinished) {
      // keep track of stop time/frame for later
      soundp.tStop = t;  // not accounting for scr refresh
      soundp.frameNStop = frameN;  // exact frame index
      // update status
      soundp.status = PsychoJS.Status.FINISHED;
      // stop playback
      soundp.stop();
    }
    
    // *AlurTes* updates
    if (t >= 0.0 && AlurTes.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      AlurTes.tStart = t;  // (not accounting for frame time here)
      AlurTes.frameNStart = frameN;  // exact frame index
      
      AlurTes.setAutoDraw(true);
    }
    
    
    // if AlurTes is active this frame...
    if (AlurTes.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 87 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (AlurTes.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      AlurTes.tStop = t;  // not accounting for scr refresh
      AlurTes.frameNStop = frameN;  // exact frame index
      // update status
      AlurTes.status = PsychoJS.Status.FINISHED;
      AlurTes.setAutoDraw(false);
    }
    
    
    // *Keyboard* updates
    if (t >= 0.0 && Keyboard.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Keyboard.tStart = t;  // (not accounting for frame time here)
      Keyboard.frameNStart = frameN;  // exact frame index
      
      Keyboard.setAutoDraw(true);
    }
    
    
    // if Keyboard is active this frame...
    if (Keyboard.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 87 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (Keyboard.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      Keyboard.tStop = t;  // not accounting for scr refresh
      Keyboard.frameNStop = frameN;  // exact frame index
      // update status
      Keyboard.status = PsychoJS.Status.FINISHED;
      Keyboard.setAutoDraw(false);
    }
    
    
    // *InsP* updates
    if (t >= 87 && InsP.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      InsP.tStart = t;  // (not accounting for frame time here)
      InsP.frameNStart = frameN;  // exact frame index
      
      InsP.setAutoDraw(true);
    }
    
    
    // if InsP is active this frame...
    if (InsP.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    Instruction3Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function Instruction3RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Instruction3' ---
    Instruction3Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Instruction3.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(StartPractice.corr, level);
    }
    psychoJS.experiment.addData('StartPractice.keys', StartPractice.keys);
    if (typeof StartPractice.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('StartPractice.rt', StartPractice.rt);
        psychoJS.experiment.addData('StartPractice.duration', StartPractice.duration);
        routineTimer.reset();
        }
    
    StartPractice.stop();
    soundp.stop();  // ensure sound has stopped at end of Routine
    // the Routine "Instruction3" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var Ptrials;
function PtrialsLoopBegin(PtrialsLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    Ptrials = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'Ptrials.xlsx',
      seed: undefined, name: 'Ptrials'
    });
    psychoJS.experiment.addLoop(Ptrials); // add the loop to the experiment
    currentLoop = Ptrials;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    Ptrials.forEach(function() {
      snapshot = Ptrials.getSnapshot();
    
      PtrialsLoopScheduler.add(importConditions(snapshot));
      PtrialsLoopScheduler.add(PfixRoutineBegin(snapshot));
      PtrialsLoopScheduler.add(PfixRoutineEachFrame());
      PtrialsLoopScheduler.add(PfixRoutineEnd(snapshot));
      PtrialsLoopScheduler.add(PstimuliRoutineBegin(snapshot));
      PtrialsLoopScheduler.add(PstimuliRoutineEachFrame());
      PtrialsLoopScheduler.add(PstimuliRoutineEnd(snapshot));
      PtrialsLoopScheduler.add(PanswerRoutineBegin(snapshot));
      PtrialsLoopScheduler.add(PanswerRoutineEachFrame());
      PtrialsLoopScheduler.add(PanswerRoutineEnd(snapshot));
      PtrialsLoopScheduler.add(PtrialsLoopEndIteration(PtrialsLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function PtrialsLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(Ptrials);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function PtrialsLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var Trials1;
function Trials1LoopBegin(Trials1LoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    Trials1 = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'TrialsSoc.xlsx',
      seed: undefined, name: 'Trials1'
    });
    psychoJS.experiment.addLoop(Trials1); // add the loop to the experiment
    currentLoop = Trials1;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    Trials1.forEach(function() {
      snapshot = Trials1.getSnapshot();
    
      Trials1LoopScheduler.add(importConditions(snapshot));
      Trials1LoopScheduler.add(fix1RoutineBegin(snapshot));
      Trials1LoopScheduler.add(fix1RoutineEachFrame());
      Trials1LoopScheduler.add(fix1RoutineEnd(snapshot));
      Trials1LoopScheduler.add(stimuli1RoutineBegin(snapshot));
      Trials1LoopScheduler.add(stimuli1RoutineEachFrame());
      Trials1LoopScheduler.add(stimuli1RoutineEnd(snapshot));
      Trials1LoopScheduler.add(answer1RoutineBegin(snapshot));
      Trials1LoopScheduler.add(answer1RoutineEachFrame());
      Trials1LoopScheduler.add(answer1RoutineEnd(snapshot));
      Trials1LoopScheduler.add(Trials1LoopEndIteration(Trials1LoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function Trials1LoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(Trials1);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function Trials1LoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var Trials2;
function Trials2LoopBegin(Trials2LoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    Trials2 = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'TrialsNonSoc.xlsx',
      seed: undefined, name: 'Trials2'
    });
    psychoJS.experiment.addLoop(Trials2); // add the loop to the experiment
    currentLoop = Trials2;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    Trials2.forEach(function() {
      snapshot = Trials2.getSnapshot();
    
      Trials2LoopScheduler.add(importConditions(snapshot));
      Trials2LoopScheduler.add(fix2RoutineBegin(snapshot));
      Trials2LoopScheduler.add(fix2RoutineEachFrame());
      Trials2LoopScheduler.add(fix2RoutineEnd(snapshot));
      Trials2LoopScheduler.add(stimulus2RoutineBegin(snapshot));
      Trials2LoopScheduler.add(stimulus2RoutineEachFrame());
      Trials2LoopScheduler.add(stimulus2RoutineEnd(snapshot));
      Trials2LoopScheduler.add(answer2RoutineBegin(snapshot));
      Trials2LoopScheduler.add(answer2RoutineEachFrame());
      Trials2LoopScheduler.add(answer2RoutineEnd(snapshot));
      Trials2LoopScheduler.add(Trials2LoopEndIteration(Trials2LoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function Trials2LoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(Trials2);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function Trials2LoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var PfixMaxDurationReached;
var PfixMaxDuration;
var PfixComponents;
function PfixRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Pfix' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    PfixClock.reset(routineTimer.getTime());
    routineTimer.add(1.250000);
    PfixMaxDurationReached = false;
    // update component parameters for each repeat
    PPrime.setText(Pprime);
    Fokus.isFinished = false;
    Fokus.setValue('Fokus.wav');
    Fokus.secs=1.25;
    Fokus.setVolume(1.0);
    psychoJS.experiment.addData('Pfix.started', globalClock.getTime());
    PfixMaxDuration = null
    // keep track of which components have finished
    PfixComponents = [];
    PfixComponents.push(PFix);
    PfixComponents.push(PPrime);
    PfixComponents.push(Fokus);
    
    PfixComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function PfixRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Pfix' ---
    // get current time
    t = PfixClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *PFix* updates
    if (t >= 0.0 && PFix.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      PFix.tStart = t;  // (not accounting for frame time here)
      PFix.frameNStart = frameN;  // exact frame index
      
      PFix.setAutoDraw(true);
    }
    
    
    // if PFix is active this frame...
    if (PFix.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (PFix.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      PFix.tStop = t;  // not accounting for scr refresh
      PFix.frameNStop = frameN;  // exact frame index
      // update status
      PFix.status = PsychoJS.Status.FINISHED;
      PFix.setAutoDraw(false);
    }
    
    
    // *PPrime* updates
    if (t >= 0.5 && PPrime.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      PPrime.tStart = t;  // (not accounting for frame time here)
      PPrime.frameNStart = frameN;  // exact frame index
      
      PPrime.setAutoDraw(true);
    }
    
    
    // if PPrime is active this frame...
    if (PPrime.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.5 + 0.75 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (PPrime.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      PPrime.tStop = t;  // not accounting for scr refresh
      PPrime.frameNStop = frameN;  // exact frame index
      // update status
      PPrime.status = PsychoJS.Status.FINISHED;
      PPrime.setAutoDraw(false);
    }
    
    if (Fokus.status === STARTED) {
        Fokus.isPlaying = true;
        if (t >= (Fokus.getDuration() + Fokus.tStart)) {
            Fokus.isFinished = true;
        }
    }
    // start/stop Fokus
    if (t >= 0 && Fokus.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Fokus.tStart = t;  // (not accounting for frame time here)
      Fokus.frameNStart = frameN;  // exact frame index
      
      psychoJS.window.callOnFlip(function(){ Fokus.play(); });  // screen flip
      Fokus.status = PsychoJS.Status.STARTED;
    }
    frameRemains = 0 + 1.25 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (Fokus.status === PsychoJS.Status.STARTED && t >= frameRemains || Fokus.isFinished) {
      // keep track of stop time/frame for later
      Fokus.tStop = t;  // not accounting for scr refresh
      Fokus.frameNStop = frameN;  // exact frame index
      // update status
      Fokus.status = PsychoJS.Status.FINISHED;
      // stop playback
      Fokus.stop();
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    PfixComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function PfixRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Pfix' ---
    PfixComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Pfix.stopped', globalClock.getTime());
    Fokus.stop();  // ensure sound has stopped at end of Routine
    if (routineForceEnded) {
        routineTimer.reset();} else if (PfixMaxDurationReached) {
        PfixClock.add(PfixMaxDuration);
    } else {
        PfixClock.add(1.250000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var PstimuliMaxDurationReached;
var _PSpace_allKeys;
var PstimuliMaxDuration;
var PstimuliComponents;
function PstimuliRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Pstimuli' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    PstimuliClock.reset();
    routineTimer.reset();
    PstimuliMaxDurationReached = false;
    // update component parameters for each repeat
    PStimulus.setText(Pstimulus);
    PSpace.keys = undefined;
    PSpace.rt = undefined;
    _PSpace_allKeys = [];
    TekanSpasi.isFinished = false;
    TekanSpasi.setValue('Tekan spasi.wav');
    TekanSpasi.setVolume(1.0);
    psychoJS.experiment.addData('Pstimuli.started', globalClock.getTime());
    PstimuliMaxDuration = null
    // keep track of which components have finished
    PstimuliComponents = [];
    PstimuliComponents.push(PStimulus);
    PstimuliComponents.push(PNext);
    PstimuliComponents.push(PSpace);
    PstimuliComponents.push(TekanSpasi);
    
    PstimuliComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function PstimuliRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Pstimuli' ---
    // get current time
    t = PstimuliClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *PStimulus* updates
    if (t >= 0.0 && PStimulus.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      PStimulus.tStart = t;  // (not accounting for frame time here)
      PStimulus.frameNStart = frameN;  // exact frame index
      
      PStimulus.setAutoDraw(true);
    }
    
    
    // if PStimulus is active this frame...
    if (PStimulus.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *PNext* updates
    if (t >= 0.0 && PNext.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      PNext.tStart = t;  // (not accounting for frame time here)
      PNext.frameNStart = frameN;  // exact frame index
      
      PNext.setAutoDraw(true);
    }
    
    
    // if PNext is active this frame...
    if (PNext.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *PSpace* updates
    if (t >= 0.0 && PSpace.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      PSpace.tStart = t;  // (not accounting for frame time here)
      PSpace.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { PSpace.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { PSpace.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { PSpace.clearEvents(); });
    }
    
    // if PSpace is active this frame...
    if (PSpace.status === PsychoJS.Status.STARTED) {
      let theseKeys = PSpace.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _PSpace_allKeys = _PSpace_allKeys.concat(theseKeys);
      if (_PSpace_allKeys.length > 0) {
        PSpace.keys = _PSpace_allKeys[_PSpace_allKeys.length - 1].name;  // just the last key pressed
        PSpace.rt = _PSpace_allKeys[_PSpace_allKeys.length - 1].rt;
        PSpace.duration = _PSpace_allKeys[_PSpace_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    if (TekanSpasi.status === STARTED) {
        TekanSpasi.isPlaying = true;
        if (t >= (TekanSpasi.getDuration() + TekanSpasi.tStart)) {
            TekanSpasi.isFinished = true;
        }
    }
    // start/stop TekanSpasi
    if (t >= 0.0 && TekanSpasi.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      TekanSpasi.tStart = t;  // (not accounting for frame time here)
      TekanSpasi.frameNStart = frameN;  // exact frame index
      
      psychoJS.window.callOnFlip(function(){ TekanSpasi.play(); });  // screen flip
      TekanSpasi.status = PsychoJS.Status.STARTED;
    }
    if (TekanSpasi.status === PsychoJS.Status.STARTED && Boolean(false) || TekanSpasi.isFinished) {
      // keep track of stop time/frame for later
      TekanSpasi.tStop = t;  // not accounting for scr refresh
      TekanSpasi.frameNStop = frameN;  // exact frame index
      // update status
      TekanSpasi.status = PsychoJS.Status.FINISHED;
      // stop playback
      TekanSpasi.stop();
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    PstimuliComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function PstimuliRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Pstimuli' ---
    PstimuliComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Pstimuli.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(PSpace.corr, level);
    }
    psychoJS.experiment.addData('PSpace.keys', PSpace.keys);
    if (typeof PSpace.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('PSpace.rt', PSpace.rt);
        psychoJS.experiment.addData('PSpace.duration', PSpace.duration);
        routineTimer.reset();
        }
    
    PSpace.stop();
    TekanSpasi.stop();  // ensure sound has stopped at end of Routine
    // the Routine "Pstimuli" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var PanswerMaxDurationReached;
var _PAnswer_allKeys;
var PanswerMaxDuration;
var PanswerComponents;
function PanswerRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Panswer' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    PanswerClock.reset();
    routineTimer.reset();
    PanswerMaxDurationReached = false;
    // update component parameters for each repeat
    PAnswer.keys = undefined;
    PAnswer.rt = undefined;
    _PAnswer_allKeys = [];
    BerikanJawaban.isFinished = false;
    BerikanJawaban.setValue('Berikan Jawaban.wav');
    BerikanJawaban.setVolume(1.0);
    psychoJS.experiment.addData('Panswer.started', globalClock.getTime());
    PanswerMaxDuration = null
    // keep track of which components have finished
    PanswerComponents = [];
    PanswerComponents.push(PQuestion);
    PanswerComponents.push(PAnswer);
    PanswerComponents.push(BerikanJawaban);
    
    PanswerComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function PanswerRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Panswer' ---
    // get current time
    t = PanswerClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *PQuestion* updates
    if (t >= 0.0 && PQuestion.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      PQuestion.tStart = t;  // (not accounting for frame time here)
      PQuestion.frameNStart = frameN;  // exact frame index
      
      PQuestion.setAutoDraw(true);
    }
    
    
    // if PQuestion is active this frame...
    if (PQuestion.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *PAnswer* updates
    if (t >= 0.0 && PAnswer.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      PAnswer.tStart = t;  // (not accounting for frame time here)
      PAnswer.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { PAnswer.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { PAnswer.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { PAnswer.clearEvents(); });
    }
    
    // if PAnswer is active this frame...
    if (PAnswer.status === PsychoJS.Status.STARTED) {
      let theseKeys = PAnswer.getKeys({
        keyList: typeof ['left','right'] === 'string' ? [['left','right']] : ['left','right'], 
        waitRelease: false
      });
      _PAnswer_allKeys = _PAnswer_allKeys.concat(theseKeys);
      if (_PAnswer_allKeys.length > 0) {
        PAnswer.keys = _PAnswer_allKeys[_PAnswer_allKeys.length - 1].name;  // just the last key pressed
        PAnswer.rt = _PAnswer_allKeys[_PAnswer_allKeys.length - 1].rt;
        PAnswer.duration = _PAnswer_allKeys[_PAnswer_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    if (BerikanJawaban.status === STARTED) {
        BerikanJawaban.isPlaying = true;
        if (t >= (BerikanJawaban.getDuration() + BerikanJawaban.tStart)) {
            BerikanJawaban.isFinished = true;
        }
    }
    // start/stop BerikanJawaban
    if (t >= 0.0 && BerikanJawaban.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      BerikanJawaban.tStart = t;  // (not accounting for frame time here)
      BerikanJawaban.frameNStart = frameN;  // exact frame index
      
      psychoJS.window.callOnFlip(function(){ BerikanJawaban.play(); });  // screen flip
      BerikanJawaban.status = PsychoJS.Status.STARTED;
    }
    if (BerikanJawaban.status === PsychoJS.Status.STARTED && Boolean(false) || BerikanJawaban.isFinished) {
      // keep track of stop time/frame for later
      BerikanJawaban.tStop = t;  // not accounting for scr refresh
      BerikanJawaban.frameNStop = frameN;  // exact frame index
      // update status
      BerikanJawaban.status = PsychoJS.Status.FINISHED;
      // stop playback
      BerikanJawaban.stop();
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    PanswerComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function PanswerRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Panswer' ---
    PanswerComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Panswer.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(PAnswer.corr, level);
    }
    psychoJS.experiment.addData('PAnswer.keys', PAnswer.keys);
    if (typeof PAnswer.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('PAnswer.rt', PAnswer.rt);
        psychoJS.experiment.addData('PAnswer.duration', PAnswer.duration);
        routineTimer.reset();
        }
    
    PAnswer.stop();
    BerikanJawaban.stop();  // ensure sound has stopped at end of Routine
    // the Routine "Panswer" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var StartInstructionMaxDurationReached;
var _StartTrialIns_allKeys;
var StartInstructionMaxDuration;
var StartInstructionComponents;
function StartInstructionRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'StartInstruction' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    StartInstructionClock.reset();
    routineTimer.reset();
    StartInstructionMaxDurationReached = false;
    // update component parameters for each repeat
    StartTrialIns.keys = undefined;
    StartTrialIns.rt = undefined;
    _StartTrialIns_allKeys = [];
    sound1.isFinished = false;
    sound1.setValue('StartTrial1Voice.wav');
    sound1.setVolume(1.0);
    psychoJS.experiment.addData('StartInstruction.started', globalClock.getTime());
    StartInstructionMaxDuration = null
    // keep track of which components have finished
    StartInstructionComponents = [];
    StartInstructionComponents.push(StartTrial);
    StartInstructionComponents.push(StartTrialIns);
    StartInstructionComponents.push(StartTrialIns1);
    StartInstructionComponents.push(sound1);
    
    StartInstructionComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function StartInstructionRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'StartInstruction' ---
    // get current time
    t = StartInstructionClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *StartTrial* updates
    if (t >= 0.0 && StartTrial.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      StartTrial.tStart = t;  // (not accounting for frame time here)
      StartTrial.frameNStart = frameN;  // exact frame index
      
      StartTrial.setAutoDraw(true);
    }
    
    
    // if StartTrial is active this frame...
    if (StartTrial.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *StartTrialIns* updates
    if (t >= 53 && StartTrialIns.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      StartTrialIns.tStart = t;  // (not accounting for frame time here)
      StartTrialIns.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { StartTrialIns.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { StartTrialIns.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { StartTrialIns.clearEvents(); });
    }
    
    // if StartTrialIns is active this frame...
    if (StartTrialIns.status === PsychoJS.Status.STARTED) {
      let theseKeys = StartTrialIns.getKeys({
        keyList: typeof 'm' === 'string' ? ['m'] : 'm', 
        waitRelease: false
      });
      _StartTrialIns_allKeys = _StartTrialIns_allKeys.concat(theseKeys);
      if (_StartTrialIns_allKeys.length > 0) {
        StartTrialIns.keys = _StartTrialIns_allKeys[_StartTrialIns_allKeys.length - 1].name;  // just the last key pressed
        StartTrialIns.rt = _StartTrialIns_allKeys[_StartTrialIns_allKeys.length - 1].rt;
        StartTrialIns.duration = _StartTrialIns_allKeys[_StartTrialIns_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *StartTrialIns1* updates
    if (t >= 53 && StartTrialIns1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      StartTrialIns1.tStart = t;  // (not accounting for frame time here)
      StartTrialIns1.frameNStart = frameN;  // exact frame index
      
      StartTrialIns1.setAutoDraw(true);
    }
    
    
    // if StartTrialIns1 is active this frame...
    if (StartTrialIns1.status === PsychoJS.Status.STARTED) {
    }
    
    if (sound1.status === STARTED) {
        sound1.isPlaying = true;
        if (t >= (sound1.getDuration() + sound1.tStart)) {
            sound1.isFinished = true;
        }
    }
    // start/stop sound1
    if (t >= 0.0 && sound1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      sound1.tStart = t;  // (not accounting for frame time here)
      sound1.frameNStart = frameN;  // exact frame index
      
      psychoJS.window.callOnFlip(function(){ sound1.play(); });  // screen flip
      sound1.status = PsychoJS.Status.STARTED;
    }
    if (sound1.status === PsychoJS.Status.STARTED && Boolean(false) || sound1.isFinished) {
      // keep track of stop time/frame for later
      sound1.tStop = t;  // not accounting for scr refresh
      sound1.frameNStop = frameN;  // exact frame index
      // update status
      sound1.status = PsychoJS.Status.FINISHED;
      // stop playback
      sound1.stop();
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    StartInstructionComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function StartInstructionRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'StartInstruction' ---
    StartInstructionComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('StartInstruction.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(StartTrialIns.corr, level);
    }
    psychoJS.experiment.addData('StartTrialIns.keys', StartTrialIns.keys);
    if (typeof StartTrialIns.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('StartTrialIns.rt', StartTrialIns.rt);
        psychoJS.experiment.addData('StartTrialIns.duration', StartTrialIns.duration);
        routineTimer.reset();
        }
    
    StartTrialIns.stop();
    sound1.stop();  // ensure sound has stopped at end of Routine
    // the Routine "StartInstruction" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var fix1MaxDurationReached;
var fix1MaxDuration;
var fix1Components;
function fix1RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'fix1' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    fix1Clock.reset(routineTimer.getTime());
    routineTimer.add(1.250000);
    fix1MaxDurationReached = false;
    // update component parameters for each repeat
    Prime1.setText(prime1);
    psychoJS.experiment.addData('fix1.started', globalClock.getTime());
    fix1MaxDuration = null
    // keep track of which components have finished
    fix1Components = [];
    fix1Components.push(Fixcross1);
    fix1Components.push(Prime1);
    
    fix1Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function fix1RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'fix1' ---
    // get current time
    t = fix1Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *Fixcross1* updates
    if (t >= 0.0 && Fixcross1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Fixcross1.tStart = t;  // (not accounting for frame time here)
      Fixcross1.frameNStart = frameN;  // exact frame index
      
      Fixcross1.setAutoDraw(true);
    }
    
    
    // if Fixcross1 is active this frame...
    if (Fixcross1.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (Fixcross1.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      Fixcross1.tStop = t;  // not accounting for scr refresh
      Fixcross1.frameNStop = frameN;  // exact frame index
      // update status
      Fixcross1.status = PsychoJS.Status.FINISHED;
      Fixcross1.setAutoDraw(false);
    }
    
    
    // *Prime1* updates
    if (t >= 0.5 && Prime1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Prime1.tStart = t;  // (not accounting for frame time here)
      Prime1.frameNStart = frameN;  // exact frame index
      
      Prime1.setAutoDraw(true);
    }
    
    
    // if Prime1 is active this frame...
    if (Prime1.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.5 + 0.75 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (Prime1.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      Prime1.tStop = t;  // not accounting for scr refresh
      Prime1.frameNStop = frameN;  // exact frame index
      // update status
      Prime1.status = PsychoJS.Status.FINISHED;
      Prime1.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    fix1Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function fix1RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'fix1' ---
    fix1Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('fix1.stopped', globalClock.getTime());
    if (routineForceEnded) {
        routineTimer.reset();} else if (fix1MaxDurationReached) {
        fix1Clock.add(fix1MaxDuration);
    } else {
        fix1Clock.add(1.250000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var stimuli1MaxDurationReached;
var _Space1_allKeys;
var stimuli1MaxDuration;
var stimuli1Components;
function stimuli1RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'stimuli1' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    stimuli1Clock.reset();
    routineTimer.reset();
    stimuli1MaxDurationReached = false;
    // update component parameters for each repeat
    Stimuli1.setText(stimulus1);
    Space1.keys = undefined;
    Space1.rt = undefined;
    _Space1_allKeys = [];
    psychoJS.experiment.addData('stimuli1.started', globalClock.getTime());
    stimuli1MaxDuration = null
    // keep track of which components have finished
    stimuli1Components = [];
    stimuli1Components.push(Stimuli1);
    stimuli1Components.push(Next1);
    stimuli1Components.push(Space1);
    
    stimuli1Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function stimuli1RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'stimuli1' ---
    // get current time
    t = stimuli1Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *Stimuli1* updates
    if (t >= 0 && Stimuli1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Stimuli1.tStart = t;  // (not accounting for frame time here)
      Stimuli1.frameNStart = frameN;  // exact frame index
      
      Stimuli1.setAutoDraw(true);
    }
    
    
    // if Stimuli1 is active this frame...
    if (Stimuli1.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *Next1* updates
    if (t >= 0.0 && Next1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Next1.tStart = t;  // (not accounting for frame time here)
      Next1.frameNStart = frameN;  // exact frame index
      
      Next1.setAutoDraw(true);
    }
    
    
    // if Next1 is active this frame...
    if (Next1.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *Space1* updates
    if (t >= 0.0 && Space1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Space1.tStart = t;  // (not accounting for frame time here)
      Space1.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { Space1.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { Space1.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { Space1.clearEvents(); });
    }
    
    // if Space1 is active this frame...
    if (Space1.status === PsychoJS.Status.STARTED) {
      let theseKeys = Space1.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _Space1_allKeys = _Space1_allKeys.concat(theseKeys);
      if (_Space1_allKeys.length > 0) {
        Space1.keys = _Space1_allKeys[_Space1_allKeys.length - 1].name;  // just the last key pressed
        Space1.rt = _Space1_allKeys[_Space1_allKeys.length - 1].rt;
        Space1.duration = _Space1_allKeys[_Space1_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    stimuli1Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function stimuli1RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'stimuli1' ---
    stimuli1Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('stimuli1.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(Space1.corr, level);
    }
    psychoJS.experiment.addData('Space1.keys', Space1.keys);
    if (typeof Space1.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('Space1.rt', Space1.rt);
        psychoJS.experiment.addData('Space1.duration', Space1.duration);
        routineTimer.reset();
        }
    
    Space1.stop();
    // the Routine "stimuli1" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var answer1MaxDurationReached;
var _Answer1_allKeys;
var answer1MaxDuration;
var answer1Components;
function answer1RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'answer1' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    answer1Clock.reset();
    routineTimer.reset();
    answer1MaxDurationReached = false;
    // update component parameters for each repeat
    Answer1.keys = undefined;
    Answer1.rt = undefined;
    _Answer1_allKeys = [];
    psychoJS.experiment.addData('answer1.started', globalClock.getTime());
    answer1MaxDuration = null
    // keep track of which components have finished
    answer1Components = [];
    answer1Components.push(Question1);
    answer1Components.push(Answer1);
    
    answer1Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function answer1RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'answer1' ---
    // get current time
    t = answer1Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *Question1* updates
    if (t >= 0.0 && Question1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Question1.tStart = t;  // (not accounting for frame time here)
      Question1.frameNStart = frameN;  // exact frame index
      
      Question1.setAutoDraw(true);
    }
    
    
    // if Question1 is active this frame...
    if (Question1.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *Answer1* updates
    if (t >= 0.0 && Answer1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Answer1.tStart = t;  // (not accounting for frame time here)
      Answer1.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { Answer1.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { Answer1.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { Answer1.clearEvents(); });
    }
    
    // if Answer1 is active this frame...
    if (Answer1.status === PsychoJS.Status.STARTED) {
      let theseKeys = Answer1.getKeys({
        keyList: typeof ['left','right'] === 'string' ? [['left','right']] : ['left','right'], 
        waitRelease: false
      });
      _Answer1_allKeys = _Answer1_allKeys.concat(theseKeys);
      if (_Answer1_allKeys.length > 0) {
        Answer1.keys = _Answer1_allKeys[0].name;  // just the first key pressed
        Answer1.rt = _Answer1_allKeys[0].rt;
        Answer1.duration = _Answer1_allKeys[0].duration;
        // was this correct?
        if (Answer1.keys == corrans1) {
            Answer1.corr = 1;
        } else {
            Answer1.corr = 0;
        }
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    answer1Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function answer1RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'answer1' ---
    answer1Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('answer1.stopped', globalClock.getTime());
    // was no response the correct answer?!
    if (Answer1.keys === undefined) {
      if (['None','none',undefined].includes(corrans1)) {
         Answer1.corr = 1;  // correct non-response
      } else {
         Answer1.corr = 0;  // failed to respond (incorrectly)
      }
    }
    // store data for current loop
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(Answer1.corr, level);
    }
    psychoJS.experiment.addData('Answer1.keys', Answer1.keys);
    psychoJS.experiment.addData('Answer1.corr', Answer1.corr);
    if (typeof Answer1.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('Answer1.rt', Answer1.rt);
        psychoJS.experiment.addData('Answer1.duration', Answer1.duration);
        routineTimer.reset();
        }
    
    Answer1.stop();
    // the Routine "answer1" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var restMaxDurationReached;
var _StartTrial2_allKeys;
var restMaxDuration;
var restComponents;
function restRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'rest' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    restClock.reset();
    routineTimer.reset();
    restMaxDurationReached = false;
    // update component parameters for each repeat
    StartTrial2.keys = undefined;
    StartTrial2.rt = undefined;
    _StartTrial2_allKeys = [];
    psychoJS.experiment.addData('rest.started', globalClock.getTime());
    restMaxDuration = null
    // keep track of which components have finished
    restComponents = [];
    restComponents.push(Rest);
    restComponents.push(StartTrial2);
    restComponents.push(StartTrialIns2);
    
    restComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function restRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'rest' ---
    // get current time
    t = restClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *Rest* updates
    if (t >= 0.0 && Rest.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Rest.tStart = t;  // (not accounting for frame time here)
      Rest.frameNStart = frameN;  // exact frame index
      
      Rest.setAutoDraw(true);
    }
    
    
    // if Rest is active this frame...
    if (Rest.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *StartTrial2* updates
    if (t >= 5 && StartTrial2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      StartTrial2.tStart = t;  // (not accounting for frame time here)
      StartTrial2.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { StartTrial2.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { StartTrial2.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { StartTrial2.clearEvents(); });
    }
    
    // if StartTrial2 is active this frame...
    if (StartTrial2.status === PsychoJS.Status.STARTED) {
      let theseKeys = StartTrial2.getKeys({
        keyList: typeof 't' === 'string' ? ['t'] : 't', 
        waitRelease: false
      });
      _StartTrial2_allKeys = _StartTrial2_allKeys.concat(theseKeys);
      if (_StartTrial2_allKeys.length > 0) {
        StartTrial2.keys = _StartTrial2_allKeys[_StartTrial2_allKeys.length - 1].name;  // just the last key pressed
        StartTrial2.rt = _StartTrial2_allKeys[_StartTrial2_allKeys.length - 1].rt;
        StartTrial2.duration = _StartTrial2_allKeys[_StartTrial2_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *StartTrialIns2* updates
    if (t >= 5 && StartTrialIns2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      StartTrialIns2.tStart = t;  // (not accounting for frame time here)
      StartTrialIns2.frameNStart = frameN;  // exact frame index
      
      StartTrialIns2.setAutoDraw(true);
    }
    
    
    // if StartTrialIns2 is active this frame...
    if (StartTrialIns2.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    restComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function restRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'rest' ---
    restComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('rest.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(StartTrial2.corr, level);
    }
    psychoJS.experiment.addData('StartTrial2.keys', StartTrial2.keys);
    if (typeof StartTrial2.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('StartTrial2.rt', StartTrial2.rt);
        psychoJS.experiment.addData('StartTrial2.duration', StartTrial2.duration);
        routineTimer.reset();
        }
    
    StartTrial2.stop();
    // the Routine "rest" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var fix2MaxDurationReached;
var fix2MaxDuration;
var fix2Components;
function fix2RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'fix2' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    fix2Clock.reset(routineTimer.getTime());
    routineTimer.add(1.250000);
    fix2MaxDurationReached = false;
    // update component parameters for each repeat
    Prime2.setText(prime2);
    psychoJS.experiment.addData('fix2.started', globalClock.getTime());
    fix2MaxDuration = null
    // keep track of which components have finished
    fix2Components = [];
    fix2Components.push(Fix2);
    fix2Components.push(Prime2);
    
    fix2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function fix2RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'fix2' ---
    // get current time
    t = fix2Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *Fix2* updates
    if (t >= 0.0 && Fix2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Fix2.tStart = t;  // (not accounting for frame time here)
      Fix2.frameNStart = frameN;  // exact frame index
      
      Fix2.setAutoDraw(true);
    }
    
    
    // if Fix2 is active this frame...
    if (Fix2.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (Fix2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      Fix2.tStop = t;  // not accounting for scr refresh
      Fix2.frameNStop = frameN;  // exact frame index
      // update status
      Fix2.status = PsychoJS.Status.FINISHED;
      Fix2.setAutoDraw(false);
    }
    
    
    // *Prime2* updates
    if (t >= 0.5 && Prime2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Prime2.tStart = t;  // (not accounting for frame time here)
      Prime2.frameNStart = frameN;  // exact frame index
      
      Prime2.setAutoDraw(true);
    }
    
    
    // if Prime2 is active this frame...
    if (Prime2.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.5 + 0.75 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (Prime2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      Prime2.tStop = t;  // not accounting for scr refresh
      Prime2.frameNStop = frameN;  // exact frame index
      // update status
      Prime2.status = PsychoJS.Status.FINISHED;
      Prime2.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    fix2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function fix2RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'fix2' ---
    fix2Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('fix2.stopped', globalClock.getTime());
    if (routineForceEnded) {
        routineTimer.reset();} else if (fix2MaxDurationReached) {
        fix2Clock.add(fix2MaxDuration);
    } else {
        fix2Clock.add(1.250000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var stimulus2MaxDurationReached;
var _Space2_allKeys;
var stimulus2MaxDuration;
var stimulus2Components;
function stimulus2RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'stimulus2' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    stimulus2Clock.reset();
    routineTimer.reset();
    stimulus2MaxDurationReached = false;
    // update component parameters for each repeat
    Stimulus2.setText(stimulus2);
    Space2.keys = undefined;
    Space2.rt = undefined;
    _Space2_allKeys = [];
    psychoJS.experiment.addData('stimulus2.started', globalClock.getTime());
    stimulus2MaxDuration = null
    // keep track of which components have finished
    stimulus2Components = [];
    stimulus2Components.push(Stimulus2);
    stimulus2Components.push(Next2);
    stimulus2Components.push(Space2);
    
    stimulus2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function stimulus2RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'stimulus2' ---
    // get current time
    t = stimulus2Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *Stimulus2* updates
    if (t >= 0.0 && Stimulus2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Stimulus2.tStart = t;  // (not accounting for frame time here)
      Stimulus2.frameNStart = frameN;  // exact frame index
      
      Stimulus2.setAutoDraw(true);
    }
    
    
    // if Stimulus2 is active this frame...
    if (Stimulus2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *Next2* updates
    if (t >= 0.0 && Next2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Next2.tStart = t;  // (not accounting for frame time here)
      Next2.frameNStart = frameN;  // exact frame index
      
      Next2.setAutoDraw(true);
    }
    
    
    // if Next2 is active this frame...
    if (Next2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *Space2* updates
    if (t >= 0.0 && Space2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Space2.tStart = t;  // (not accounting for frame time here)
      Space2.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { Space2.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { Space2.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { Space2.clearEvents(); });
    }
    
    // if Space2 is active this frame...
    if (Space2.status === PsychoJS.Status.STARTED) {
      let theseKeys = Space2.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _Space2_allKeys = _Space2_allKeys.concat(theseKeys);
      if (_Space2_allKeys.length > 0) {
        Space2.keys = _Space2_allKeys[_Space2_allKeys.length - 1].name;  // just the last key pressed
        Space2.rt = _Space2_allKeys[_Space2_allKeys.length - 1].rt;
        Space2.duration = _Space2_allKeys[_Space2_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    stimulus2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function stimulus2RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'stimulus2' ---
    stimulus2Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('stimulus2.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(Space2.corr, level);
    }
    psychoJS.experiment.addData('Space2.keys', Space2.keys);
    if (typeof Space2.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('Space2.rt', Space2.rt);
        psychoJS.experiment.addData('Space2.duration', Space2.duration);
        routineTimer.reset();
        }
    
    Space2.stop();
    // the Routine "stimulus2" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var answer2MaxDurationReached;
var _Answer2_allKeys;
var answer2MaxDuration;
var answer2Components;
function answer2RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'answer2' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    answer2Clock.reset();
    routineTimer.reset();
    answer2MaxDurationReached = false;
    // update component parameters for each repeat
    Answer2.keys = undefined;
    Answer2.rt = undefined;
    _Answer2_allKeys = [];
    psychoJS.experiment.addData('answer2.started', globalClock.getTime());
    answer2MaxDuration = null
    // keep track of which components have finished
    answer2Components = [];
    answer2Components.push(Question2);
    answer2Components.push(Answer2);
    
    answer2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function answer2RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'answer2' ---
    // get current time
    t = answer2Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *Question2* updates
    if (t >= 0.0 && Question2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Question2.tStart = t;  // (not accounting for frame time here)
      Question2.frameNStart = frameN;  // exact frame index
      
      Question2.setAutoDraw(true);
    }
    
    
    // if Question2 is active this frame...
    if (Question2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *Answer2* updates
    if (t >= 0.0 && Answer2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Answer2.tStart = t;  // (not accounting for frame time here)
      Answer2.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { Answer2.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { Answer2.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { Answer2.clearEvents(); });
    }
    
    // if Answer2 is active this frame...
    if (Answer2.status === PsychoJS.Status.STARTED) {
      let theseKeys = Answer2.getKeys({
        keyList: typeof ['left','right'] === 'string' ? [['left','right']] : ['left','right'], 
        waitRelease: false
      });
      _Answer2_allKeys = _Answer2_allKeys.concat(theseKeys);
      if (_Answer2_allKeys.length > 0) {
        Answer2.keys = _Answer2_allKeys[0].name;  // just the first key pressed
        Answer2.rt = _Answer2_allKeys[0].rt;
        Answer2.duration = _Answer2_allKeys[0].duration;
        // was this correct?
        if (Answer2.keys == corrans2) {
            Answer2.corr = 1;
        } else {
            Answer2.corr = 0;
        }
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    answer2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function answer2RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'answer2' ---
    answer2Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('answer2.stopped', globalClock.getTime());
    // was no response the correct answer?!
    if (Answer2.keys === undefined) {
      if (['None','none',undefined].includes(corrans2)) {
         Answer2.corr = 1;  // correct non-response
      } else {
         Answer2.corr = 0;  // failed to respond (incorrectly)
      }
    }
    // store data for current loop
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(Answer2.corr, level);
    }
    psychoJS.experiment.addData('Answer2.keys', Answer2.keys);
    psychoJS.experiment.addData('Answer2.corr', Answer2.corr);
    if (typeof Answer2.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('Answer2.rt', Answer2.rt);
        psychoJS.experiment.addData('Answer2.duration', Answer2.duration);
        routineTimer.reset();
        }
    
    Answer2.stop();
    // the Routine "answer2" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var EndMaxDurationReached;
var EndMaxDuration;
var EndComponents;
function EndRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'End' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    EndClock.reset();
    routineTimer.reset();
    EndMaxDurationReached = false;
    // update component parameters for each repeat
    // Disable downloading results to browser
    psychoJS._saveResults = 0;
    
    // Generate filename for results
    let filename = psychoJS._experiment._experimentName + '_' + psychoJS._experiment._datetime + '.csv';
    
    // Extract data object from experiment
    let dataObj = psychoJS._experiment._trialsData;
    
    // Convert data object to CSV
    let data = [Object.keys(dataObj[0])].concat(dataObj).map(it => {
        return Object.values(it).toString();
    }).join('\n');
    
    // Send data to OSF via DataPipe
    console.log('Saving data...');
    fetch('https://pipe.jspsych.org/api/data', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Accept: '*/*',
        },
        body: JSON.stringify({
            experimentID: 'j8SbWj3G2vW7', // UPDATE WITH YOUR DATAPIPE EXPERIMENT ID
            filename: filename,
            data: data,
        }),
    })
    .then(response => response.json())
    .then(result => {
        // Log response and force experiment end
        console.log(result);
        quitPsychoJS();
    })
    .catch(err => {
        // Handle network or server errors
        console.error('Failed to save data:', err);
    });
    psychoJS.experiment.addData('End.started', globalClock.getTime());
    EndMaxDuration = 3
    // keep track of which components have finished
    EndComponents = [];
    EndComponents.push(Exit);
    
    EndComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function EndRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'End' ---
    // get current time
    t = EndClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // is it time to end the Routine? (based on local clock)
    if (t > EndMaxDuration) {
        EndMaxDurationReached = true
        continueRoutine = false
    }
    
    // *Exit* updates
    if (t >= 0.0 && Exit.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Exit.tStart = t;  // (not accounting for frame time here)
      Exit.frameNStart = frameN;  // exact frame index
      
      Exit.setAutoDraw(true);
    }
    
    
    // if Exit is active this frame...
    if (Exit.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    EndComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function EndRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'End' ---
    EndComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('End.stopped', globalClock.getTime());
    // the Routine "End" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


function importConditions(currentLoop) {
  return async function () {
    psychoJS.importAttributes(currentLoop.getCurrentTrial());
    return Scheduler.Event.NEXT;
    };
}


async function quitPsychoJS(message, isCompleted) {
  // Check for and save orphaned data
  if (psychoJS.experiment.isEntryEmpty()) {
    psychoJS.experiment.nextEntry();
  }
  psychoJS.window.close();
  psychoJS.quit({message: message, isCompleted: isCompleted});
  
  return Scheduler.Event.QUIT;
}
