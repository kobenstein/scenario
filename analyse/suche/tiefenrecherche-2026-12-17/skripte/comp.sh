while read h; do
  yt-dlp --flat-playlist -j --playlist-end 150 "https://www.youtube.com/$h/videos" 2>/dev/null | python3 -c "
import sys,json
for l in sys.stdin:
  d=json.loads(l); print(json.dumps({'ch':'$h','t':d.get('title'),'v':d.get('view_count'),'dur':d.get('duration'),'id':d.get('id')}))" >> raw/competitor_videos.jsonl
  sleep 1
done < comp.txt
