import json,csv
rows={r['kw']:r for r in json.load(open('scored.json'))}
FAM=[
("AI 2027","ai 2027|ai in 2027|predictions 2027|ai predictions 2027|ai 2027 predictions|ai trends 2027|ai 2027 a realistic scenario|daniel kokotajlo|superintelligence 2027"),
("Zukunft der KI","ai future|future of ai|the future of ai|ai predictions|future technology|ai timeline|human future|future of humanity|ai civilization|ai revolution|future explained|ai 2040|ai 2041"),
("KI und Jobs","ai jobs|jobs ai will replace|ai taking jobs|ai replacing jobs|ai and jobs|will ai replace jobs|will ai take my job|which jobs will ai replace|ai replacing humans|ai unemployment|ai job loss|job displacement|ai layoffs|robots taking jobs|will ai replace|ai replace jobs|what happens when ai takes all jobs|jobs ai can't replace|ai proof jobs"),
("Sichere Jobs / Arbeit der Zukunft","future jobs|future of jobs|future of work|entry level jobs|gen z jobs|white collar jobs|blue collar jobs|ai jobs 2030|one person company|four day work week|4 day work week|will ai replace engineers|will ai replace software engineers|will ai replace teachers"),
("KI-Übernahme","ai takeover|ai takeover scenario|ai taking over|ai control|rogue ai|ai apocalypse|ai scenario|ai war|ai warfare|will ai take over|will ai kill us|ai doomsday|ai takes over|will ai take over the world"),
("KI-Risiko und Sicherheit","ai safety|ai risk|ai risks|ai threat|ai extinction|human extinction|ai warning|ai whistleblower|ai alignment|ai pause|ai regulation|ai governance|who controls ai"),
("AGI und Superintelligenz","agi|what is agi|agi explained|artificial general intelligence|agi timeline|superintelligence|super intelligence|ai superintelligence|artificial superintelligence|recursive self improvement|self improving ai|ai self improvement|intelligence explosion"),
("Singularität","singularity|ai singularity|technological singularity|what is singularity|singularity is here"),
("Leben 2030","ai 2030|life in 2030|world in 2030|future 2030"),
("Welt 2050/2100","world in 2050|life in 2050|living in 2050|2050 future world|world in 2040|earth 2100|life in 2100|future world|ai in 2050|future 2050|world 2050|life in 2040|2040|future cities|future city|future home|future living"),
("AI 2028","ai 2028|2028 election"),
("Länder 2050","america 2050|japan 2050"),
("Zukunftsbilder (Utopie/Dystopie/Kardashev)","utopia|dystopia|dystopian future|kardashev scale|mars colony"),
("Humanoide Roboter","humanoid robot|humanoid robots|optimus robot|ai robots|rise of the robots|tesla optimus|china robots|china humanoid robot|home robot|figure robot|future robots|military robots|robotaxi"),
("KI-Bewusstsein und KI-Gott","ai consciousness|is ai conscious|self aware ai|is ai self aware|ai god|digital god|simulation theory"),
("KI-Wirtschaft und Geld","ai economy|future economy|future of money|ai bubble|ai winter|tech billionaires|deflation|cost of living crisis|ai data centers"),
("Ungleichheit und Grundeinkommen","ai inequality|wealth inequality|middle class disappearing|techno feudalism|universal basic income|universal high income|ubi|guaranteed income|post scarcity"),
("Rente und Ruhestand","retire early|early retirement"),
("Mensch-Upgrade","neuralink|mind uploading|digital immortality|immortality|longevity|transhumanism|post human"),
("Langlebigkeit","reverse aging|anti aging|live forever|healthy aging|longevity science|biological age"),
("KI-Entdeckungen","cancer cure|ai drug discovery|ai discovery|ai scientific discovery|ai doctor|drug discovery|crispr|ai math|ai mathematics|ai physics|alphafold|protein folding"),
("KI-Begleiter und Bildung","ai companion|ai companions|ai relationship|ai companion loneliness"),
("KI in Bildung und Schule","ai in education|future of education|ai education|ai in schools"),
("Sinn und Spiritualität","meaning of life|purpose of life|how to find purpose|man's search for meaning|free will|spiritual ai|ai spirituality"),
("Gesellschaft und Demokratie","deepfakes|deepfake|ai surveillance|china surveillance|ai and democracy|ai ban|ai protest|data center protests"),
("Geburten und Bevölkerung","birth rate|population collapse|population decline"),
("Energie","nuclear fusion|fusion energy|clean energy|ai energy|energy grid"),
("KI-Wettrennen","ai race|china ai race"),
("Format-Begriffe","ai documentary|artificial intelligence documentary|ai explained|how ai works"),
]
P="bryan johnson|david sinclair|michio kaku|brian cox|bill gates ai|mustafa suleyman|andrej karpathy|peter thiel|marc andreessen|jordan peterson ai|sam harris ai|neil degrasse tyson ai|the coming wave|geoffrey hinton|godfather of ai|roman yampolskiy|mo gawdat|ray kurzweil|kurzweil|nick bostrom|yuval noah harari|demis hassabis|dario amodei|ilya sutskever|yann lecun|eliezer yudkowsky|tristan harris|eric schmidt|peter diamandis|sam altman"
for p in P.split('|'): FAM.append(("Person: "+p,p))
out=[]
used=set()
for name,ks in FAM:
    ts=[rows[k] for k in ks.split('|') if k in rows]; used|={t['kw'] for t in ts}
    if not ts: continue
    for key in('now','s12'):
        ts.sort(key=lambda r:-r[key])
    def agg(key):
        s=sorted((t[key] for t in ts),reverse=True); return round(s[0]+0.3*sum(s[1:4]),1)
    lead_now=max(ts,key=lambda r:r['now']); lead12=max(ts,key=lambda r:r['s12'])
    vsum=max(t["vol"]*t["I"] for t in ts); v12=max(t["V12"]*t["I"] for t in ts)
    out.append(dict(fam=name,now=agg('now'),s12=agg('s12'),lead_now=lead_now['kw'],lead12=lead12['kw'],vol_eff=int(vsum),v12_eff=int(v12),n=len(ts),
      terms=[t['kw'] for t in sorted(ts,key=lambda r:-r['vol'])]))
print('nicht zugeordnet:',set(rows)-used)
json.dump(out,open('families.json','w'),indent=1)
for key in('now','s12'):
    print('==',key)
    for f in sorted(out,key=lambda f:-f[key])[:18]:
        print(f"{f[key]:7} {f['fam']:34} lead={f['lead_now'] if key=='now' else f['lead12']:28} eff={f['vol_eff']//1000}k v12={f['v12_eff']//1000}k")
