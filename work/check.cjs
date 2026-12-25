const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),zlib=require('zlib');
function historical(path,version){
 return fs.existsSync(path) ? fs.readFileSync(path,'utf8') :
  zlib.gunzipSync(fs.readFileSync(`work/fixtures/${version}.html.gz`)).toString('utf8');
}
const html=fs.readFileSync('index.html','utf8');
const previousHtml=historical('work/index-before-2.17.0.html','biology-850');
const old=fs.readFileSync('work/somatologie-base-1.12.0.html','utf8');
const script=h=>h.match(/<script>([\s\S]*?)<\/script>/)[1];
// Minimal DOM adapter runs the actual application/controller without a browser.
class Element{
 constructor(tag='div'){this.tagName=tag;this.hidden=false;this.disabled=false;this.checked=false;this.children=[];this.style={};this.dataset={};this.attributes={};this.events={};this.textContent='';this._html='';this.className='';this.classList={add:(...c)=>{this.className+=' '+c.join(' ')}};}
 set innerHTML(v){this._html=v;this.children=[];}get innerHTML(){return this._html;}
 setAttribute(k,v){this.attributes[k]=String(v);}getAttribute(k){return this.attributes[k]??null;}
 addEventListener(k,fn){this.events[k]=fn;}append(...children){this.children.push(...children);}replaceChildren(...children){this.children=children;}
 focus(){}scrollIntoView(){}
}
function app(source,storage=new Map(),blocked=false){
 const ids=new Map();for(const m of source.matchAll(/id="([^"]+)"/g))ids.set(m[1],new Element());
 const offline=new Element();let confirmMessage='';
 const doc={hidden:false,title:'',getElementById:id=>{if(!ids.has(id))throw Error('Missing ID '+id);return ids.get(id)},querySelector:s=>{assert.equal(s,'.offline');return offline},createElement:t=>new Element(t),createTextNode:text=>({textContent:text}),addEventListener(){}};
 ids.get('subjectSources')&&(ids.get('subjectSources').innerHTML=source.match(/<details class="sources" id="subjectSources">([\s\S]*?)<\/details>/)[1]);
 const context=vm.createContext({document:doc,localStorage:{getItem:k=>{if(blocked)throw Error('blocked');return storage.get(k)||null},setItem:(k,v)=>{if(blocked)throw Error('blocked');storage.set(k,v)},removeItem:k=>storage.delete(k)},window:{scrollTo(){},matchMedia(){return{matches:true}}},confirm:t=>{confirmMessage=t;return true},setInterval(){return 1},console,Date,Map,Set,Intl});
 vm.runInContext(script(source),context);
 return {run:code=>vm.runInContext(code,context),storage,ids,read:code=>JSON.parse(JSON.stringify(vm.runInContext(code,context))),confirmMessage:()=>confirmMessage};
}
const originalQuestions=vm.runInNewContext(script(old).split('const $ =')[0]+';JSON.stringify(QUESTIONS)');
const SUBJECTS_OLD="(()=>{const b=backupProgress().subjects;for(const id of ['machova','prehled']){const m=b[id];if(m&&activeSubject!==id&&m.session===null&&!Object.keys(m.progress||{}).length)delete b[id];}return b;})()";
let a=app(html);
assert.equal(a.run('JSON.stringify(SOMATOLOGY_QUESTIONS)'),originalQuestions);
assert.equal(a.run('SOMATOLOGY_QUESTIONS.length'),630);
assert.equal(a.run('BIOLOGY_QUESTIONS.length'),900);
assert.ok(!/Markét|James/.test(html));
assert.ok(html.includes('Studijní kvízy'));
const bio=[...JSON.parse(fs.readFileSync('work/biology-001-050.json','utf8')),...JSON.parse(fs.readFileSync('work/biology-051-100.json','utf8')),...JSON.parse(fs.readFileSync('work/biology-101-150.json','utf8')),...JSON.parse(fs.readFileSync('work/biology-151-200.json','utf8')),...JSON.parse(fs.readFileSync('work/biology-201-250.json','utf8')),...JSON.parse(fs.readFileSync('work/biology-251-300.json','utf8')),...JSON.parse(fs.readFileSync('work/biology-301-350.json','utf8')),...JSON.parse(fs.readFileSync('work/biology-351-400.json','utf8')),...JSON.parse(fs.readFileSync('work/biology-401-450.json','utf8')),...JSON.parse(fs.readFileSync('work/biology-451-500.json','utf8')),...JSON.parse(fs.readFileSync('work/biology-501-550.json','utf8')),...JSON.parse(fs.readFileSync('work/biology-551-600.json','utf8')),...JSON.parse(fs.readFileSync('work/biology-601-650.json','utf8')),...JSON.parse(fs.readFileSync('work/biology-651-700.json','utf8')),...JSON.parse(fs.readFileSync('work/biology-701-750.json','utf8')),...JSON.parse(fs.readFileSync('work/biology-751-800.json','utf8')),...JSON.parse(fs.readFileSync('work/biology-801-850.json','utf8')),...JSON.parse(fs.readFileSync('work/biology-851-900.json','utf8'))];
assert.equal(new Set(bio.map(q=>q.question)).size,900);
bio.forEach((q,i)=>{assert.equal(q.id,i+1);assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);assert.ok(q.answer>=0&&q.answer<4);assert.equal(q.paragraphs.length,3);assert.ok(q.memory&&q.sourcePages);});
// Upgrade the existing 850-question biology version without changing content or progress.
const previous=app(previousHtml);previous.run("switchSubject('biologie');start('all');choose(0);nextQuestion();$('guess').checked=true;choose(1);nextQuestion();applyReview(50,true,false);save()");
const biologyBefore=previous.storage.get('biologie-learning-v2');
const upgraded=app(html,previous.storage);
assert.equal(upgraded.run('BANK_SIZE'),900);
assert.equal(upgraded.storage.get('biologie-learning-v2'),biologyBefore);
assert.equal(upgraded.run('data.session.target'),850);
assert.equal(upgraded.run('JSON.stringify(BIOLOGY_QUESTIONS.slice(0,850))'),previous.run('JSON.stringify(BIOLOGY_QUESTIONS)'));
// The earlier deployed 50-question release remains a supported upgrade path.
const earlier=app(historical('work/index-before-2.1.0.html','biology-50'));
earlier.run("switchSubject('biologie');start('all');choose(0);nextQuestion();save()");
const earlierRaw=earlier.storage.get('biologie-learning-v2');
const earlierUpgraded=app(html,earlier.storage);
assert.equal(earlierUpgraded.storage.get('biologie-learning-v2'),earlierRaw);
assert.equal(earlierUpgraded.run('data.session.target'),50);
// The historical 400-question release must also retain its progress and original session target.
const delivered400=app(historical('work/index-before-2.8.0.html','biology-400'));
delivered400.run("switchSubject('biologie');start('all');choose(0);nextQuestion();save()");
const delivered400Raw=delivered400.storage.get('biologie-learning-v2');
const delivered400Upgraded=app(html,delivered400.storage);
assert.equal(delivered400Upgraded.storage.get('biologie-learning-v2'),delivered400Raw);
assert.equal(delivered400Upgraded.run('data.session.target'),400);
assert.equal(delivered400Upgraded.run('JSON.stringify(BIOLOGY_QUESTIONS.slice(0,400))'),delivered400.run('JSON.stringify(BIOLOGY_QUESTIONS)'));
// Retain direct upgrade support from the delivered release preceding the two latest batches.
const deliveredEarlier=app(historical('work/index-before-2.10.0.html','biology-500'));
const deliveredEarlierSize=deliveredEarlier.run('BIOLOGY_QUESTIONS.length');
deliveredEarlier.run("switchSubject('biologie');start('all');choose(0);nextQuestion();save()");
const deliveredEarlierRaw=deliveredEarlier.storage.get('biologie-learning-v2');
const deliveredEarlierUpgrade=app(html,deliveredEarlier.storage);
assert.equal(deliveredEarlierUpgrade.storage.get('biologie-learning-v2'),deliveredEarlierRaw);
assert.equal(deliveredEarlierUpgrade.run('data.session.target'),deliveredEarlierSize);
assert.equal(deliveredEarlierUpgrade.run(`JSON.stringify(BIOLOGY_QUESTIONS.slice(0,${deliveredEarlierSize}))`),deliveredEarlier.run('JSON.stringify(BIOLOGY_QUESTIONS)'));
// Complete the old 850-question round after expansion; new questions wait for a new round.
const oldRoundIds=new Set(upgraded.read('data.session.attempts').map(a=>a.id));
while(upgraded.run('!data.session.completed')){
 const id=upgraded.run('data.session.currentId');assert.ok(id<=850);
 if(upgraded.run('data.session.currentAnswer===null')){assert.ok(!oldRoundIds.has(id));oldRoundIds.add(id);upgraded.run('choose((q=>Array.isArray(q.answers)?16+maskOf(q.answers):q.answer)(byId.get(data.session.currentId)))');}
 upgraded.run('nextQuestion()');
}
assert.equal(oldRoundIds.size,850);
// Real old controller creates an interrupted round with mixed results and a guess.
const oldApp=app(old);oldApp.run("start('all');choose(0);nextQuestion();$('guess').checked=true;choose(1);nextQuestion();applyReview(630,true,false)");
const oldRaw=oldApp.storage.get('somatologie-learning-v2');
a=app(html,oldApp.storage);
assert.equal(a.storage.get('somatologie-learning-v2'),oldRaw);
assert.equal(a.run("$('recoveryNotice').hidden"),true);
const somato=a.read('data');
a.run("switchSubject('biologie');start('all')");
assert.equal(a.run('BANK_SIZE'),900);assert.equal(a.run('STORAGE_KEY'),'biologie-learning-v2');
assert.equal(a.run('summary().seen'),0);assert.equal(a.run('data.session.target'),900);
const firstBio=a.run('data.session.currentId');
a.run("$('guess').checked=true;choose((q=>Array.isArray(q.answers)?16+maskOf(q.answers):q.answer)(byId.get(data.session.currentId)))");
assert.equal(a.run('progress(data.session.currentId).lastResult'),'guess');
const bioSaved=a.read('data');a.run("switchSubject('somatologie')");assert.deepEqual(a.read('data'),somato);
a.run("switchSubject('biologie')");assert.deepEqual(a.read('data'),bioSaved);
assert.ok(!a.ids.get('resume').hidden);
a.run('renderQuestion()');assert.equal(a.run('data.session.currentId'),firstBio);assert.equal(a.run("$('next').disabled"),false);
// Reload selects biology and preserves both interrupted rounds.
a=app(html,a.storage);assert.equal(a.run('activeSubject'),'biologie');assert.deepEqual(a.read('data'),bioSaved);
// Complete every biology question once; mixed correct/wrong choices and duplicate click protection.
let counts={correct:1,wrong:0};const visited=new Set([firstBio]);
a.run('nextQuestion()');
while(a.run('!data.session.completed')){
 const id=a.run('data.session.currentId');assert.ok(!visited.has(id));visited.add(id);
 const good=visited.size%5!==0;const index=a.run('byId.get(data.session.currentId).answer');
 a.run(`choose(${good?index:(index+1)%4})`);counts[good?'correct':'wrong']++;
 const turns=a.run('data.turn');a.run('choose(0)');assert.equal(a.run('data.turn'),turns);
 const buttons=a.ids.get('answers').children;assert.ok(buttons[index].className.includes('correct'));assert.ok(buttons.every(b=>b.disabled));
 assert.equal(a.ids.get('explanation').children.length,5);
 a.run('nextQuestion()');
}
assert.equal(visited.size,900);assert.equal(a.run('score().correct'),counts.correct);assert.equal(a.run('summary().seen'),900);assert.equal(a.run('summary().weak'),counts.wrong+1);
assert.equal(a.storage.get('somatologie-learning-v2'),oldRaw);
// Reset cannot erase the other subject.
a.ids.get('reset').events.click();assert.ok(a.confirmMessage().includes('Biologie'));assert.equal(a.run('summary().seen'),0);assert.equal(a.storage.get('somatologie-learning-v2'),oldRaw);
a.run("switchSubject('somatologie')");assert.deepEqual(a.read('data'),somato);
// Legacy migration must never seed the biology subject.
const legacy=new Map([['somatologie-first10-v1',JSON.stringify({version:1,answers:{1:0}})],['market-quiz-subject','biologie']]);
const migrated=app(html,legacy);assert.equal(migrated.run('summary().seen'),0);migrated.run("switchSubject('somatologie')");assert.equal(migrated.run('summary().seen'),1);
// Corrupt subject data is isolated; unavailable storage keeps a functioning in-memory quiz.
const corrupt=new Map([['biologie-learning-v2','broken'],['market-quiz-subject','biologie'],['somatologie-learning-v2',oldRaw]]);
const repaired=app(html,corrupt);assert.equal(repaired.run('summary().seen'),0);assert.equal(corrupt.get('somatologie-learning-v2'),oldRaw);
const unavailable=app(html,new Map(),true);unavailable.run("switchSubject('biologie');start('smart');choose(0)");assert.equal(unavailable.run('data.turn'),1);assert.equal(unavailable.run('storageOK'),false);
// Subject tabs support left/right and preserve independent state.
const keyboard=app(html);keyboard.ids.get('tab-somatologie').events.keydown({key:'ArrowRight',preventDefault(){}});assert.equal(keyboard.run('activeSubject'),'biologie');
const full=app(html);full.run("start('all')");const originalVisited=new Set();
while(full.run('!data.session.completed')){const id=full.run('data.session.currentId');assert.ok(!originalVisited.has(id));originalVisited.add(id);full.run('choose((q=>Array.isArray(q.answers)?16+maskOf(q.answers):q.answer)(byId.get(data.session.currentId)));nextQuestion()');}
assert.equal(originalVisited.size,630);assert.equal(full.run('score().correct'),630);
const smart=app(html);smart.run("switchSubject('biologie');start('smart');choose((byId.get(data.session.currentId).answer+1)%4)");
const failed=smart.run('data.session.currentId');assert.equal(smart.run('summary().weak'),1);
smart.run('nextQuestion()');assert.notEqual(smart.run('data.session.currentId'),failed);
smart.run(`applyReview(${failed},true,true)`);assert.equal(smart.run(`progress(${failed}).level`),0);
smart.run(`applyReview(${failed},true,false,Date.now()+86400000)`);assert.equal(smart.run(`progress(${failed}).level`),1);
const invalid=app(html,new Map([['market-quiz-subject','__proto__']]));assert.equal(invalid.run('activeSubject'),'somatologie');
const baseline=app(historical('outputs/biologie-somatologie-v2.17.0/index.html','biology-900'));
assert.deepEqual(a.read('BIOLOGY_QUESTIONS'),baseline.read('BIOLOGY_QUESTIONS'));
const school=app(html);
school.run("start('smart');choose(0);switchSubject('biologie');start('all');choose(1);switchSubject('budejovice');start('all')");
const savedOthers=['somatologie','biologie'].map(id=>school.storage.get(id+'-learning-v2'));
const bank=school.read('QUESTIONS');
assert.ok(bank.length>=683);
const expandedExplanations = new Set([31,95,103,107,109,113,114,119,130,173,445,599,654]);
for (const [version,size] of [['2.18.0',50],['2.19.0',100],['2.20.0',150],['2.21.0',200],['2.22.0',250],['2.23.0',300],['2.24.0',350],['2.25.0',400],['2.26.0',450],['2.27.0',500],['2.28.0',550],['2.29.0',600],['2.30.0',608],['2.31.0',612],['2.32.0',620],['2.33.0',628],['2.34.0',635],['2.35.0',647],['2.36.0',654],['2.37.0',660],['2.38.0',683]]) {
 const lastRelease=app(historical(`outputs/studijni-kvizy-v${version}/index.html`,version));
 lastRelease.run("switchSubject('budejovice');start('all');choose(0);nextQuestion();save()");
 const previousBank=lastRelease.read('QUESTIONS');
 for(const [index,previous] of previousBank.entries()){
  const current=bank[index];
  if(expandedExplanations.has(current.id)){
   assert.deepEqual(current.paragraphs.slice(0,previous.paragraphs.length),previous.paragraphs);
   assert.deepEqual({...current,paragraphs:previous.paragraphs},previous);
  }else{
   assert.deepEqual(current,previous);
  }
 }
 const beforeExpansion=lastRelease.read('data');
 const expanded=app(html,lastRelease.storage);
 assert.deepEqual(expanded.read('data'),beforeExpansion);
 assert.equal(expanded.run('data.session.target'),size);
 while(!expanded.run('data.session.completed')){
  assert.ok(expanded.run('data.session.currentId')<=size);
  expanded.run('choose(0);nextQuestion()');
 }
 assert.equal(expanded.run('data.session.attempts.length'),size);
}
assert.equal(new Set(bank.map(q=>q.question)).size,bank.length);
for(const [i,q] of bank.entries()){
 assert.equal(q.id,i+1);assert.equal(new Set(q.options).size,4);assert.equal(q.options.length,4);
 assert.ok(q.title===q.options[q.answer] && q.memory && q.paragraphs.length && q.bookRef);
}
school.run('choose((byId.get(data.session.currentId).answer+1)%4);nextQuestion()');
const savedRound=school.read('data.session');
school.run("switchSubject('biologie');switchSubject('budejovice')");
assert.deepEqual(school.read('data.session'),savedRound);
const resumed=app(html,school.storage);
assert.deepEqual(resumed.read('data.session'),savedRound);
while(!resumed.run('data.session.completed'))resumed.run('choose((q=>Array.isArray(q.answers)?16+maskOf(q.answers):q.answer)(byId.get(data.session.currentId)));nextQuestion()');
assert.equal(resumed.run('score().correct'),bank.length-1);
resumed.run("start('weak')");assert.equal(resumed.run('data.session.target'),1);
resumed.ids.get('reset').events.click();
assert.equal(resumed.run('summary().seen'),0);
assert.deepEqual(['somatologie','biologie'].map(id=>school.storage.get(id+'-learning-v2')),savedOthers);
const topical=app(html);
topical.run("switchSubject('budejovice');start('all');choose(0);nextQuestion()");
const oldSchoolRound=topical.read('data.session');
const topics=topical.read('SCHOOL_TOPICS');
assert.deepEqual(Object.values(topics).flatMap(topic=>topic.ids).sort((a,b)=>a-b),bank.map(question=>question.id));
function pickTopic(app,key){
 const picker=app.ids.get('schoolSection');
 picker.value=key;
 picker.events.change();
}
for(const [key,topic] of Object.entries(topics)){
 pickTopic(topical,key);
 topical.run("start('all')");
 assert.deepEqual(topical.read('[data.session.currentId,...data.session.queue]').sort((a,b)=>a-b),topic.ids);
}
pickTopic(topical,'physics');
topical.run('choose((q=>Array.isArray(q.answers)?16+maskOf(q.answers):q.answer)(byId.get(data.session.currentId)));nextQuestion()');
const physicsRound=topical.read('data.session');
const reloadedTopic=app(html,topical.storage);
assert.equal(reloadedTopic.run('schoolSection'),'physics');
assert.deepEqual(reloadedTopic.read('data.session'),physicsRound);
assert.equal(reloadedTopic.ids.get('reset').hidden,true);
pickTopic(reloadedTopic,'all');
assert.deepEqual(reloadedTopic.read('data.session'),oldSchoolRound);
assert.equal(reloadedTopic.run('data.turn'),2);
reloadedTopic.ids.get('reset').events.click();
pickTopic(reloadedTopic,'physics');
assert.equal(reloadedTopic.run('data.session'),null);
assert.equal(reloadedTopic.run('summary().seen'),0);
const result={status:'PASS',unchangedSomatology:630,unchangedOriginalBiology:900,school:bank.length,schoolTopics:Object.fromEntries(Object.values(topics).map(topic=>[topic.name,topic.ids.length])),biology:900,personalNameRemoved:true,somatologyQuestionsExercised:originalVisited.size,biologyQuestionsExercised:visited.size,oldBiologyProgressExactMatch:true,oldProgressExactMatch:true,independentSessions:true,reload:true,isolatedReset:true,legacyMigration:true,corruptStorage:true,blockedStorage:true,keyboardTabs:true,smartReview:true,invalidSubjectRecovery:true,method:'Actual application JavaScript with minimal DOM adapter; no browser visual verification'};
const sourceDevice=app(historical('outputs/studijni-kvizy-v2.38.0/index.html','2.38.0'));
sourceDevice.run("start('all');choose((byId.get(data.session.currentId).answer+1)%4);nextQuestion();switchSubject('biologie');start('smart');choose((q=>Array.isArray(q.answers)?16+maskOf(q.answers):q.answer)(byId.get(data.session.currentId)));switchSubject('budejovice');start('all');choose((q=>Array.isArray(q.answers)?16+maskOf(q.answers):q.answer)(byId.get(data.session.currentId)))");
pickTopic(sourceDevice,'physics');
sourceDevice.run("start('all');$('guess').checked=true;choose((q=>Array.isArray(q.answers)?16+maskOf(q.answers):q.answer)(byId.get(data.session.currentId)))");
const exported=app(html,sourceDevice.storage).read('backupProgress()');
assert.equal(exported.subjects.somatologie.session.attempts[0].good,false);
assert.equal(exported.subjects.budejovice.sections.physics.attempts[0].guessed,true);
const destination=app(html);
assert.ok(destination.run(`restoreProgress(${JSON.stringify(exported)})`));
const reload=app(html,destination.storage);
assert.deepEqual(reload.read('backupProgress().subjects'),exported.subjects);
assert.equal(reload.run('activeSubject'),exported.activeSubject);
assert.equal(reload.run('schoolSection'),exported.schoolSection);
const beforeInvalid=new Map(reload.storage);
exported.subjects.budejovice.sections.physics.queue.push(-1);
assert.equal(reload.run(`restoreProgress(${JSON.stringify(exported)})`),false);
assert.deepEqual(reload.storage,beforeInvalid);
assert.equal(migrated.read('backupProgress().subjects.somatologie.turn'),1);
result.progressBackupRoundTrip=true;
// New LF MU bank: each subject has its own resumable round; statistics are shared in the bank.
const muniFiles=fs.readdirSync('work').filter(f=>/^muni-\d{3}-\d{3}\.json$/.test(f)).sort();
const muniFileBank=muniFiles.flatMap(f=>JSON.parse(fs.readFileSync('work/'+f,'utf8')));
const muni=app(html);
muni.run("switchSubject('muni');start('all');choose((q=>Array.isArray(q.answers)?16+maskOf(q.answers):q.answer)(byId.get(data.session.currentId)));nextQuestion()");
assert.equal(muni.run('BANK_SIZE'),muniFileBank.length);
const muniAll=muni.read('data.session');
const muniTopics=muni.read('MUNI_TOPICS');
assert.deepEqual(Object.values(muniTopics).map(t=>t.ids.length),['Fyzika','Chemie','Biologie'].map(n=>muniFileBank.filter(q=>q.subject===n).length));
for(const [key,topic] of Object.entries(muniTopics)){
 const picker=muni.ids.get('muniSection');picker.value=key;picker.events.change();
 muni.run("start('all')");
 assert.deepEqual(muni.read('[data.session.currentId,...data.session.queue]').sort((a,b)=>a-b),topic.ids);
 muni.run('choose((q=>Array.isArray(q.answers)?16+maskOf(q.answers):q.answer)(byId.get(data.session.currentId)));nextQuestion()');
}
const muniBackup=muni.read('backupProgress()');
const muniReload=app(html,muni.storage);
assert.equal(muniReload.run('muniSection'),'biology');
assert.deepEqual(muniReload.read('backupProgress().subjects'),muniBackup.subjects);
assert.ok(muniReload.run(`restoreProgress(${JSON.stringify(muniBackup)})`));
muniReload.ids.get('muniSection').value='all';muniReload.ids.get('muniSection').events.change();
assert.deepEqual(muniReload.read('data.session'),muniAll);
const legacyBackup=JSON.parse(JSON.stringify(muniBackup));
delete legacyBackup.subjects.muni;delete legacyBackup.muniSection;
legacyBackup.activeSubject='budejovice';
legacyBackup.subjects.budejovice=exported.subjects.budejovice;
legacyBackup.subjects.budejovice.sections.physics.queue.pop();
assert.ok(muniReload.run(`restoreProgress(${JSON.stringify(legacyBackup)})`));
assert.deepEqual(muniReload.read('backupProgress().subjects.budejovice'),legacyBackup.subjects.budejovice);
const muniBank=muni.read('MUNI_QUESTIONS');
assert.deepEqual(muniBank,muniFileBank);
assert.equal(new Set(muniBank.map(q=>q.question)).size,muniBank.length);
muniBank.forEach((q,i)=>{assert.equal(q.id,i+1);assert.equal(new Set(q.options).size,4);assert.equal(q.answer===4?'Žádná odpověď není správná':q.options[q.answer],q.title);assert.ok(q.subject&&q.sourceItem&&q.bookRef&&q.paragraphs[0]);});
result.muniQuestions=muniBank.length;result.muniSectionsAndLegacyBackup=true;
const pickMuni=(app,key)=>{const picker=app.ids.get('muniSection');picker.value=key;picker.events.change();};
// Upgrade from the 50-question LF MU release: same first 50 questions, saved answers, tips and open rounds survive.
const muni50=app(historical('outputs/studijni-kvizy-v2.40.0/index.html','2.40.0'));
muni50.run("switchSubject('muni');start('all');choose((byId.get(data.session.currentId).answer+1)%4);nextQuestion();$('guess').checked=true;choose((q=>Array.isArray(q.answers)?16+maskOf(q.answers):q.answer)(byId.get(data.session.currentId)));nextQuestion()");
pickMuni(muni50,'physics');
muni50.run("start('all');choose((q=>Array.isArray(q.answers)?16+maskOf(q.answers):q.answer)(byId.get(data.session.currentId)));nextQuestion()");
pickMuni(muni50,'all');
const muni50Bank=muni50.read('MUNI_QUESTIONS');
assert.equal(muni50Bank.length,50);
assert.deepEqual(muniBank.slice(0,50),muni50Bank);
const muni50Backup=muni50.read('backupProgress()');
const muniUpgraded=app(html,muni50.storage);
muniUpgraded.run("switchSubject('muni')");
assert.equal(muniUpgraded.run('BANK_SIZE'),muniBank.length);
assert.deepEqual(muniUpgraded.read('backupProgress().subjects.muni'),muni50Backup.subjects.muni);
assert.equal(muni50Backup.subjects.muni.session.attempts.filter(a=>a.good===false).length,1);
assert.equal(muni50Backup.subjects.muni.session.attempts.filter(a=>a.guessed).length,1);
pickMuni(muniUpgraded,'physics');
assert.deepEqual(muniUpgraded.read('data.session'),muni50Backup.subjects.muni.sections.physics);
const muniRestored=app(html);
assert.ok(muniRestored.run(`restoreProgress(${JSON.stringify(muni50Backup)})`));
assert.deepEqual(app(html,muniRestored.storage).read('backupProgress().subjects.muni'),muni50Backup.subjects.muni);
result.muniUpgradeFrom50=true;

// Univerzita Karlova: fifth subject with its own key, sections and backup; v2.43.0 progress and backups stay intact.
const ukBank=fs.readdirSync('work').filter(f=>/^uk-\d{3,4}-\d{3,4}\.json$/.test(f)).sort((a,b)=>parseInt(a.slice(3))-parseInt(b.slice(3))).flatMap(f=>JSON.parse(fs.readFileSync('work/'+f,'utf8')));
const ukApp=app(html);
assert.deepEqual(ukApp.read('UK_QUESTIONS'),ukBank);
assert.equal(new Set(ukBank.map(q=>q.question)).size,ukBank.length);
ukBank.forEach((q,i)=>{assert.equal(q.id,i+1);assert.equal(new Set(q.options).size,4);if(q.answers){assert.ok(Array.isArray(q.answers)&&q.answers.every(x=>x>=0&&x<4)&&new Set(q.answers).size===q.answers.length&&q.answers.join()===[...q.answers].sort().join());}else assert.equal(q.options[q.answer],q.title);assert.ok(q.subject&&q.sourceItem&&q.sourcePages&&q.bookRef&&q.paragraphs[0]&&q.memory);});
assert.deepEqual(ukApp.read('subjectIds'),['somatologie','biologie','budejovice','muni','uk','machova','prehled']);
assert.equal(ukApp.run("SUBJECTS.uk.key"),'uk-learning-v2');
assert.equal(new Set(ukApp.read('Object.values(SUBJECTS).map(s=>s.key)')).size,7);
const ukTopicData=ukApp.read('UK_TOPICS');
assert.deepEqual(Object.values(ukTopicData).map(t=>t.ids.length),['Fyzika','Chemie','Biologie'].map(n=>ukBank.filter(q=>q.subject===n).length));
const pickUk=(a,key)=>{const picker=a.ids.get('ukSection');picker.value=key;picker.events.change();};
ukApp.run("switchSubject('uk');start('all');choose((byId.get(data.session.currentId).answer+1)%4);nextQuestion();$('guess').checked=true;choose((q=>Array.isArray(q.answers)?16+maskOf(q.answers):q.answer)(byId.get(data.session.currentId)));nextQuestion()");
assert.equal(ukApp.run('BANK_SIZE'),ukBank.length);
const ukAll=ukApp.read('data.session');
for(const [key,topic] of Object.entries(ukTopicData)){
 pickUk(ukApp,key);ukApp.run("start('all')");
 assert.deepEqual(ukApp.read('[data.session.currentId,...data.session.queue]').sort((a,b)=>a-b),topic.ids);
 ukApp.run('choose((q=>Array.isArray(q.answers)?16+maskOf(q.answers):q.answer)(byId.get(data.session.currentId)));nextQuestion()');
}
assert.ok(ukApp.storage.has('uk-learning-v2'));
assert.equal(ukApp.storage.get('uk-section'),'biology');
const ukBackup=ukApp.read('backupProgress()');
assert.equal(ukBackup.ukSection,'biology');
assert.equal(ukBackup.subjects.uk.session.attempts.filter(a=>a.good===false).length,1);
assert.equal(ukBackup.subjects.uk.session.attempts.filter(a=>a.guessed).length,1);
assert.deepEqual(Object.keys(ukBackup.subjects.uk.sections).sort(),['biology','chemistry','physics']);
// Reload keeps the selected section and every round.
const ukReload=app(html,ukApp.storage);
assert.equal(ukReload.run('activeSubject'),'uk');
assert.equal(ukReload.run('ukSection'),'biology');
assert.deepEqual(ukReload.read('backupProgress().subjects'),ukBackup.subjects);
pickUk(ukReload,'all');
assert.deepEqual(ukReload.read('data.session'),ukAll);
// Export and import of the full five-subject backup in a fresh browser.
const ukRestored=app(html);
assert.ok(ukRestored.run(`restoreProgress(${JSON.stringify(ukBackup)})`));
assert.deepEqual(app(html,ukRestored.storage).read('backupProgress().subjects'),ukBackup.subjects);
assert.ok(!ukRestored.run(`validBackup(${JSON.stringify({...ukBackup,ukSection:'neexistuje'})})`));
// Reset of the UK subject leaves the other subjects alone.
const otherBefore=['somatologie-learning-v2','biologie-learning-v2','budejovice-learning-v2','muni-learning-v2'].map(k=>ukReload.storage.get(k));
ukReload.run("$('reset').events.click()");
assert.deepEqual(['somatologie-learning-v2','biologie-learning-v2','budejovice-learning-v2','muni-learning-v2'].map(k=>ukReload.storage.get(k)),otherBefore);
assert.equal(ukReload.read('data.session'),null);
// Upgrade from v2.43.0 (four subjects): stored progress and an old backup still work, UK starts empty.
const v243=app(historical('outputs/studijni-kvizy-v2.43.0/index.html','2.43.0'));
assert.throws(()=>v243.run('UK_QUESTIONS'));
v243.run("switchSubject('budejovice');start('all');choose((q=>Array.isArray(q.answers)?16+maskOf(q.answers):q.answer)(byId.get(data.session.currentId)));nextQuestion();switchSubject('muni');start('all');choose((byId.get(data.session.currentId).answer+1)%4);nextQuestion();switchSubject('somatologie');start('all');choose(0);nextQuestion();switchSubject('muni')");
const v243Backup=v243.read('backupProgress()');
assert.equal(v243Backup.subjects.uk,undefined);
const v243Before=new Map(v243.storage);
const ukUpgraded=app(html,v243.storage);
assert.equal(ukUpgraded.run('activeSubject'),'muni');
const upgradedBackup=ukUpgraded.read('backupProgress()');
for(const id of ['somatologie','biologie','budejovice','muni'])assert.deepEqual(upgradedBackup.subjects[id],v243Backup.subjects[id]);
assert.equal(upgradedBackup.subjects.uk.session,null);
for(const [key,value] of v243Before)if(key!=='uk-section'&&key!=='uk-learning-v2')assert.equal(ukUpgraded.storage.get(key),value,key);
const oldRestore=app(html);
assert.ok(oldRestore.run(`restoreProgress(${JSON.stringify(v243Backup)})`));
const oldRestored=app(html,oldRestore.storage).read('backupProgress()');
for(const id of ['somatologie','biologie','budejovice','muni'])assert.deepEqual(oldRestored.subjects[id],v243Backup.subjects[id]);
result.ukQuestions=ukBank.length;result.ukSectionsBackupAndUpgradeFrom243=true;
// Upgrade from v2.45.0 (50 UK questions): same first 50 questions; answers, tips and open section rounds survive.
const uk50=app(historical('outputs/studijni-kvizy-v2.45.0/index.html','2.45.0'));
uk50.run("switchSubject('uk');start('all');choose((byId.get(data.session.currentId).answer+1)%4);nextQuestion();$('guess').checked=true;choose((q=>Array.isArray(q.answers)?16+maskOf(q.answers):q.answer)(byId.get(data.session.currentId)));nextQuestion()");
pickUk(uk50,'chemistry');
uk50.run("start('all');choose((q=>Array.isArray(q.answers)?16+maskOf(q.answers):q.answer)(byId.get(data.session.currentId)));nextQuestion()");
pickUk(uk50,'all');
const uk50Bank=uk50.read('UK_QUESTIONS');
assert.equal(uk50Bank.length,50);
assert.deepEqual(ukBank.slice(0,50),uk50Bank);
const uk50Backup=uk50.read('backupProgress()');
const ukUpgraded100=app(html,uk50.storage);
assert.equal(ukUpgraded100.run('activeSubject'),'uk');
assert.equal(ukUpgraded100.run('BANK_SIZE'),ukBank.length);
assert.deepEqual(ukUpgraded100.read(SUBJECTS_OLD),uk50Backup.subjects);
pickUk(ukUpgraded100,'chemistry');
assert.deepEqual(ukUpgraded100.read('data.session'),uk50Backup.subjects.uk.sections.chemistry);
const uk50Restored=app(html);
assert.ok(uk50Restored.run(`restoreProgress(${JSON.stringify(uk50Backup)})`));
assert.deepEqual(app(html,uk50Restored.storage).read(SUBJECTS_OLD),uk50Backup.subjects);
result.ukUpgradeFrom50=true;
// Upgrade from v2.46.0 (100 UK and 100 LF MU questions): IDs and option order of the first 100 stay, progress, tips and section rounds survive.
const v246=app(historical('outputs/studijni-kvizy-v2.46.0/index.html','2.46.0'));
for(const [id,pick] of [['uk',pickUk],['muni',pickMuni]]){
 v246.run(`switchSubject('${id}');start('all');choose((byId.get(data.session.currentId).answer+1)%4);nextQuestion();$('guess').checked=true;choose((q=>Array.isArray(q.answers)?16+maskOf(q.answers):q.answer)(byId.get(data.session.currentId)));nextQuestion()`);
 pick(v246,'biology');
 v246.run("start('all');choose((byId.get(data.session.currentId).answer+1)%4);nextQuestion()");
 pick(v246,'all');
}
assert.deepEqual(v246.read('UK_QUESTIONS'),ukBank.slice(0,100));
assert.deepEqual(v246.read('MUNI_QUESTIONS'),muniBank.slice(0,100));
const v246Backup=v246.read('backupProgress()');
const up246=app(html,v246.storage);
assert.equal(up246.run('activeSubject'),'muni');
assert.equal(up246.run('BANK_SIZE'),muniBank.length);
assert.deepEqual(up246.read(SUBJECTS_OLD),v246Backup.subjects);
for(const [id,pick] of [['uk',pickUk],['muni',pickMuni]]){
 up246.run(`switchSubject('${id}')`);pick(up246,'biology');
 assert.deepEqual(up246.read('data.session'),v246Backup.subjects[id].sections.biology);
 assert.equal(v246Backup.subjects[id].session.attempts.filter(a=>a.good===false).length,1);
 assert.equal(v246Backup.subjects[id].session.attempts.filter(a=>a.guessed).length,1);
}
const restored246=app(html);
assert.ok(restored246.run(`restoreProgress(${JSON.stringify(v246Backup)})`));
assert.deepEqual(app(html,restored246.storage).read(SUBJECTS_OLD),v246Backup.subjects);
result.upgradeFrom246=true;

// Answer formats (v2.74.0): LF MU has a fifth option E "none is correct", 2. LF UK lets the student pick
// any number of options. Upgrade from v2.73.0 keeps saved single answers, tips and open rounds.
const v273=app(historical('outputs/studijni-kvizy-v2.73.0/index.html','2.73.0'));
for(const [id,pick] of [['uk',pickUk],['muni',pickMuni]]){
 v273.run(`switchSubject('${id}');start('all');choose((byId.get(data.session.currentId).answer+1)%4);nextQuestion();$('guess').checked=true;choose((q=>Array.isArray(q.answers)?16+maskOf(q.answers):q.answer)(byId.get(data.session.currentId)));nextQuestion();choose((q=>Array.isArray(q.answers)?16+maskOf(q.answers):q.answer)(byId.get(data.session.currentId)))`);
 pick(v273,'chemistry');
 v273.run("start('all');choose((byId.get(data.session.currentId).answer+1)%4)");
 pick(v273,'all');
}
const v273Backup=v273.read('backupProgress()');
const up273=app(html,v273.storage);
assert.deepEqual(up273.read(SUBJECTS_OLD),v273Backup.subjects);
for(const [id,pick] of [['uk',pickUk],['muni',pickMuni]]){
 up273.run(`switchSubject('${id}')`);
 const s=v273Backup.subjects[id].session;
 assert.equal(s.attempts.length,3);assert.equal(s.attempts.filter(a=>!a.good).length,1);assert.equal(s.attempts.filter(a=>a.guessed).length,1);
 assert.deepEqual(up273.read('data.session'),s);
 pick(up273,'chemistry');assert.deepEqual(up273.read('data.session'),v273Backup.subjects[id].sections.chemistry);pick(up273,'all');
}
const restored273=app(html);
assert.ok(restored273.run(`restoreProgress(${JSON.stringify(v273Backup)})`));
assert.deepEqual(app(html,restored273.storage).read(SUBJECTS_OLD),v273Backup.subjects);
// LF MU: five options, E means none is correct; choosing E on a question with a correct A-D is a valid wrong answer.
const fmt=app(html);
fmt.run("switchSubject('muni');start('all')");
assert.equal(fmt.run("$('answers').children.length"),5);
assert.equal(fmt.run("choices(byId.get(data.session.currentId))[4]"),'Žádná odpověď není správná');
const noneKey=muniBank.filter(q=>q.answer===4);
noneKey.forEach(q=>assert.equal(q.title,'Žádná odpověď není správná'));
fmt.run("choose(4)");
assert.equal(fmt.run('data.session.attempts[0].good'),fmt.run('byId.get(data.session.currentId).answer===4'));
assert.ok(fmt.run("$('answers').children[4].className.includes(byId.get(data.session.currentId).answer===4?'correct':'wrong')"));
assert.ok(!fmt.run("validSelection(byId.get(1),5)")&&!fmt.run("validSelection(byId.get(1),16)"));
// LF MU none-key questions (from ID 770): option E is the correct answer.
assert.ok(noneKey.length>=17&&noneKey.every(q=>q.id>=770));
fmt.run("nextQuestion();while(!data.session.completed&&byId.get(data.session.currentId).answer!==4){choose(byId.get(data.session.currentId).answer);nextQuestion();}choose(4)");
assert.equal(fmt.run('byId.get(data.session.currentId).answer'),4);
assert.equal(fmt.run('data.session.attempts.at(-1).good'),true);
assert.ok(fmt.run("$('answers').children[4].className.includes('correct')"));
// UK: toggling picks then evaluating; exact match is correct, a partial pick is wrong. Stored as 16 + mask.
fmt.run("switchSubject('uk');start('all')");
assert.equal(fmt.run("$('answers').children.length"),4);
assert.equal(fmt.run("$('next').disabled"),false);
assert.equal(fmt.run("$('nextText').textContent"),'Vyhodnotit odpověď');
const multiId=fmt.run('data.session.currentId');
const multiQ=fmt.read('byId.get(data.session.currentId)');
const want=(multiQ.answers||[multiQ.answer]);
for(const i of want)fmt.run(`togglePick(${i})`);
assert.equal(fmt.run(`$('answers').children[${want[0]??0}].getAttribute?.('aria-pressed')??'true'`),'true');
fmt.run("nextQuestion()");
const a0=fmt.read('data.session.attempts[0]');
assert.equal(a0.id,multiId);assert.equal(a0.selected,16+want.reduce((m,i)=>m|(1<<i),0));assert.equal(a0.good,true);
fmt.run("nextQuestion()");
const q2=fmt.read('byId.get(data.session.currentId)');const c2=q2.answers||[q2.answer];
// Pick one correct option plus a definitely wrong one; if all four are correct, a single pick is partial.
const w2=[0,1,2,3].find(i=>!c2.includes(i));
fmt.run(`togglePick(${c2[0]})`+(w2===undefined?'':`;togglePick(${w2})`));
fmt.run("nextQuestion()");
assert.equal(fmt.read('data.session.attempts[1]').good,false);
assert.ok(fmt.run(`[...$('answers').children].some(b=>b.className.includes('${w2===undefined?'missed':'wrong'}'))`));
// Real multi-select attempts and the LF MU E answer survive export, import and reload.
const fmtBackup=fmt.read('backupProgress()');
const fmtRestored=app(html);
assert.ok(fmtRestored.run(`restoreProgress(${JSON.stringify(fmtBackup)})`));
assert.deepEqual(app(html,fmtRestored.storage).read('backupProgress().subjects'),fmtBackup.subjects);
// A synthetic question with two correct options and one with none correct.
fmt.run("nextQuestion();byId.get(data.session.currentId).answers=[0,2]");
fmt.run("togglePick(0);togglePick(2);nextQuestion()");
assert.equal(fmt.read('data.session.attempts[2]').selected,16+5);assert.equal(fmt.read('data.session.attempts[2]').good,true);
fmt.run("nextQuestion();byId.get(data.session.currentId).answers=[]");
fmt.run("nextQuestion()");
assert.equal(fmt.read('data.session.attempts[3]').selected,16);assert.equal(fmt.read('data.session.attempts[3]').good,true);
assert.equal(fmt.run('correctLetters(byId.get(data.session.currentId))'),'žádná z možností');
result.answerFormatsAndUpgradeFrom273=true;

// Biologie člověka pro učitele (Machová): sixth subject with its own key, chapter sections and backup;
// v2.93.0 progress, tips, open section rounds and old backups stay intact, the new subject starts empty.
const machBank=fs.readdirSync('work').filter(f=>/^machova-\d{3}-\d{3}\.json$/.test(f)).sort((a,b)=>parseInt(a.slice(8))-parseInt(b.slice(8))).flatMap(f=>JSON.parse(fs.readFileSync('work/'+f,'utf8')));
const mach=app(html);
assert.deepEqual(mach.read('MACHOVA_QUESTIONS'),machBank);
assert.ok(machBank.length>=50);
assert.equal(new Set(machBank.map(q=>q.question)).size,machBank.length);
machBank.forEach((q,i)=>{assert.equal(q.id,i+1);assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);assert.ok(q.answer>=0&&q.answer<4);assert.equal(q.options[q.answer],q.title);assert.equal(q.answer,i%4);assert.ok(q.section&&q.sourcePages&&q.bookRef.startsWith('Machová · ')&&q.paragraphs[0]&&q.memory);assert.ok(!q.answers);});
assert.equal(mach.run("SUBJECTS.machova.key"),'machova-learning-v2');
const machTopics=mach.read('MACHOVA_TOPICS');
assert.deepEqual(Object.values(machTopics).flatMap(t=>t.ids).sort((a,b)=>a-b),machBank.map(q=>q.id));
const machKeys=Object.keys(machTopics);
assert.ok(machKeys.length>=2);
const pickMach=(a,key)=>{const picker=a.ids.get('machovaSection');picker.value=key;picker.events.change();};
mach.run("switchSubject('machova');start('all');choose((byId.get(data.session.currentId).answer+1)%4);nextQuestion();$('guess').checked=true;choose(byId.get(data.session.currentId).answer);nextQuestion()");
assert.equal(mach.run('BANK_SIZE'),machBank.length);
assert.equal(mach.run("$('answers').children.length"),4);
const machAll=mach.read('data.session');
for(const [key,topic] of Object.entries(machTopics)){
 pickMach(mach,key);mach.run("start('all')");
 assert.deepEqual(mach.read('[data.session.currentId,...data.session.queue]').sort((a,b)=>a-b),topic.ids);
 mach.run('choose(byId.get(data.session.currentId).answer);nextQuestion()');
}
const lastKey=machKeys.at(-1);
assert.equal(mach.storage.get('machova-section'),lastKey);
const machBackup=mach.read('backupProgress()');
assert.equal(machBackup.machovaSection,lastKey);
assert.equal(machBackup.subjects.machova.session.attempts.filter(a=>a.good===false).length,1);
assert.equal(machBackup.subjects.machova.session.attempts.filter(a=>a.guessed).length,1);
assert.deepEqual(Object.keys(machBackup.subjects.machova.sections).sort(),[...machKeys].sort());
const machReload=app(html,mach.storage);
assert.equal(machReload.run('activeSubject'),'machova');
assert.equal(machReload.run('machovaSection'),lastKey);
assert.deepEqual(machReload.read('backupProgress().subjects'),machBackup.subjects);
pickMach(machReload,'all');
assert.deepEqual(machReload.read('data.session'),machAll);
const machRestored=app(html);
assert.ok(machRestored.run(`restoreProgress(${JSON.stringify(machBackup)})`));
assert.deepEqual(app(html,machRestored.storage).read('backupProgress().subjects'),machBackup.subjects);
assert.equal(machRestored.storage.get('machova-section'),lastKey);
assert.ok(!machRestored.run(`validBackup(${JSON.stringify({...machBackup,machovaSection:'neexistuje'})})`));
const machOthers=['somatologie-learning-v2','biologie-learning-v2','budejovice-learning-v2','muni-learning-v2','uk-learning-v2','prehled-learning-v2'];
const machOtherBefore=machOthers.map(k=>machReload.storage.get(k));
machReload.run("$('reset').events.click()");
assert.deepEqual(machOthers.map(k=>machReload.storage.get(k)),machOtherBefore);
assert.equal(machReload.read('data.session'),null);
// Upgrade from v2.93.0 (five subjects): real stored state with errors, tips and open section rounds.
const v293=app(historical('outputs/studijni-kvizy-v2.93.0/index.html','2.93.0'));
assert.throws(()=>v293.run('MACHOVA_QUESTIONS'));
v293.run("switchSubject('somatologie');start('all');choose(0);nextQuestion();$('guess').checked=true;choose(1);nextQuestion();switchSubject('budejovice');start('all');choose((byId.get(data.session.currentId).answer+1)%4);nextQuestion()");
for(const [id,pick] of [['uk',pickUk],['muni',pickMuni]]){
 v293.run(`switchSubject('${id}');start('all');choose((byId.get(data.session.currentId).answer+1)%4);nextQuestion();$('guess').checked=true;choose((q=>Array.isArray(q.answers)?16+maskOf(q.answers):q.answer)(byId.get(data.session.currentId)));nextQuestion()`);
 pick(v293,'chemistry');
 v293.run("start('all');choose((byId.get(data.session.currentId).answer+1)%4)");
}
const v293Backup=v293.read('backupProgress()');
assert.equal(v293Backup.subjects.machova,undefined);
const v293Before=new Map(v293.storage);
const up293=app(html,v293.storage);
assert.equal(up293.run('activeSubject'),'muni');
assert.equal(up293.run('muniSection'),'chemistry');
const up293Backup=up293.read('backupProgress()');
for(const id of ['somatologie','biologie','budejovice','muni','uk'])assert.deepEqual(up293Backup.subjects[id],v293Backup.subjects[id],id);
assert.equal(up293Backup.subjects.machova.session,null);assert.deepEqual(up293Backup.subjects.machova.progress,{});
for(const [key,value] of v293Before)assert.equal(up293.storage.get(key),value,key);
up293.run("switchSubject('machova')");
assert.equal(up293.read('data.session'),null);
up293.run("switchSubject('uk')");pickUk(up293,'chemistry');
assert.deepEqual(up293.read('data.session'),v293Backup.subjects.uk.sections.chemistry);
const old293=app(html);
assert.ok(old293.run(`restoreProgress(${JSON.stringify(v293Backup)})`));
const old293Restored=app(html,old293.storage).read('backupProgress()');
for(const id of ['somatologie','biologie','budejovice','muni','uk'])assert.deepEqual(old293Restored.subjects[id],v293Backup.subjects[id],id);
result.machovaQuestions=machBank.length;result.machovaSectionsBackupAndUpgradeFrom293=true;

// Přehled chemie (Vacík) and Přehled fyziky (Svoboda): two tabs over the shared stored subject 'prehled',
// each a whole-book section made of topic subsections; v2.113.0 and v2.116.0 progress, tips, open section rounds and old backups stay intact.
const prehledBank=fs.readdirSync('work').filter(f=>/^prehled-\d{3,4}-\d{3,4}\.json$/.test(f)).sort((a,b)=>parseInt(a.slice(8))-parseInt(b.slice(8))).flatMap(f=>JSON.parse(fs.readFileSync('work/'+f,'utf8')));
const pre=app(html);
assert.deepEqual(pre.read('PREHLED_QUESTIONS'),prehledBank);
assert.ok(prehledBank.length>=50);
assert.equal(new Set(prehledBank.map(q=>q.question)).size,prehledBank.length);
prehledBank.forEach((q,i)=>{assert.equal(q.id,i+1);assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);assert.equal(q.answer,i%4);assert.equal(q.options[q.answer],q.title);assert.ok(q.sourcePages&&/^(Vacík|Svoboda) · /.test(q.bookRef)&&q.paragraphs[0]&&q.memory);assert.equal(q.bookRef.startsWith('Vacík'),q.section.startsWith('ch-'));assert.ok(!q.answers);});
assert.equal(pre.run("SUBJECTS.prehled.key"),'prehled-learning-v2');
const preTopics=pre.read('PREHLED_TOPICS');
const preKeys=Object.keys(preTopics);
const preSub=preKeys.filter(k=>/^(ch|fy)-/.test(k));
const preIds=keys=>keys.flatMap(k=>preTopics[k].ids).sort((a,b)=>a-b);
assert.deepEqual(preIds(preSub),prehledBank.map(q=>q.id));
for(const [bookKey,prefix] of [['chemie','ch-'],['fyzika','fy-']])if(preTopics[bookKey])assert.deepEqual([...preTopics[bookKey].ids].sort((a,b)=>a-b),preIds(preSub.filter(k=>k.startsWith(prefix))));
const books=['chemie','fyzika'];
const bookOf=key=>preTopics[key].book??key;
assert.deepEqual(preKeys.filter(k=>!preTopics[k].book),books);
const tabIds=['somatologie','biologie','budejovice','muni','uk','machova',...books];
assert.deepEqual(pre.read('tabIds'),tabIds);
const clickTab=(a,id)=>a.ids.get('tab-'+id).events.click();
const pickPre=(a,key)=>{const book=bookOf(key);clickTab(a,book);const picker=a.ids.get(book+'Section');picker.value=key;picker.events.change();};
const selectedTab=a=>tabIds.filter(id=>a.ids.get('tab-'+id).attributes['aria-selected']==='true');
clickTab(pre,'chemie');
pre.run("start('all');choose((byId.get(data.session.currentId).answer+1)%4);nextQuestion();$('guess').checked=true;choose(byId.get(data.session.currentId).answer);nextQuestion()");
assert.equal(pre.run('BANK_SIZE'),preTopics.chemie.ids.length);
const preChem=pre.read('data.session');
for(const book of books){
 clickTab(pre,book);
 assert.deepEqual(selectedTab(pre),[book]);
 assert.equal(pre.run('document.title'),(book==='chemie'?'Přehled chemie':'Přehled fyziky')+' · Procvičování');
 assert.equal(pre.run('BANK_SIZE'),preTopics[book].ids.length);
 assert.equal(pre.ids.get('chemiePicker').hidden,book!=='chemie');
 assert.equal(pre.ids.get('fyzikaPicker').hidden,book!=='fyzika');
 assert.deepEqual(pre.ids.get(book+'Section').children.map(o=>o.value),preKeys.filter(k=>bookOf(k)===book));
 assert.ok(pre.ids.get('subjectSources').innerHTML.includes(book==='chemie'?'Vacík':'Svoboda'));
 assert.ok(!pre.ids.get('subjectSources').innerHTML.includes(book==='chemie'?'Svoboda':'Vacík'));
}
assert.deepEqual((clickTab(pre,'chemie'),pre.read('data.session')),preChem);
for(const key of preKeys){
 if(key==='chemie')continue;
 pickPre(pre,key);pre.run("start('all')");
 assert.deepEqual(pre.read('[data.session.currentId,...data.session.queue]').sort((a,b)=>a-b),[...preTopics[key].ids].sort((a,b)=>a-b));
 pre.run('choose(byId.get(data.session.currentId).answer);nextQuestion()');
}
// Switching tabs returns to the topic last open in each book; arrow keys walk through both tabs.
pickPre(pre,'ch-latky');clickTab(pre,'fyzika');assert.equal(pre.run('prehledSection'),preKeys.at(-1));
clickTab(pre,'biologie');clickTab(pre,'chemie');assert.equal(pre.run('prehledSection'),'ch-latky');
pre.ids.get('tab-chemie').events.keydown({key:'ArrowRight',preventDefault(){}});assert.equal(pre.run('activeTab()'),'fyzika');
pre.ids.get('tab-fyzika').events.keydown({key:'ArrowRight',preventDefault(){}});assert.equal(pre.run('activeTab()'),'somatologie');
pre.ids.get('tab-somatologie').events.keydown({key:'End',preventDefault(){}});assert.equal(pre.run('activeTab()'),'fyzika');
const preLast=preKeys.at(-1);
assert.equal(pre.storage.get('prehled-section'),preLast);
const preBackup=pre.read('backupProgress()');
assert.equal(preBackup.prehledSection,preLast);
assert.equal(preBackup.subjects.prehled.session,null);
assert.equal(preBackup.subjects.prehled.sections.chemie.attempts.filter(a=>a.good===false).length,1);
assert.equal(preBackup.subjects.prehled.sections.chemie.attempts.filter(a=>a.guessed).length,1);
assert.deepEqual(Object.keys(preBackup.subjects.prehled.sections).sort(),[...preKeys].sort());
const preReload=app(html,pre.storage);
assert.equal(preReload.run('activeSubject'),'prehled');
assert.equal(preReload.run('prehledSection'),preLast);
assert.deepEqual(preReload.read('backupProgress().subjects'),preBackup.subjects);
pickPre(preReload,'chemie');
assert.deepEqual(preReload.read('data.session'),preChem);
const preRestored=app(html);
assert.ok(preRestored.run(`restoreProgress(${JSON.stringify(preBackup)})`));
assert.deepEqual(app(html,preRestored.storage).read('backupProgress().subjects'),preBackup.subjects);
assert.equal(preRestored.storage.get('prehled-section'),preLast);
assert.ok(!preRestored.run(`validBackup(${JSON.stringify({...preBackup,prehledSection:'neexistuje'})})`));
const preOthers=[...machOthers.filter(k=>k!=='prehled-learning-v2'),'machova-learning-v2'];
const preOtherBefore=preOthers.map(k=>preReload.storage.get(k));
preReload.run("$('reset').events.click()");
assert.deepEqual(preOthers.map(k=>preReload.storage.get(k)),preOtherBefore);
assert.equal(preReload.read('data.session'),null);
// Reset clears only the open book.
assert.ok(preReload.confirmMessage().includes('Přehled chemie (450 otázek)'));
const preReset=preReload.read('backupProgress().subjects.prehled');
const ofBook=(progress,book)=>Object.fromEntries(Object.entries(progress).filter(([id])=>preTopics[book].ids.includes(Number(id))));
assert.deepEqual(preReset.progress,ofBook(preBackup.subjects.prehled.progress,'fyzika'));
for(const key of preKeys)assert.deepEqual(preReset.sections[key],bookOf(key)==='chemie'?null:preBackup.subjects.prehled.sections[key],key);
assert.ok(Object.keys(ofBook(preBackup.subjects.prehled.progress,'chemie')).length>0);
// Upgrade from v2.113.0 (six subjects): real stored state with errors, tips and open section rounds.
const v2113=app(historical('outputs/studijni-kvizy-v2.113.0/index.html','2.113.0'));
assert.throws(()=>v2113.run('PREHLED_QUESTIONS'));
v2113.run("switchSubject('somatologie');start('all');choose(0);nextQuestion();$('guess').checked=true;choose(1);nextQuestion();switchSubject('biologie');start('all');choose(2);nextQuestion();switchSubject('budejovice');start('all');choose((byId.get(data.session.currentId).answer+1)%4);nextQuestion()");
for(const [id,pick,key] of [['muni',pickMuni,'chemistry'],['uk',pickUk,'chemistry'],['machova',pickMach,'zdravi']]){
 v2113.run(`switchSubject('${id}');start('all');choose((byId.get(data.session.currentId).answer+1)%4);nextQuestion();$('guess').checked=true;choose((q=>Array.isArray(q.answers)?16+maskOf(q.answers):q.answer)(byId.get(data.session.currentId)));nextQuestion()`);
 pick(v2113,key);
 v2113.run("start('all');choose((byId.get(data.session.currentId).answer+1)%4)");
}
const v2113Backup=v2113.read('backupProgress()');
assert.equal(v2113Backup.subjects.prehled,undefined);
const v2113Before=new Map(v2113.storage);
const up2113=app(html,v2113.storage);
assert.equal(up2113.run('activeSubject'),'machova');
assert.equal(up2113.run('machovaSection'),'zdravi');
const sixSubjects=['somatologie','biologie','budejovice','muni','uk','machova'];
const up2113Backup=up2113.read('backupProgress()');
for(const id of sixSubjects)assert.deepEqual(up2113Backup.subjects[id],v2113Backup.subjects[id],id);
assert.equal(up2113Backup.subjects.prehled.session,null);assert.deepEqual(up2113Backup.subjects.prehled.progress,{});
for(const [key,value] of v2113Before)assert.equal(up2113.storage.get(key),value,key);
up2113.run("switchSubject('prehled')");
assert.equal(up2113.read('data.session'),null);
up2113.run("switchSubject('machova')");pickMach(up2113,'zdravi');
assert.deepEqual(up2113.read('data.session'),v2113Backup.subjects.machova.sections?.zdravi??v2113Backup.subjects.machova.session);
const old2113=app(html);
assert.ok(old2113.run(`restoreProgress(${JSON.stringify(v2113Backup)})`));
const old2113Restored=app(html,old2113.storage).read('backupProgress()');
for(const id of sixSubjects)assert.deepEqual(old2113Restored.subjects[id],v2113Backup.subjects[id],id);
// Upgrade from v2.116.0 (both books in one tab, whole-tab section 'all'): same storage key, nothing is lost.
const v2116=()=>app(historical('outputs/studijni-kvizy-v2.116.0/index.html','2.116.0'));
const pick2116=(a,key)=>{const picker=a.ids.get('prehledSection');picker.value=key;picker.events.change();};
const wrongThenGuess="choose((byId.get(data.session.currentId).answer+1)%4);nextQuestion();$('guess').checked=true;choose(byId.get(data.session.currentId).answer);nextQuestion()";
const one=v2116();
assert.deepEqual(one.read('PREHLED_QUESTIONS'),prehledBank);
one.run("switchSubject('prehled');start('all');"+wrongThenGuess);
for(const key of ['chemie','fyzika','fy-optika']){pick2116(one,key);one.run("start('all');"+wrongThenGuess);}
const oneBackup=one.read('backupProgress()');
const oneOpen=app(html,new Map(one.storage));
assert.equal(oneOpen.run('activeTab()'),'fyzika');assert.equal(oneOpen.run('prehledSection'),'fy-optika');
assert.deepEqual(oneOpen.read('backupProgress().subjects'),oneBackup.subjects);
for(const key of ['chemie','fyzika','fy-optika']){pickPre(oneOpen,key);assert.deepEqual(oneOpen.read('data.session'),oneBackup.subjects.prehled.sections[key],key);}
const oneRestored=app(html);
assert.ok(oneRestored.run(`restoreProgress(${JSON.stringify(oneBackup)})`));
assert.deepEqual(app(html,oneRestored.storage).read('backupProgress().subjects'),oneBackup.subjects);
// A backup from the new tabs also loads in v2.116.0 (rollback).
assert.ok(v2116().run(`validBackup(${JSON.stringify(oneOpen.read('backupProgress()'))})`));
// The whole-tab round of v2.114.0 covered chemistry only: it continues in the chemistry tab.
const chemOnly=v2116();
pick2116((chemOnly.run("switchSubject('prehled')"),chemOnly),'chemie');chemOnly.run("start('all');"+wrongThenGuess);
const chemStored=JSON.parse(chemOnly.storage.get('prehled-learning-v2'));
const chemRound=chemStored.sections.chemie;
chemOnly.storage.set('prehled-learning-v2',JSON.stringify({...chemStored,session:chemRound,sections:{}}));chemOnly.storage.delete('prehled-section');
const chemOpen=app(html,chemOnly.storage);
assert.equal(chemOpen.run('activeTab()'),'chemie');
assert.deepEqual(chemOpen.read('data.session'),chemRound);
assert.deepEqual(chemOpen.read('data.progress'),chemStored.progress);
result.prehledTabsAndUpgradeFrom2116=true;
result.prehledQuestions=prehledBank.length;result.prehledSectionsBackupAndUpgradeFrom2113=true;

fs.mkdirSync('tmp',{recursive:true});
fs.writeFileSync('tmp/check-results.json',JSON.stringify(result,null,2));console.log(JSON.stringify(result));
