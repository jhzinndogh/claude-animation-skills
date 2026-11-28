# Portuguese word timings from Kokoro's per-line takes (Parakeet is English-only): split each line's
# span by vowel-group weight, refined by the line's own energy envelope.
import json, re, numpy as np, soundfile as sf
lines = json.load(open('audio/lines.json')); a, sr = sf.read('audio/vo.wav')
words = []
for L in lines:
    seg, _ = sf.read(f"audio/line_{L['i']:02d}.wav")
    ws = L['text'].split()
    wt = [max(1, len(re.findall(r'[aeiouáéíóúâêôãõà]+', w.lower()))) + .35 + (.9 if w[-1] in ',.?!' else 0) for w in ws]
    # voiced-time cumulative curve so pauses don't count
    hop = int(.01 * sr); e = np.array([np.sqrt(np.mean(seg[i:i+hop]**2)) for i in range(0, len(seg) - hop, hop)])
    v = (e > .02).astype(float) + 1e-3; cv = np.cumsum(v) / v.sum()
    tw = np.cumsum([0] + wt) / sum(wt)
    for k, w in enumerate(ws):
        i0 = np.searchsorted(cv, tw[k] * .999); i1 = np.searchsorted(cv, tw[k+1] * .999)
        words.append({'w': w, 's': round(L['start'] + i0 * .01, 3), 'e': round(L['start'] + i1 * .01, 3), 'line': L['i']})
dur = len(a) / sr
json.dump(words, open('audio/words_new.json', 'w'), indent=0); json.dump(words, open('audio/words_ref.json', 'w'), indent=0)
warp = {'anchors': [[w['s'], w['s']] for w in words], 'old_end': words[-1]['e'], 'new_end': dur}
json.dump(warp, open('audio/warp.json', 'w'))
open('web/words.js', 'w').write('const WORDS=' + json.dumps(words, ensure_ascii=False) + ';')
open('web/warp.js', 'w').write('window.WARP=' + json.dumps(warp) + ';')
print(dur); print(' '.join(f"{w['w']}@{w['s']:.2f}" for w in words))
