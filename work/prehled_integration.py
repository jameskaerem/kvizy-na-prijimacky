import json

# Seventh subject: own questions based on two overviews of upper-secondary science, one section per book
# plus thematic subsections (J. Vacík a kol.: Přehled středoškolské chemie; E. Svoboda a kol.: Přehled
# středoškolské fyziky). Applied after machova_integration; reuses school_sections.js under the 'prehled' prefix.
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
TITLE='Chemie a fyzika střední školy (Vacík, Svoboda)'
SOURCES=('<summary>O otázkách a zdrojích</summary>'
 '<p>Jiří Vacík a kol.: <em>Přehled středoškolské chemie</em>, SPN – pedagogické nakladatelství, 3. doplněné vydání, 1995, ISBN 80-85937-08-5.</p>'
 '<p>Emanuel Svoboda a kol.: <em>Přehled středoškolské fyziky</em>, Prometheus, dotisk 3. vydání, 2001, ISBN 80-7196-116-7.</p>'
 '<p>Vlastní testové otázky vytvořené podle výkladu obou knih, nejde o přepis hotových úloh. Každá otázka má čtyři možnosti, jednu správnou odpověď, vysvětlení, paměťovou pomůcku a odkaz na knihu, kapitolu a tištěnou stranu.</p>'
 '<p>V seznamu si vyber celou knihu, nebo jen jedno její téma. Zastaralé údaje se netestují a poznatky, které už procvičují ostatní záložky, se zde záměrně neopakují.</p>')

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
    # Until the physics book has questions, labels must not promise it.
    both='fyzika' in topics
    tab_note='Vacík a Svoboda' if both else 'Vacík, fyzika se připravuje'
    all_name='Obě knihy' if both else 'Všechny otázky'
    def replace(old,new):
        nonlocal s
        assert s.count(old)==1,old
        s=s.replace(old,new,1)
    replace('const SUBJECTS={', 'const PREHLED_QUESTIONS='+json.dumps(bank,ensure_ascii=False)+';\nconst PREHLED_TOPICS='+json.dumps(topics,ensure_ascii=False)+';\nconst SUBJECTS={\n prehled:{name:"Chemie a fyzika střední školy",questions:PREHLED_QUESTIONS,key:"prehled-learning-v2",context:"Vlastní otázky podle knih Přehled středoškolské chemie (J. Vacík a kol.) a Přehled středoškolské fyziky (E. Svoboda a kol.). Každá otázka má jednu správnou odpověď. Vyber celou knihu nebo jedno téma."},')
    replace('  </div>\n  <div id="subjectPanel"',f'    <button type="button" id="tab-prehled" class="subject-tab prehled-tab" role="tab" aria-selected="false" aria-controls="subjectPanel" tabindex="-1" title="{TITLE}">Chemie a fyzika střední školy<small>{tab_note} · {len(bank)}</small></button>\n  </div>\n  <div id="subjectPanel"')
    replace('  <section class="intro">',f'  <div id="prehledPicker" class="school-picker" hidden><label for="prehledSection">Kniha nebo téma</label><select id="prehledSection"><option value="all">{all_name} · {len(bank)}</option></select></div>\n  <section class="intro">')
    replace("const isMachova=activeSubject==='machova';", "const isMachova=activeSubject==='machova';\n const isPrehled=activeSubject==='prehled';")
    replace('isMachova?machovaTopics.get(machovaSection):null;','isMachova?machovaTopics.get(machovaSection):isPrehled?prehledTopics.get(prehledSection):null;')
    replace("$('machovaPicker').hidden=!isMachova;", "$('machovaPicker').hidden=!isMachova;\n $('prehledPicker').hidden=!isPrehled;")
    replace("$('subjectSources').innerHTML=isMachova?", "$('subjectSources').innerHTML=isPrehled?"+json.dumps(SOURCES,ensure_ascii=False)+":isMachova?")
    replace("activeSubject==='machova'?machovaStorageData():data", "activeSubject==='machova'?machovaStorageData():activeSubject==='prehled'?prehledStorageData():data")
    replace("if(activeSubject==='machova'){if(machovaSection!=='all')return;machovaSessions={};}", "if(activeSubject==='machova'){if(machovaSection!=='all')return;machovaSessions={};}if(activeSubject==='prehled'){if(prehledSection!=='all')return;prehledSessions={};}")
    replace("else if(id==='machova'){loadMachovaSections();selectMachovaSection(savedMachovaSection());}", "else if(id==='machova'){loadMachovaSections();selectMachovaSection(savedMachovaSection());}else if(id==='prehled'){loadPrehledSections();selectPrehledSection(savedPrehledSection());}")
    replace("const subjectIds=['somatologie','biologie','budejovice','muni','uk','machova'];", "const subjectIds=['somatologie','biologie','budejovice','muni','uk','machova','prehled'];")
    sections=(root/'work/school_sections.js').read_text(encoding='utf-8').replace('budejovice-section','prehled-section').replace('school','prehled').replace('School','Prehled').replace('SCHOOL','PREHLED')
    # Subsections are visually indented under their book in the styled picker (work/picker.js).
    assert sections.count('option.value = key;')==1
    sections=sections.replace('option.value = key;',"option.value = key;\n  option.dataset.level = PREHLED_TOPICS[key].book ? 'topic' : 'book';")
    replace('switchSubject(initialSubject,true);', sections+'\nswitchSubject(initialSubject,true);')
    replace("id === 'machova' ? machovaStorageData() : data", "id === 'machova' ? machovaStorageData() : id === 'prehled' ? prehledStorageData() : data")
    replace("subjects,\n  };", "prehledSection: activeSubject === 'prehled' ? prehledSection : savedPrehledSection(),\n    subjects,\n  };")
    replace("(backup.machovaSection!==undefined && backup.machovaSection!=='all' && !machovaTopics.has(backup.machovaSection))", "(backup.machovaSection!==undefined && backup.machovaSection!=='all' && !machovaTopics.has(backup.machovaSection)) || (backup.prehledSection!==undefined && backup.prehledSection!=='all' && !prehledTopics.has(backup.prehledSection))")
    replace("if(['muni','uk','machova'].includes(id) && saved===undefined && backup.activeSubject!==id)continue;", "if(['muni','uk','machova','prehled'].includes(id) && saved===undefined && backup.activeSubject!==id)continue;")
    replace("if (['budejovice','muni','uk','machova'].includes(id) && Object.hasOwn(saved, 'sections'))", "if (['budejovice','muni','uk','machova','prehled'].includes(id) && Object.hasOwn(saved, 'sections'))")
    replace("id==='machova'?machovaTopics:schoolTopics).get(section);", "id==='machova'?machovaTopics:id==='prehled'?prehledTopics:schoolTopics).get(section);")
    replace("updates.set('machova-section',backup.machovaSection || 'all');", "updates.set('machova-section',backup.machovaSection || 'all');\n  updates.set('prehled-section',backup.prehledSection || 'all');")
    return s
