import json,re
r=json.load(open('raw/vidiq_all.json'))
T=r'superintelligen|super intelligence|\bagi\b|\basi\b|singularity|takeover|taking over|take over|replace|replacing|\b20(26|27|28|29|30|35|40|50)\b|\b2100\b|predict|timeline|forecast|risk|safety|extinct|apocalypse|\bwar\b|warfare|\brace\b|doom|warning|warn|whistleblower|conscious|self aware|sentient|\bgod\b|religion|econom|bubble|inequal|unemploy|layoff|capitalis|\bubi\b|basic income|high income|guaranteed income|abundance|scarcity|post labor|post-labor|robot|humanoid|optimus|neuralink|brain|longevity|aging|immortal|cure|cancer|disease|discover|scien|companion|relationship|children|education|billionaire|control|regulat|alignment|rogue|explained|documentary|future|jobs|job|work|humanity|human|civilization|intelligence explosion|self improv|godfather|upload|digital immortality|transhuman|simulation|world in|life in|earth|threat|dangerous|danger|pause|ethics|governance|power|end of|utopia|dystopia|bunker|scenario|what happens|will ai|is ai|can ai|when will'
P=r'hinton|sutskever|gawdat|yampolskiy|kurzweil|bostrom|harari|tegmark|hassabis|amodei|altman|lecun|yudkowsky|kokotajlo|schmidt|tristan harris|diamandis|leahy|jack clark|aschenbrenner|bregman|marcus'
X=r'tutorial|make money|generator|\btools?\b|coding|code\b|prompt|side hustle|dropship|shopify|course|editing|animation|astra|duet|gemini 4|nano banana|happywan|seedance|kling|funny|songs?\b|energy drink|minecraft|roblox|for kids|cartoon|\bstock|trading|crypto|etf|music|movie|trailer|film\b|short film|game|gaming|meditation|subliminal|frequency|affirmation|binaural|hindi|telugu|tamil|india|pakistan|urdu|bangla|fortnite|anime|story\b|stories|interview questions|resume|salary|work from home|online jobs|remote|freelanc|internship|agency|business ideas|passive income|chatgpt|claude|copilot|opus|fable|grok|deepseek|llama|qwen|glm|kimi|mythos|sol\b|safety glasses|safety operator|ad\b|ipo|vs\b'
c=[]
for k,x in r.items():
    if not x['vol'] or x['vol']<3000: continue
    if re.search(X,k): continue
    if not (re.search(T,k) or re.search(P,k)): continue
    if len(k.split())<2 and not re.search(P+r'|superintelligence|singularity|agi|transhumanism|immortality|longevity|neuralink|robots|2050|2027|2030|2100',k): continue
    c.append(x)
c.sort(key=lambda x:-x['vol'])
json.dump(c,open('raw/candidates_auto.json','w'),indent=0)
print(len(c))
print('; '.join(f"{x['kw']}={x['vol']//1000}k/{x['comp']}/{'' if x['growth'] is None else int(x['growth'])}" for x in c))
