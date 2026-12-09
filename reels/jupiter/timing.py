import json
seg=[(0,"Em agosto de 2011,"),(1.68,"cinco amigos que cresceram juntos sonhando"),(4.16,"pra uma missão secreta em Júpiter."),(6.12,"Só um deles voltou vivo."),
(8.12,"Desde crianças, Speed, CaseOh, KreekCraft, Joe e Jynxzi eram inseparáveis."),(15.48,"Quando a NASA abriu o projeto secreto de exploração tripulada,"),
(19.12,"eles treinaram anos escondidos do público."),(21.52,"Em 2011, o mundo achou que o foguete levava apenas uma sonda vazia…"),
(25.88,"mas os cinco estavam lá dentro, rumo ao maior planeta do Sistema Solar."),(30.32,"Tudo correu bem até eles cruzarem as nuvens superiores de Júpiter."),
(34.04,"Naquele segundo, o rádio morreu."),(36.28,"Foram setenta e duas horas de silêncio"),(38.72,"absoluto, até a caixa-preta enviar um único áudio de emergência."),
(42.92,"Na gravação, o Speed grita desesperado dizendo que tem algo dentro do casco."),(47.48,"O Joe relata que o corredor inteiro está tomado por chaves flutuantes observando eles."),
(52.64,"Em menos de dois minutos, os sinais vitais de quatro deles simplesmente zeraram."),(57.32,"Apenas o CaseOh conseguiu alcançar a cápsula de emergência."),
(60.72,"Quando foi resgatado à deriva,"),(62.68,"ele se recusou a dizer uma única palavra sobre o que viu lá dentro."),(66.64,"A NASA trancou os arquivos,"),
(68.48,"apagou os nomes da história e disse ao mundo que nenhum humano jamais foi a Júpiter."),(73.32,"Mas os áudios da caixa-preta vazaram…"),
(75.76,"e até hoje, ninguém explica o que realmente mora debaixo das nuvens de Júpiter.")]
sil=[(3.87,4.2),(5.78,6.2),(15.15,15.54),(18.84,19.17),(25.57,25.92),(29.97,30.4),(33.70,34.07),(35.89,36.32),(38.37,38.72),(42.58,42.95),(47.12,47.49),(52.33,52.68),(60.47,60.77),(62.29,62.72),(66.35,66.65),(68.13,68.51),(72.92,73.34),(75.36,75.8),(79.9,80.25)]
END=80.25;words=[]
for i,(s,txt) in enumerate(seg):
    e=seg[i+1][0] if i+1<len(seg) else END
    for a,b in sil:
        if s<a<e and b>=e-.05: e=a
    if i==0: s=0.15
    if i==1: s=max(s,1.75)
    ws=txt.split(); L=[len(w)+2 for w in ws]; tot=sum(L); t=s
    for w,l in zip(ws,L):
        d=(e-s)*l/tot; words.append({'w':w,'s':round(t,3),'e':round(t+d,3),'line':i}); t+=d
json.dump(words,open('audio/words.json','w'))
open('web/words.js','w').write('const WORDS='+json.dumps(words,ensure_ascii=False)+';')
open('web/warp.js','w').write('window.WARP=null;')
print(len(words))
