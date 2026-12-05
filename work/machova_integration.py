import json

# Sixth subject: own questions based on the textbook Biologie člověka pro učitele (J. Machová, Karolinum).
# Applied after uk_integration; reuses the section logic of school_sections.js under the 'machova' prefix.
# Sections follow the chapters of the book; a section appears in the picker once it has questions.
SECTIONS=[
 ('zaklady','Systém, buňka a tkáně'),
 ('opora','Kostra a svaly'),
 ('obeh','Krev, imunita a oběh'),
 ('dychani','Dýchání a trávení'),
 ('vylucovani','Kůže, vylučování a rozmnožování'),
 ('rizeni','Hormony a nervová soustava'),
 ('smysly','Smyslové orgány'),
 ('genetika','Genetika'),
 ('vyvoj','Ontogenetický vývoj'),
 ('zdravi','Člověk a zdraví'),
]
TITLE='Biologie člověka pro učitele (Jitka Machová)'
SOURCES=('<summary>O otázkách a zdrojích</summary>'
 '<p>Jitka Machová: <em>Biologie člověka pro učitele</em>, Univerzita Karlova v Praze, Nakladatelství Karolinum. '
 'Vlastní testové otázky vytvořené podle výkladu učebnice, nejde o přepis hotových úloh. Každá otázka má čtyři možnosti, jednu správnou odpověď, vysvětlení a odkaz na kapitolu a tištěnou stranu.</p>'
 '<p>Sekce odpovídají kapitolám knihy: systémový přístup, cytologie a histologie, jednotlivé orgánové soustavy, smyslové orgány, genetika, ontogenetický vývoj a člověk a zdraví. '
 'Poznatky, které už procvičují ostatní záložky, se zde záměrně neopakují.</p>')

def bank_of(root):
    bank=[]
    for batch in sorted((root/'work').glob('machova-*.json'),key=lambda f:int(f.name.split('-')[1])):
        bank.extend(json.loads(batch.read_text(encoding='utf-8')))
    assert [q['id'] for q in bank]==list(range(1,len(bank)+1))
    return bank

def integrate(s, root):
    bank=bank_of(root)
    names=dict(SECTIONS)
    assert all(q['section'] in names for q in bank)
    topics={key:{'name':name,'ids':[q['id'] for q in bank if q['section']==key]} for key,name in SECTIONS}
    topics={k:v for k,v in topics.items() if v['ids']}
    assert sum(len(t['ids']) for t in topics.values())==len(bank)
    def replace(old,new):
        nonlocal s
        assert s.count(old)==1,old
        s=s.replace(old,new,1)
    replace('const SUBJECTS={', 'const MACHOVA_QUESTIONS='+json.dumps(bank,ensure_ascii=False)+';\nconst MACHOVA_TOPICS='+json.dumps(topics,ensure_ascii=False)+';\nconst SUBJECTS={\n machova:{name:"Biologie pro učitele",questions:MACHOVA_QUESTIONS,key:"machova-learning-v2",context:"Vlastní otázky podle učebnice Biologie člověka pro učitele (J. Machová). Každá otázka má jednu správnou odpověď. Vyber všechny otázky nebo jednu kapitolu."},')
    replace('  </div>\n  <div id="subjectPanel"',f'    <button type="button" id="tab-machova" class="subject-tab machova-tab" role="tab" aria-selected="false" aria-controls="subjectPanel" tabindex="-1" title="{TITLE}">Pro učitele<small>Biologie člověka · {len(bank)}</small></button>\n  </div>\n  <div id="subjectPanel"')
    replace('  <section class="intro">',f'  <div id="machovaPicker" class="school-picker" hidden><label for="machovaSection">Kapitola Biologie pro učitele</label><select id="machovaSection"><option value="all">Všechny otázky · {len(bank)}</option></select></div>\n  <section class="intro">')
    replace("const isUk=activeSubject==='uk';", "const isUk=activeSubject==='uk';\n const isMachova=activeSubject==='machova';")
    replace('isUk?ukTopics.get(ukSection):null;','isUk?ukTopics.get(ukSection):isMachova?machovaTopics.get(machovaSection):null;')
    replace("$('ukPicker').hidden=!isUk;", "$('ukPicker').hidden=!isUk;\n $('machovaPicker').hidden=!isMachova;")
    replace("$('subjectSources').innerHTML=isUk?", "$('subjectSources').innerHTML=isMachova?"+json.dumps(SOURCES,ensure_ascii=False)+":isUk?")
    replace("activeSubject==='uk'?ukStorageData():data", "activeSubject==='uk'?ukStorageData():activeSubject==='machova'?machovaStorageData():data")
    replace("if(activeSubject==='uk'){if(ukSection!=='all')return;ukSessions={};}", "if(activeSubject==='uk'){if(ukSection!=='all')return;ukSessions={};}if(activeSubject==='machova'){if(machovaSection!=='all')return;machovaSessions={};}")
    replace("else if(id==='uk'){loadUkSections();selectUkSection(savedUkSection());}", "else if(id==='uk'){loadUkSections();selectUkSection(savedUkSection());}else if(id==='machova'){loadMachovaSections();selectMachovaSection(savedMachovaSection());}")
    replace("const subjectIds=['somatologie','biologie','budejovice','muni','uk'];", "const subjectIds=['somatologie','biologie','budejovice','muni','uk','machova'];")
    replace('switchSubject(initialSubject,true);', (root/'work/school_sections.js').read_text(encoding='utf-8').replace('budejovice-section','machova-section').replace('school','machova').replace('School','Machova').replace('SCHOOL','MACHOVA')+'\nswitchSubject(initialSubject,true);')
    replace("id === 'uk' ? ukStorageData() : data", "id === 'uk' ? ukStorageData() : id === 'machova' ? machovaStorageData() : data")
    replace("subjects,\n  };", "machovaSection: activeSubject === 'machova' ? machovaSection : savedMachovaSection(),\n    subjects,\n  };")
    replace("(backup.ukSection!==undefined && backup.ukSection!=='all' && !ukTopics.has(backup.ukSection))", "(backup.ukSection!==undefined && backup.ukSection!=='all' && !ukTopics.has(backup.ukSection)) || (backup.machovaSection!==undefined && backup.machovaSection!=='all' && !machovaTopics.has(backup.machovaSection))")
    replace("if(['muni','uk'].includes(id) && saved===undefined && backup.activeSubject!==id)continue;", "if(['muni','uk','machova'].includes(id) && saved===undefined && backup.activeSubject!==id)continue;")
    replace("if (['budejovice','muni','uk'].includes(id) && Object.hasOwn(saved, 'sections'))", "if (['budejovice','muni','uk','machova'].includes(id) && Object.hasOwn(saved, 'sections'))")
    replace("const topic = (id==='muni'?muniTopics:id==='uk'?ukTopics:schoolTopics).get(section);", "const topic = (id==='muni'?muniTopics:id==='uk'?ukTopics:id==='machova'?machovaTopics:schoolTopics).get(section);")
    replace("updates.set('uk-section',backup.ukSection || 'all');", "updates.set('uk-section',backup.ukSection || 'all');\n  updates.set('machova-section',backup.machovaSection || 'all');")
    return s
