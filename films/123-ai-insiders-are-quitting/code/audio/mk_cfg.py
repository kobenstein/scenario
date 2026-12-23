import json
P='https://www.youtube.com/watch?v='
def c(i,a,b,sp,role,src,url,t0,cues,lt,amp='gruen',**k):
    return {'ampel':amp,'file':f'{i}.mp4','in':a,'out':b,'len':None,'speaker':sp,'role':role,'year':'2026','src':src,'transcript':' '.join(cues),'cues':cues,
      'align':[x.lower().replace(',','').replace('.','').replace('?','').replace('’',"'").replace('-',' ') for x in cues],'source':src,'url':P+url,'lower_third':lt,'src_start':round(t0+a,2),'src_end':round(t0+b,2),**k}
import json as J
src={x['id']:x for x in (lambda d:d if isinstance(d,list) else d['clips'])(J.load(open('/mnt/project-files/scenario/film-123-insiders/clips-kandidaten.json')))}
S='ORIGINAL FOOTAGE'
C={
'C2':c('C2',.10,6.12,'Neel Nanda','Then at Google DeepMind','Palisade Research · 29 Sep 2026','J38ot52b2-E',0,['If I did not believe','that my work was directly reducing','these existential risks,','I would quit.'],f'NEEL NANDA · THEN AT GOOGLE DEEPMIND · {S}'),
'C4':c('C4',.13,10.22,'Jacob Coxon','Former OpenAI and Anthropic researcher','Stanford · 13 Nov 2026','UggJMQskOj8',0,['They think, well, if there really','was smoke or a fire,','people would be, like,','running out of the building','rather than continuing to stay in','what they consider to be','a doomed fight.'],f'JACOB COXON · FORMER ANTHROPIC RESEARCHER · {S}'),
'C5':c('C5',.32,4.38,'Arvind Narayanan','Professor, Princeton University','Plain English with Derek Thompson · 25 Sep 2026','8a-08uMl5Js',0,["We don't think it's an emergency,",'but we do think','there is urgency.'],f'ARVIND NARAYANAN · PRINCETON · {S}','gelb',crop='right tile (speaker only)'),
'C10':c('C10',.15,7.2,'Daniel Kokotajlo','Former OpenAI researcher','US Senate hearing · 1 Oct 2026','kwx4Imv0dds',0,["We don't need to slow down",'everything, but in particular,','we need to slow down','this mad scramble towards','recursively self-improving AIs.'],f'DANIEL KOKOTAJLO · US SENATE · {S}'),
'C8':c('C8',.0,9.35,'Paul Christiano','OpenAI Foundation board, speaking for himself','Dwarkesh Patel · 16 Nov 2026','SyHM5hNPAEo',0,["But you're on OpenAI's board.","It's very important","in this conversation that I'm not",'speaking as an OpenAI','board member.',"But you are on OpenAI's board.",'That is a true fact','about the world.'],f'PAUL CHRISTIANO WITH DWARKESH PATEL · {S}','gelb'),
'C6':c('C6',.0,7.65,'Jacob Coxon','Former OpenAI and Anthropic researcher','Stanford · 13 Nov 2026','UggJMQskOj8',0,['And even if we were','to slam down the brakes,','I think, like, present-day models','would deliver tremendous','benefits already.'],f'JACOB COXON · FORMER ANTHROPIC RESEARCHER · {S}',pic_in=.24),
'C3':c('C3',.2,6.75,'Neel Nanda','Then at Google DeepMind','Palisade Research · 29 Sep 2026','J38ot52b2-E',0,['But I do think that','if we were able to pace','things correctly,','these largely seem like','solvable technical problems.'],f'NEEL NANDA · THEN AT GOOGLE DEEPMIND · {S}')}
C['C5']['starts']=[.52,2.42,3.02]
C['C10']['starts']=[.05,.84,2.56,3.42,5.46]
C['C8']['starts']=[.05,3.52,4.16,5.34,6.2,6.45,7.72,8.42]
for k,v in C.items():
    s=src[k]; v['src_start']=s.get('in',s.get('start'));v['src_end']=s.get('out',s.get('end'));v['einordnung']='lead sentence in the VO before the clip'
json.dump(C,open('clips_cfg.json','w'),indent=1,ensure_ascii=False)
