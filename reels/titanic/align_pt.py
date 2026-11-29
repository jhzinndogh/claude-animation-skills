# Portuguese word timing: spread each line's words over its measured duration, weighted by vowel groups and pauses.
import json, re, soundfile as sf, numpy as np
lines = json.load(open('script.json')); meta = json.load(open('audio/lines.json'))
words = []
for m in meta:
    a, sr = sf.read(f"audio/line_{m['i']:02d}.wav")
    ws = m['text'].split()
    wt = []
    for w in ws:
        v = len(re.findall(r'[aeiouáéíóúâêôãõà]+', w.lower())) or 1
        wt.append(v + .6 + (1.6 if re.search(r'[,?.!]$', w) else 0))
    tot = sum(wt); t = m['start']; D = m['dur'] - .05
    for w, k in zip(ws, wt):
        d = D * k / tot
        words.append({'w': w, 's': round(t, 3), 'e': round(t + d * (.8 if re.search(r'[,?.!]$', w) else 1), 3), 'line': m['i']})
        t += d
a, sr = sf.read('audio/vo.wav'); dur = len(a) / sr
json.dump(words, open('audio/words_new.json', 'w'), indent=0)
open('web/words.js', 'w').write('const WORDS=' + json.dumps(words, ensure_ascii=False) + ';')
open('web/warp.js', 'w').write('window.WARP=' + json.dumps({'anchors': [[0, 0], [dur, dur]], 'old_end': dur, 'new_end': dur}) + ';')
for w in words: print(f"{w['w']}@{w['s']:.2f}", end=' ')
