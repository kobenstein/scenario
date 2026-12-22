import sys,json,subprocess,numpy as np
from faster_whisper import WhisperModel
src,out=sys.argv[1],sys.argv[2]
raw=subprocess.run(["ffmpeg","-v","error","-i",src,"-ac","1","-ar","16000","-f","s16le","-"],capture_output=True,check=True).stdout
a=np.frombuffer(raw,np.int16).astype(np.float32)/32768
m=WhisperModel("base.en",device="cpu",compute_type="int8",cpu_threads=4)
segs,_=m.transcribe(a,word_timestamps=True,vad_filter=False)
w=[]
for s in segs:
  for x in s.words: w.append([x.word.strip(),round(x.start,2),round(x.end,2)])
json.dump({"words":w},open(out,"w"))
print(out,len(w),flush=True)
