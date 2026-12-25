import json

# Seventh and eighth tab: own questions based on two overviews of upper-secondary science, one tab per book
# with thematic subsections (J. Vacík a kol.: Přehled středoškolské chemie; E. Svoboda a kol.: Přehled
# středoškolské fyziky). Applied after machova_integration. Both tabs share the stored subject 'prehled'
# (see prehled_sections.js), so progress and backups from the time of the single tab stay valid.
# A question stores its thematic subsection; the whole-book sections 'chemie' and 'fyzika' are derived here.
BOOKS=[
 ('chemie','Chemie – Vacík','Vacík',[
  ('ch-uvod','Vývoj chemie a životní prostředí'),
  ('ch-latky','Látky a chemické výpočty'),
  ('ch-stavba','Stavba atomů a molekul'),
  ('ch-deje','Skupenství, roztoky a reakce'),
  ('ch-anorganika','Anorganická chemie'),
  ('ch-organika','Organická chemie'),
  ('ch-biochemie','Přírodní látky a biochemie'),
 ]),
 ('fyzika','Fyzika – Svoboda','Svoboda',[
  ('fy-mechanika','Veličiny a mechanika'),
  ('fy-termika','Molekulová fyzika a termika'),
  ('fy-vlneni','Kmitání, vlnění a zvuk'),
  ('fy-elektrina','Elektřina a magnetismus'),
  ('fy-optika','Optika a záření'),
  ('fy-mikrosvet','Relativita a mikrosvět'),
  ('fy-vesmir','Astrofyzika a obraz světa'),
 ]),
]
# subsection key -> (book key, book name, author, subsection name)
SUBSECTIONS={key:(book,title,author,name) for book,title,author,subs in BOOKS for key,name in subs}
def sources(book):
    return ('<summary>O otázkách a zdrojích</summary><p>'+book+'</p>'
     '<p>Vlastní testové otázky vytvořené podle výkladu knihy, nejde o přepis hotových úloh. Každá otázka má čtyři možnosti, jednu správnou odpověď, vysvětlení, paměťovou pomůcku a odkaz na kapitolu a tištěnou stranu.</p>'
     '<p>V seznamu si vyber celou knihu, nebo jen jedno její téma. Zastaralé údaje se netestují a poznatky, které už procvičují ostatní záložky, se zde záměrně neopakují.</p>')
# Book key = tab id. Name, panel text and source note of each tab.
TABS={
 'chemie':{'name':'Přehled chemie',
  'context':'Vlastní otázky podle knihy Přehled středoškolské chemie (J. Vacík a kol.). Každá otázka má jednu správnou odpověď. Vyber celou knihu nebo jedno téma.',
  'sources':sources('Jiří Vacík a kol.: <em>Přehled středoškolské chemie</em>, SPN – pedagogické nakladatelství, 3. doplněné vydání, 1995, ISBN 80-85937-08-5.')},
 'fyzika':{'name':'Přehled fyziky',
  'context':'Vlastní otázky podle knihy Přehled středoškolské fyziky (E. Svoboda a kol.). Každá otázka má jednu správnou odpověď. Vyber celou knihu nebo jedno téma.',
  'sources':sources('Emanuel Svoboda a kol.: <em>Přehled středoškolské fyziky</em>, Prometheus, dotisk 3. vydání, 2001, ISBN 80-7196-116-7.')},
}

def bank_of(root):
    bank=[]
    for batch in sorted((root/'work').glob('prehled-*.json'),key=lambda f:int(f.name.split('-')[1])):
        bank.extend(json.loads(batch.read_text(encoding='utf-8')))
    assert [q['id'] for q in bank]==list(range(1,len(bank)+1))
    return bank

def topics_of(bank):
    assert all(q['section'] in SUBSECTIONS for q in bank)
    topics={}
    for book,title,_,subs in BOOKS:
        ids=[q['id'] for q in bank if SUBSECTIONS[q['section']][0]==book]
        if not ids: continue
        topics[book]={'name':title,'ids':ids}
        for key,name in subs:
            own=[q['id'] for q in bank if q['section']==key]
            if own: topics[key]={'name':name,'ids':own,'book':book}
    return topics

def integrate(s, root):
    bank=bank_of(root)
    topics=topics_of(bank)
    assert sum(len(t['ids']) for t in topics.values() if 'book' in t)==len(bank)
    assert [book for book,*_ in BOOKS]==list(TABS) and all(book in topics for book in TABS)
    def replace(old,new):
        nonlocal s
        assert s.count(old)==1,old
        s=s.replace(old,new,1)
    replace('const SUBJECTS={', 'const PREHLED_QUESTIONS='+json.dumps(bank,ensure_ascii=False)+';\nconst PREHLED_TOPICS='+json.dumps(topics,ensure_ascii=False)+';\nconst PREHLED_BOOKS='+json.dumps(TABS,ensure_ascii=False)+';\nconst SUBJECTS={\n prehled:{name:"Přehled chemie a fyziky",questions:PREHLED_QUESTIONS,key:"prehled-learning-v2"},')
    tabs=''.join(f'    <button type="button" id="tab-{book}" class="subject-tab prehled-tab" role="tab" aria-selected="false" aria-controls="subjectPanel" tabindex="-1" title="{title}">{TABS[book]["name"]}<small>{author} · {len(topics[book]["ids"])}</small></button>\n' for book,title,author,_ in BOOKS)
    replace('  </div>\n  <div id="subjectPanel"',tabs+'  </div>\n  <div id="subjectPanel"')
    pickers=''.join(f'  <div id="{book}Picker" class="school-picker" hidden><label for="{book}Section">Téma</label><select id="{book}Section"></select></div>\n' for book in TABS)
    replace('  <section class="intro">',pickers+'  <section class="intro">')
    replace("const isMachova=activeSubject==='machova';", "const isMachova=activeSubject==='machova';\n const isPrehled=activeSubject==='prehled';")
    replace('isMachova?machovaTopics.get(machovaSection):null;','isMachova?machovaTopics.get(machovaSection):isPrehled&&prehledSection!==activeTab()?prehledTopics.get(prehledSection):null;')
    # The panel, the tabs and the reset question describe the open tab, not the shared stored subject.
    replace(' const config=SUBJECTS[activeSubject];\n',' const config=tabConfig();\n')
    replace("SUBJECTS[activeSubject].name+' ('","tabConfig().name+' ('")
    replace("for(const id of Object.keys(SUBJECTS)){\n  const button=$('tab-'+id);button.setAttribute('aria-selected',String(id===activeSubject));button.tabIndex=id===activeSubject?0:-1;","for(const id of tabIds){\n  const button=$('tab-'+id);button.setAttribute('aria-selected',String(id===activeTab()));button.tabIndex=id===activeTab()?0:-1;")
    replace("'aria-labelledby','tab-'+activeSubject","'aria-labelledby','tab-'+activeTab()")
    replace("subjectIds.forEach(id=>{\n","const tabIds=subjectIds.flatMap(id=>id==='prehled'?Object.keys(PREHLED_BOOKS):[id]);\ntabIds.forEach(id=>{\n")
    replace("button.addEventListener('click',()=>switchSubject(id));","button.addEventListener('click',()=>openTab(id));")
    replace("let index=subjectIds.indexOf(id);","let index=tabIds.indexOf(id);")
    replace("index=subjectIds.length-1;else index=(index+(event.key==='ArrowRight'?1:-1)+subjectIds.length)%subjectIds.length;","index=tabIds.length-1;else index=(index+(event.key==='ArrowRight'?1:-1)+tabIds.length)%tabIds.length;")
    replace("switchSubject(subjectIds[index]);$('tab-'+subjectIds[index]).focus();","openTab(tabIds[index]);$('tab-'+tabIds[index]).focus();")
    replace('function switchSubject(id,initial=false){','function switchSubject(id,initial=false,section){')
    replace("$('machovaPicker').hidden=!isMachova;", "$('machovaPicker').hidden=!isMachova;\n for(const book of Object.keys(PREHLED_BOOKS))$(book+'Picker').hidden=activeTab()!==book;")
    replace("$('subjectSources').innerHTML=isMachova?", "$('subjectSources').innerHTML=isPrehled?config.sources:isMachova?")
    replace("activeSubject==='machova'?machovaStorageData():data", "activeSubject==='machova'?machovaStorageData():activeSubject==='prehled'?prehledStorageData():data")
    replace("if(activeSubject==='machova'){if(machovaSection!=='all')return;machovaSessions={};}", "if(activeSubject==='machova'){if(machovaSection!=='all')return;machovaSessions={};}if(activeSubject==='prehled'){resetPrehledBook();return;}")
    replace("else if(id==='machova'){loadMachovaSections();selectMachovaSection(savedMachovaSection());}", "else if(id==='machova'){loadMachovaSections();selectMachovaSection(savedMachovaSection());}else if(id==='prehled'){loadPrehledSections();selectPrehledSection(section||savedPrehledSection());rememberPrehledSection();}")
    replace("const subjectIds=['somatologie','biologie','budejovice','muni','uk','machova'];", "const subjectIds=['somatologie','biologie','budejovice','muni','uk','machova','prehled'];")
    sections=(root/'work/prehled_sections.js').read_text(encoding='utf-8')
    replace('switchSubject(initialSubject,true);', sections+'\nswitchSubject(initialSubject,true);')
    replace("id === 'machova' ? machovaStorageData() : data", "id === 'machova' ? machovaStorageData() : id === 'prehled' ? prehledStorageData() : data")
    replace("subjects,\n  };", "prehledSection: activeSubject === 'prehled' ? prehledSection : savedPrehledSection(),\n    subjects,\n  };")
    replace("(backup.machovaSection!==undefined && backup.machovaSection!=='all' && !machovaTopics.has(backup.machovaSection))", "(backup.machovaSection!==undefined && backup.machovaSection!=='all' && !machovaTopics.has(backup.machovaSection)) || (backup.prehledSection!==undefined && backup.prehledSection!=='all' && !prehledTopics.has(backup.prehledSection))")
    replace("if(['muni','uk','machova'].includes(id) && saved===undefined && backup.activeSubject!==id)continue;", "if(['muni','uk','machova','prehled'].includes(id) && saved===undefined && backup.activeSubject!==id)continue;")
    replace("if (['budejovice','muni','uk','machova'].includes(id) && Object.hasOwn(saved, 'sections'))", "if (['budejovice','muni','uk','machova','prehled'].includes(id) && Object.hasOwn(saved, 'sections'))")
    replace("id==='machova'?machovaTopics:schoolTopics).get(section);", "id==='machova'?machovaTopics:id==='prehled'?prehledTopics:schoolTopics).get(section);")
    replace("updates.set('machova-section',backup.machovaSection || 'all');", "updates.set('machova-section',backup.machovaSection || 'all');\n  updates.set('prehled-section',backup.prehledSection || 'all');")
    return s
