from pathlib import Path
import json

# Shared row format for question batches (from batch UK 151 / LF MU 151 on):
# subject|chapter|source item|printed page|prompt|correct|distractor|distractor|distractor|explanation|memory aid
# The correct answer is rotated to position (id-1) % 4, as in the earlier batches.

def build(rows, start, counts, out, school, n=50):
    bank=[]
    for i,line in enumerate(rows.strip().splitlines(),start):
        parts=line.split('|')
        assert len(parts)==11,(i,line[:60])
        subject,chapter,number,page,prompt,correct,d1,d2,d3,explanation,memory=parts
        options=[correct,d1,d2,d3]
        answer=(i-1)%4
        options.insert(answer,options.pop(0))
        if school=='uk':
            item=number if subject=='Chemie' else ('úloha '+number if subject=='Fyzika' else 'otázka '+number)
            ref=f'UK · {subject} · {chapter} · {item}' + ('' if subject=='Chemie' else f' · str. {page}')
        else:
            ref=f'LF MU · {subject} · {chapter} {number} · str. {page}'
        bank.append(dict(id=i,subject=subject,category=subject+' · '+chapter,bookRef=ref,sourcePages=page,sourceItem=number,question=prompt,options=options,answer=answer,title=correct,paragraphs=[explanation],memory=memory))
    assert len(bank)==n and bank[-1]['id']==start+n-1
    assert [sum(q['subject']==s for q in bank) for s in ('Fyzika','Chemie','Biologie')]==counts,[sum(q['subject']==s for q in bank) for s in ('Fyzika','Chemie','Biologie')]
    for q in bank: assert len(set(q['options']))==4 and q['options'][q['answer']]==q['title']
    assert len({q['question'] for q in bank})==n
    Path(__file__).with_name(out).write_text(json.dumps(bank,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')

# Exam format of 2. LF UK (from UK 738 on): options stay in the book order a-d, any number of them
# can be correct (also none). Row format:
# subject|chapter|source item|printed page|prompt|a|b|c|d|correct letters (e.g. abd, or - for none)|explanation|memory aid
def build_multi(rows, start, counts, out, n=50):
    bank=[]
    for i,line in enumerate(rows.strip().splitlines(),start):
        parts=line.split('|')
        assert len(parts)==12,(i,line[:60])
        subject,chapter,number,page,prompt,a,b,c,d,letters,explanation,memory=parts
        answers=[] if letters=='-' else ['abcd'.index(x) for x in letters]
        assert answers==sorted(set(answers)),(i,letters)
        names=['ABCD'[x] for x in answers]
        title='Správně: '+(', '.join(names[:-1])+' a '+names[-1] if len(names)>1 else names[0]) if names else 'Žádná z možností není správná'
        item=number if subject=='Chemie' else ('úloha '+number if subject=='Fyzika' else 'otázka '+number)
        ref=f'UK · {subject} · {chapter} · {item}' + ('' if subject=='Chemie' else f' · str. {page}')
        bank.append(dict(id=i,subject=subject,category=subject+' · '+chapter,bookRef=ref,sourcePages=page,sourceItem=number,question=prompt,options=[a,b,c,d],answer=answers[0] if answers else 0,answers=answers,title=title,paragraphs=[explanation],memory=memory))
    assert len(bank)==n and bank[-1]['id']==start+n-1
    assert [sum(q['subject']==s for q in bank) for s in ('Fyzika','Chemie','Biologie')]==counts,[sum(q['subject']==s for q in bank) for s in ('Fyzika','Chemie','Biologie')]
    for q in bank: assert len(set(q['options']))==4 and '|' not in q['question']
    assert len({q['question'] for q in bank})==n
    Path(__file__).with_name(out).write_text(json.dumps(bank,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')

# Exam format of LF MU (from LF MU 770 on): options stay in the book order a-d and exactly one
# or none is correct; key e means "žádná odpověď není správná" (stored as answer 4). Row format:
# subject|chapter|source item|printed page|prompt|a|b|c|d|key (a-e)|explanation|memory aid
NONE_TITLE='Žádná odpověď není správná'

def build_muni_exam(rows, start, counts, out, n=50):
    bank=[]
    for i,line in enumerate(rows.strip().splitlines(),start):
        parts=line.split('|')
        assert len(parts)==12,(i,line[:60])
        subject,chapter,number,page,prompt,a,b,c,d,key,explanation,memory=parts
        assert key in 'abcde' and len(key)==1,(i,key)
        answer='abcde'.index(key)
        options=[a,b,c,d]
        title=NONE_TITLE if answer==4 else options[answer]
        ref=f'LF MU · {subject} · {chapter} {number} · str. {page}'
        bank.append(dict(id=i,subject=subject,category=subject+' · '+chapter,bookRef=ref,sourcePages=page,sourceItem=number,question=prompt,options=options,answer=answer,title=title,paragraphs=[explanation],memory=memory))
    assert len(bank)==n and bank[-1]['id']==start+n-1
    assert [sum(q['subject']==s for q in bank) for s in ('Fyzika','Chemie','Biologie')]==counts,[sum(q['subject']==s for q in bank) for s in ('Fyzika','Chemie','Biologie')]
    for q in bank: assert len(set(q['options']))==4 and '|' not in q['question']
    assert len({q['question'] for q in bank})==n
    Path(__file__).with_name(out).write_text(json.dumps(bank,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')

# Biologie člověka pro učitele (J. Machová, from machova 1 on): own single-answer questions based on the
# exposition of the book. Row format:
# section key|chapter|printed page|prompt|correct|distractor|distractor|distractor|explanation|memory aid
# The correct answer is rotated to position (id-1) % 4, as in the earlier batches.
def build_book(rows, start, out, n=50):
    from machova_integration import SECTIONS
    names=dict(SECTIONS)
    bank=[]
    for i,line in enumerate(rows.strip().splitlines(),start):
        parts=line.split('|')
        assert len(parts)==10,(i,line[:60])
        section,chapter,page,prompt,correct,d1,d2,d3,explanation,memory=[p.strip() for p in parts]
        assert section in names,(i,section)
        options=[correct,d1,d2,d3]
        answer=(i-1)%4
        options.insert(answer,options.pop(0))
        ref=f'Machová · {chapter} · str. {page}'
        bank.append(dict(id=i,section=section,subject=names[section],category=names[section]+' · '+chapter,bookRef=ref,sourcePages=page,sourceItem='str. '+page,question=prompt,options=options,answer=answer,title=correct,paragraphs=[explanation],memory=memory))
    assert len(bank)==n and bank[-1]['id']==start+n-1,(len(bank),n)
    for q in bank: assert len(set(q['options']))==4 and q['options'][q['answer']]==q['title'] and q['paragraphs'][0] and q['memory']
    assert len({q['question'] for q in bank})==n
    Path(__file__).with_name(out).write_text(json.dumps(bank,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')

# Přehled středoškolské chemie a fyziky (from prehled 1 on): own single-answer questions based on the
# exposition of both books. Row format (paragraphs of the explanation are separated by ¶):
# subsection key|chapter|printed page|prompt|correct|distractor|distractor|distractor|explanation|memory aid
# The correct answer is rotated to position (id-1) % 4, as in the earlier batches.
def build_prehled(rows, start, out, n=50):
    from prehled_integration import SUBSECTIONS
    bank=[]
    for i,line in enumerate(rows.strip().splitlines(),start):
        parts=[p.strip() for p in line.split('|')]
        assert len(parts)==10,(i,len(parts),line[:80])
        section,chapter,page,prompt,correct,d1,d2,d3,explanation,memory=parts
        assert section in SUBSECTIONS,(i,section)
        _,_,author,name=SUBSECTIONS[section]
        options=[correct,d1,d2,d3]
        answer=(i-1)%4
        options.insert(answer,options.pop(0))
        bank.append(dict(id=i,section=section,subject=name,category=name+' · '+chapter,bookRef=f'{author} · {chapter} · str. {page}',sourcePages=page,sourceItem='str. '+page,question=prompt,options=options,answer=answer,title=correct,paragraphs=[p.strip() for p in explanation.split('¶')],memory=memory))
    assert len(bank)==n and bank[-1]['id']==start+n-1,(len(bank),n)
    for q in bank: assert len(set(q['options']))==4 and all(q['options']) and all(q['paragraphs']) and q['memory'],q['id']
    assert len({q['question'] for q in bank})==n
    Path(__file__).with_name(out).write_text(json.dumps(bank,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
