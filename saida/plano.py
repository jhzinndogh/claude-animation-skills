"""Nesse mundo, ninguém pode sair de casa (criaturas sem rosto nos portões). Narração do usuário, ~110 s."""
import math, os
import skia
from personagem import Personagem
from cena import Plano, Ator
import cena, cenarios
from cenarios import CHAO, carimbo, raios, brilhos, _grad_v, _glow, _rect
from core import (seg, ease_out, ease_io, back_out, oval, rrect, blob, limb, poly, fill, stroke, shade,
                  font, text_outlined, INK, lerp, clamp)
from receitas import *

ESTILO = "noite"

# ---------------------------------------------------------------- legendas só nos momentos importantes
JANELAS = [(0, 6), (20, 27), (192, 204), (205, 207), (284, 295), (304, 312), (327, 341)]
_draw_orig = cena.Legenda.draw
def _draw_sel(self, cv, t, y=None):
    for a, b in JANELAS:
        if self.tm[a][0] - 0.05 <= t <= self.tm[b][1] + 0.4:
            return _draw_orig(self, cv, t, y)
cena.Legenda.draw = _draw_sel

# ---------------------------------------------------------------- cenário: rua de casas à noite
CASAS = [-180, 300, 780, 1260]          # centro de cada casa / portão
MINHA = 300
CALCADA = 1400                          # pés das criaturas

def rua_casas(cv):
    import random
    rnd = random.Random(11)
    L, T_, R = -420, -300, 1500
    _grad_v(cv, L, T_, R, 1250, ["#07070f", "#141530", "#2a2448", "#4a3558"], [0, .4, .8, 1])
    for _ in range(80):
        cv.drawCircle(L + rnd.random() * 1920, T_ + rnd.random() * 700, rnd.choice([1.5, 2, 2.5]), fill("#dfe6ff", rnd.randint(60, 200)))
    _glow(cv, 900, 180, 90, "#cfd8ff", 70)
    cv.drawCircle(900, 180, 46, fill("#e8ecff"))
    for i, cx in enumerate(CASAS):
        cor = ["#5d5a78", "#6f5f6a", "#56657a", "#6a5f7f"][i]
        _rect(cv, cx - 235, 640, cx + 235, 1340, cor)
        cv.drawPath(poly([(cx - 260, 650), (cx, 470), (cx + 260, 650)]), fill(shade(cor, .6)))
        cv.drawPath(poly([(cx - 260, 650), (cx, 470), (cx + 260, 650)]), stroke(INK, 6))
        cv.drawRect(skia.Rect(cx - 235, 640, cx + 235, 1340), stroke(INK, 6))
        for wx, wy in [(cx - 150, 720), (cx + 60, 720), (cx - 150, 950), (cx + 60, 950)]:
            rrect(cv, wx, wy, 90, 120, 4, "#1b1626", 5)
            if not (cx == MINHA):
                for k, dy in enumerate([20, 62, 96]):   # tábuas pregadas
                    cv.save(); cv.translate(wx + 45, wy + dy); cv.rotate(-12 + 14 * k)
                    rrect(cv, -58, -10, 116, 20, 3, "#8a6a48", 4); cv.restore()
            else:
                _rect(cv, wx + 4, wy + 4, wx + 86, wy + 116, "#ffcf7a", 200)
        rrect(cv, cx - 65, 1080, 130, 260, 6, shade(cor, .45), 6)        # porta
        cv.drawCircle(cx + 40, 1220, 7, fill("#d8b45a"))
    # muro + grades com portão
    _rect(cv, L, 1300, R, 1340, "#3c3548")
    for x in range(L, R, 34):
        if any(abs(x - c) < 75 for c in CASAS):
            continue
        cv.drawLine(x, 1180, x, 1305, stroke("#1a1622", 7))
    cv.drawLine(L, 1185, R, 1185, stroke("#1a1622", 8))
    for c in CASAS:
        for x in (c - 78, c + 78):
            rrect(cv, x - 12, 1150, 24, 170, 4, "#2a2433", 5)
    _rect(cv, L, 1340, R, 1420, "#77738a")                               # calçada
    cv.drawLine(L, 1420, R, 1420, stroke(INK, 6))
    _rect(cv, L, 1424, R, 2300, "#2b2836")                               # asfalto
    for x in range(L, R, 260):
        _rect(cv, x, 1700, x + 140, 1716, "#c9c39a", 170)
    for px in (40, 1040):                                                 # postes
        _rect(cv, px - 9, 700, px + 9, 1420, "#1d1a24")
        _glow(cv, px, 700, 120, "#ffd98a", 110)
        cv.drawCircle(px, 700, 16, fill("#ffe9b0"))

cenarios.CENARIOS["rua_casas"] = rua_casas

# ---------------------------------------------------------------- criatura
PRETO = "#0b0a10"
ARO = "#6d5c97"

def criatura(cv, x, y, s, t, st):
    st = st or {}
    vira = st.get("vira", 0.0)          # -1..1 cabeça virada para esquerda/direita
    rot = st.get("cabeca_rot", 0.0)
    a = st.get("alfa", 1.0)
    if a < 1: cv.saveLayerAlpha(None, int(255 * a))
    oval(cv, x, y + 4, 110 * s, 18 * s, "#000000", 0)
    sw = math.sin(t * .6 + x) * 2 * s                                 # quase imóvel
    # pernas
    for dx in (-26, 26):
        limb(cv, [(x + dx * s, y - 390 * s), (x + (dx * 1.2) * s, y - 190 * s), (x + dx * 1.1 * s, y - 6 * s)], 24 * s, PRETO, 5 * s, ARO)
    # tronco torto
    p = skia.Path()
    p.moveTo(x - 85 * s, y - 770 * s); p.quadTo(x - 120 * s + sw, y - 600 * s, x - 45 * s, y - 380 * s)
    p.lineTo(x + 45 * s, y - 380 * s); p.quadTo(x + 100 * s + sw, y - 620 * s, x + 75 * s, y - 785 * s)
    p.quadTo(x, y - 820 * s, x - 85 * s, y - 770 * s); p.close()
    blob(cv, p, PRETO, 5 * s, ARO)
    # braços longos até o joelho
    for sd in (-1, 1):
        sx = x + sd * 80 * s
        ex = x + sd * (st.get("abre", 0) * 120 + 115) * s
        hx = x + sd * (st.get("abre", 0) * 220 + 95) * s
        hy = y - (190 + st.get("abre", 0) * 260) * s
        limb(cv, [(sx, y - 770 * s), (ex, y - 520 * s), (hx, hy)], 17 * s, PRETO, 5 * s, ARO)
        for f in (-1, 0, 1):
            cv.drawLine(hx, hy, hx + f * 14 * s, hy + 60 * s, stroke(PRETO, 9 * s))
    # pescoço + cabeça lisa
    hx, hy = x + vira * 14 * s, y - 900 * s
    limb(cv, [(x, y - 800 * s), (hx, hy + 40 * s)], 26 * s, PRETO, 5 * s, ARO)
    cv.save(); cv.translate(hx, hy); cv.rotate(rot)
    oval(cv, 0, 0, 56 * s, 74 * s, PRETO, 5 * s, ARO)
    g = fill("#ffffff", 26)
    cv.drawOval(skia.Rect((vira * 26 - 16) * s, -52 * s, (vira * 26 + 12) * s, -10 * s), g)   # brilho liso (sem rosto)
    if st.get("sorriso"):
        k = st["sorriso"]
        m = skia.Path(); m.moveTo(-44 * s, 10 * s); m.quadTo(0, (10 + 50 * k) * s, 44 * s, 10 * s)
        m.quadTo(0, (10 + 20 * k) * s, -44 * s, 10 * s); m.close()
        cv.drawPath(m, fill("#f4f1e8"))
        for i in range(-4, 5):
            cv.drawLine(i * 9 * s, 12 * s, i * 9 * s, (12 + 30 * k * (1 - abs(i) / 6)) * s, stroke("#3a3440", 2.5 * s))
    cv.restore()
    if a < 1: cv.restore()

def bicho(x, escala=1.0, anim=None, st=None, z=-1):
    return Ator(criatura, x, CALCADA, escala, st or {}, anim=anim, z=z)

# ---------------------------------------------------------------- elenco
EU = Personagem("Eu", pele="media", cabelo="curto", cor_cabelo="preto", roupa="camisa", cor_roupa="#e2793b",
                cor_calca="#34507e", cor_sapato="#e8e4dc", olho="castanho", etiqueta=None)
VIZ = Personagem("Vizinho", pele="clara", cabelo="careca_lados", cor_cabelo="grisalho", roupa="camisa",
                 cor_roupa="#5c9a5a", bigode=True, estampa="xadrez", etiqueta=None)
SENHORA = Personagem("Senhora", pele="escura", cabelo="coque", cor_cabelo="grisalho", roupa="vestido",
                     cor_roupa="#8f6fc4", oculos=True, estampa="bolinhas", etiqueta=None)
EXEC = Personagem("Executivo", pele="media", cabelo="liso_lado", cor_cabelo="castanho", roupa="terno",
                  cor_roupa="#2d3a5c", gravata="#c0392b", etiqueta=None)
MOCA = Personagem("Moca", pele="clara", cabelo="rabo", cor_cabelo="ruivo", roupa="polo", cor_roupa="#3fa7a0",
                  sardas=True, etiqueta=None)

def com_mochila(cv, x, y, s, t, st):
    d = 1 if st.get("virado") else -1
    rrect(cv, x + d * 62 * s - 60 * s, y - 330 * s, 120 * s, 190 * s, 26 * s, "#3d7a4a", 6 * s)
    rrect(cv, x + d * 70 * s - 40 * s, y - 250 * s, 80 * s, 60 * s, 14 * s, "#336a40", 4 * s)
    EU.draw(cv, x, y, s, t, st)

def sacola(cv, x, y, s, t, st):
    rrect(cv, x - 48 * s, y - 90 * s, 96 * s, 90 * s, 10 * s, "#f1ead8", 5 * s)
    p = skia.Path(); p.moveTo(x - 26 * s, y - 88 * s); p.quadTo(x, y - 140 * s, x + 26 * s, y - 88 * s)
    cv.drawPath(p, stroke(INK, 6 * s))
    cv.drawCircle(x, y - 44 * s, 16 * s, fill("#e0313b" if st.get("rem") else "#4f9a4f"))

def andando(obj, x0, x1, t0, t1, passo=True):
    def f(cv, x, y, s, t, st):
        k = ease_io(seg(t, t0, t1))
        st = dict(st)
        if passo and t0 <= t <= t1:
            st["pulo"] = st.get("pulo", 0) + abs(math.sin(t * 9)) * 12
        dx = lerp(x0, x1, k)
        (obj.draw if hasattr(obj, "draw") else (lambda *a: obj(*a)))(cv, x + dx, y, s, t, st)
    return f

def sumindo(obj, quando):
    def f(cv, x, y, s, t, st):
        k = seg(t, quando, quando + 0.35)
        if k >= 1: return
        cv.saveLayerAlpha(None, int(255 * (1 - k)))
        cv.save(); cv.translate(x, y); cv.scale(1 - .3 * k, 1 + .25 * k); cv.translate(-x, -y)
        obj.draw(cv, x, y, s, t, st)
        cv.restore(); cv.restore()
    return f

def janela(pessoa):
    """Janela pregada com tábuas; a pessoa espia pela fresta (y = centro da janela)."""
    def f(cv, x, y, s, t, st):
        rrect(cv, x - 190, y - 210, 380, 420, 8, "#4a3a2e", 8)
        cv.save(); cv.clipRect(skia.Rect(x - 170, y - 190, x + 170, y + 190))
        _rect(cv, x - 170, y - 190, x + 170, y + 190, "#120e18")
        _glow(cv, x, y, 160, "#ffcf7a", 60)
        pessoa.draw(cv, x + st.get("dx", 0), y + 470, 1.15, t, st)
        for dy, r in [(-120, -8), (-60, 6), (95, -5), (155, 9)]:
            cv.save(); cv.translate(x, y + dy); cv.rotate(r)
            rrect(cv, -210, -26, 420, 52, 4, "#9a7550", 5)
            cv.drawCircle(-170, 0, 5, fill("#333333")); cv.drawCircle(170, 0, 5, fill("#333333"))
            cv.restore()
        cv.restore()
    return f

def carro(cv, x, y, s, t, st):
    """Lateral de carro escuro; vidro com reflexo. st['rev'] 0..1 revela a silhueta, st['sorri'] 0..1."""
    rrect(cv, x - 520, y - 330, 1040, 420, 60, "#5a1f2a", 7)
    gl = skia.Rect(x - 400, y - 640, x + 400, y - 330)
    p = skia.Path(); p.moveTo(x - 400, y - 330); p.lineTo(x - 300, y - 640); p.lineTo(x + 330, y - 640); p.lineTo(x + 430, y - 330); p.close()
    cv.drawPath(p, fill("#4a1a24")); cv.drawPath(p, stroke(INK, 7))
    g = skia.Path(); g.moveTo(x - 370, y - 350); g.lineTo(x - 285, y - 620); g.lineTo(x + 315, y - 620); g.lineTo(x + 400, y - 350); g.close()
    cv.save(); cv.clipPath(g, doAntiAlias=True)
    _grad_v(cv, x - 400, y - 640, x + 420, y - 330, ["#1b2030", "#0a0b12"])
    rev, sor = st.get("rev", 0), st.get("sorri", 0)
    # reflexo humano (some) e silhueta (aparece)
    cv.saveLayerAlpha(None, int(140 * (1 - rev)))
    EU.draw(cv, x + 10, y + 130, 0.95, t, {"olhos": "preocupado", "boca": "nervoso"})
    cv.restore()
    if rev > 0:
        cv.saveLayerAlpha(None, int(255 * rev))
        criatura(cv, x + 10, y + 400, 1.05, t, {"sorriso": sor})
        cv.restore()
    for k in range(3):
        cv.drawLine(x - 250 + k * 90, y - 640, x - 420 + k * 90, y - 330, stroke("#ffffff", 14 - 4 * k, a=26))
    cv.restore()
    for wx in (x - 300, x + 300):
        oval(cv, wx, y + 90, 110, 110, "#141218", 7); oval(cv, wx, y + 90, 48, 48, "#8d8a96", 5)

def celular(texto_fn=None, vibra=None):
    f_t = font(46, "Montserrat-Black.ttf"); f_m = font(44, "Montserrat-ExtraBold.ttf")
    def h(cv, t, u, d):
        dx = math.sin(t * 90) * 9 if vibra and vibra[0] <= t <= vibra[1] else 0
        cv.save(); cv.translate(540 + dx, 900); cv.rotate(-4 + dx * .2)
        rrect(cv, -300, -560, 600, 1120, 70, "#151318", 10)
        _grad_v(cv, -270, -520, 270, 520, ["#22263a", "#0e0f18"])
        cv.drawString("VIZINHO DA FRENTE", -230, -420, f_t, fill("#ffffff"))
        if texto_fn:
            linhas = texto_fn(t)
            if linhas:
                hh = 40 + 62 * len(linhas)
                rrect(cv, -240, -340, 480, hh, 30, "#3a7bd5", 0)
                for i, l in enumerate(linhas):
                    cv.drawString(l, -210, -270 + i * 62, f_m, fill("#ffffff"))
        cv.restore()
    return h

def preto_final(t_fim):
    def h(cv, t, u, d):
        if t >= t_fim:
            cv.drawRect(skia.Rect(0, 0, 1080, 1920), fill("#000000"))
    return h

def ondas(x, y, t0):
    def f(cv, t, u, d):
        for k in range(4):
            r = ((t - t0) * 260 + k * 110) % 440
            cv.drawCircle(x, y, 60 + r, stroke("#8f7cff", 6, a=int(200 * (1 - r / 440))))
    return f

# ---------------------------------------------------------------- planos
def planos(T, em):
    w = lambda i: T[i][0]
    W = lambda a, b: (w(a), T[b][1])
    P = []
    todos = lambda an=None, exc=(MINHA,): [bicho(c, 1.0, an) for c in CASAS if c not in exc]

    # GANCHO
    P.append(Plano("rua_casas", todos(), ate=1, dof=1, cam=[(0, 540, 1050, 1.05, 0), (1, 560, 1060, 1.15, 0)],
                   nota="CÂMERA: rua inteira à noite, criaturas pretas em cada portão | empurrão lento"))
    P.append(Plano("rua_casas", [Ator(janela(VIZ), 540, 980, 1, {"olhos": "preocupado", "olhar": (.6, .2), "boca": "triste"})],
                   ate=6, dof=2, legenda_y=1640, cam=[(0, 540, 980, 2.0, -4), (1, 540, 990, 2.2, -5)],
                   nota="CÂMERA: close na janela pregada, holandês | vizinho espia pela fresta"))
    P.append(Plano("rua_casas", todos(), ate=11, entrada="chicote", dof=1,
                   cam=[(0, -150, 1000, 1.6, 0), (1, 1200, 1000, 1.6, 0)],
                   nota="CHICOTE | travelling lateral passando portão por portão"))
    P.append(Plano("rua_casas", [bicho(780, 1.0)], ate=19, dof=3, legenda_y=1700,
                   cam=[(0, 780, 1250, 2.2, 0), (("t", w(18)), 780, 700, 2.0, 0), (("t", w(19) + .2), 780, 520, 3.2, 0, "back"), (1, 780, 515, 3.3, 0)],
                   tremor=[(w(19), 10, .25)], nota="CÂMERA: tilt dos pés à cabeça | SOCO de zoom no rosto liso em 'rosto'"))
    def viz_tenta(t, u, d): return {"olhos": "preocupado", "boca": "nervoso", "suor": 1, "virado": True}
    P.append(Plano("rua_casas", [bicho(780, 1.0), Ator(sumindo(MOCA, w(25)), 860, CHAO, .95, anim=viz_tenta)],
                   ate=25, dof=1.5, fx=[fx_brilhos(860, 1200, w(25), 160, "#b9a6ff")], legenda_y=1700,
                   cam=[(0, 800, 1100, 1.6, 0), (1, 820, 1100, 1.75, 0)], tremor=[(w(25), 14, .3)],
                   nota="Moradora tenta sair pelo portão | em 'desaparece' ela some num brilho"))
    P.append(close(EU, "rua_casas", ate=27, x=300, soco=w(27), st={"olhos": "convencido", "boca": "sorriso", "bracos": "cintura"},
                   nota="CORTE | close no protagonista, SOCO em 'eu'"))
    P.append(Plano("rua_casas", [bicho(-180), bicho(780), Ator(andando(com_mochila, 0, 0, 0, 0, False), 300, CHAO - 10, .95, anim=lambda t,u,d: {"olhos": "feliz", "boca": "sorriso", "bracos": "acena", "pose_t": ease_out(seg(u, .2, .5))}, entra=("baixo", .5))],
                   ate=35, dof=1.5, cam=[(0, 300, 1100, 1.5, 0), (1, 300, 1120, 1.65, 0)],
                   nota="Minha porta: calçada vazia, saio de mochila acenando; vizinhos com criaturas"))
    P.append(Plano("rua_casas", todos() + [Ator(andando(com_mochila, -300, 300, w(36), T[45][1]), 540, 1560, 1.0, {"olhos": "feliz", "boca": "sorriso"})],
                   ate=45, dof=1, cam=[(0, 300, 1150, 1.4, 0), (1, 820, 1150, 1.45, 0)],
                   nota="Câmera acompanha: ando livre no meio do asfalto"))
    # ATO 1
    P.append(Plano("rua_casas", todos(), ate=54, entrada="dissolve", dof=2, escurecer=.25,
                   hud=[hud_texto("2 ANOS", w(47), 420)],
                   cam=[(0, 540, 900, 1.0, 0), (1, 540, 950, 1.12, 0)], nota="DISSOLVE | rua inteira trancada, título 2 ANOS"))
    P.append(Plano("rua_casas", [Ator(janela(SENHORA), 540, 980, 1, {"olhos": "preocupado", "olhar": (-.6, .1), "boca": "triste"})],
                   ate=58, dof=2, cam=[(0, 540, 980, 2.1, 4), (1, 540, 980, 2.3, 4)], nota="Senhora espiando pela janela pregada"))
    P.append(close(EXEC, "sala_creme", ate=62, st={"olhos": "cansado", "boca": "triste", "bracos": "cruzados"}, holandes=-4,
                   nota="Executivo preso em casa, sem trabalho"))
    P.append(Plano("rua_casas", [bicho(780, 1.0)], ate=66, dof=2,
                   cam=[(0, 600, 1380, 2.6, 0), (1, 760, 1360, 2.7, 0)], nota="Plano baixo: calçada vazia, pés da criatura"))
    P.append(close(EU, "rua_casas", ate=74, x=300, st={"olhos": "normal", "boca": "reta", "bracos": "queixo", "olhar": (-.5, -.2)},
                   entrada="chicote", nota="CHICOTE | eu pensativo"))
    P.append(baixo_para_cima(EU, "rua_casas", ate=80, anim=lambda t,u,d: {"olhos": "convencido", "boca": "sorriso", "bracos": "levanta", "pose_t": ease_out(seg(t, w(78), w(78) + .2))},
                             hud=[hud_carimbo("ENTREGADOR", w(78), 1330, "#3fa7a0")], tremor=[(w(78), 18, .3)],
                             nota="Contra-plongée, carimbo ENTREGADOR"))
    P.append(Plano("rua_entardecer", [Ator(andando(com_mochila, -200, 0, w(81), T[87][1]), 820, CHAO, 1.0, {"olhos": "normal", "boca": "sorriso"})],
                   ate=87, entrada="chicote", escurecer=.45, dof=1.5, cam=[(0, 760, 1150, 1.6, 0), (1, 820, 1150, 1.7, 0)],
                   nota="CHICOTE | mercado vazio à noite"))
    P.append(close(EU, "rua_entardecer", ate=91, x=820, st={"olhos": "feliz", "boca": "sorriso", "bracos": "peito"}, escurecer=.35,
                   extras=[Ator(sacola, 690, 1320, 1, {}, entra=("pop", .3)), Ator(sacola, 950, 1320, 1, {"rem": 1}, anim=lambda t,u,d: {}, entra=None)],
                   nota="Close: comida e remédio"))
    P.append(Plano("rua_casas", [bicho(780, 1.0), Ator(andando(com_mochila, 260, -260, w(92), T[101][1]), 640, CHAO, 1.0, {"olhos": "normal", "boca": "reta", "virado": True})],
                   ate=101, dof=2, cam=[(0, 740, 1000, 1.7, -3), (1, 660, 1000, 1.8, -3)],
                   nota="Passo a centímetros da criatura imóvel"))
    def voo(cv, x, y, s, t, st):
        k = seg(t, w(103), w(107))
        if k <= 0: sacola(cv, x + 60, y - 260, s, t, st); return
        if k >= 1: return
        sacola(cv, lerp(x + 60, 940, k), lerp(y - 260, 780, k) - math.sin(k * math.pi) * 380, s, t, st)
    P.append(Plano("rua_casas", [bicho(780), Ator(EU, 540, CHAO, 1, anim=lambda t,u,d: {"olhos": "feliz", "boca": "sorriso", "bracos": "levanta", "pose_t": ease_out(seg(t, w(103), w(103) + .2))}), Ator(voo, 540, CHAO, 1, z=3)],
                   ate=110, dof=1.5, cam=[(0, 600, 1200, 1.5, 0), (1, 760, 900, 1.6, 0)], nota="Jogo a sacola na janela do 2º andar; câmera sobe"))
    P.append(Plano("rua_casas", [bicho(780)], ate=114, dof=3, cam=[(0, 780, 560, 3.0, 2), (1, 780, 540, 3.2, 3)], nota="Close na cabeça lisa: imóvel"))
    P.append(close(EU, "rua_casas", ate=123, x=300, st={"olhos": "convencido", "boca": "malicioso", "bracos": "cintura"}, nota="Eu confiante: 'sorte absurda'"))
    # ATO 2
    P.append(Plano("rua_casas", todos(), ate=127, entrada="fade", dof=2, hud=[hud_texto("HOJE DE MANHÃ", w(125), 420, "#ffffff", 100)],
                   cam=[(0, 540, 1000, 1.1, 0), (1, 540, 1000, 1.2, 0)], nota="FADE | virada: hoje de manhã"))
    P.append(Plano("rua_casas", [bicho(780), Ator(andando(com_mochila, -400, 0, w(128), T[138][1]), 560, CHAO, 1, {"olhos": "normal", "boca": "sorriso"}), Ator(andando(sacola, -400, 0, w(128), T[138][1]), 640, CHAO - 200, .8, {"rem": 1})],
                   ate=138, dof=1.5, cam=[(0, 300, 1100, 1.5, 0), (1, 640, 1100, 1.6, 0)], nota="Levo remédio ao vizinho da frente"))
    P.append(revelacao("rua_casas", [bicho(780)], alvo=(780, 560), ate=145, quando=w(144), entrada="chicote", nota="CHICOTE | revelação da criatura 'bizarra'"))
    P.append(Plano("rua_casas", [bicho(780)], ate=149, dof=2, hud=[hud_texto("3 METROS", w(148), 1500, "#ff4545")],
                   cam=[(0, 780, 1350, 2.4, 0), (1, 780, 560, 2.0, 0)], tremor=[(w(148), 12, .3)], nota="Contra-plongée subindo: 3 METROS"))
    P.append(Plano("rua_casas", [bicho(780)], ate=154, dof=3, cam=[(0, 900, 900, 2.6, 4), (1, 890, 1200, 2.8, 4)], nota="Braço longo descendo até o joelho"))
    P.append(Plano("rua_casas", [bicho(780)], ate=157, dof=3, cam=[(0, 780, 600, 2.6, 0), (("t", w(156)), 780, 560, 2.8, 0), (("t", w(156) + .2), 780, 500, 4.2, 0, "back"), (1, 780, 500, 4.3, 0)],
                   tremor=[(w(156), 12, .3)], nota="SOCO: nenhum olho"))
    P.append(dupla(EU, None, "rua_casas", ate=165, nota="Chego perto da grade") if False else
             Plano("rua_casas", [bicho(780), Ator(com_mochila, 560, CHAO, 1, {"olhos": "normal", "boca": "reta"})], ate=165, dof=1.5,
                   cam=[(0, 660, 1100, 1.6, 0), (1, 680, 1080, 1.75, 0)], nota="Chego perto da grade, como sempre"))
    P.append(close(EU, "rua_casas", ate=170, x=560, anim=lambda t,u,d: susto(t, w(170)) if t >= w(170) else {"olhos": "normal", "boca": "reta"},
                   soco=w(170), holandes=-4, nota="SOCO + holandês: travei"))
    P.append(Plano("rua_casas", [bicho(780), Ator(EU, 380, CHAO, 1, {"olhos": "preocupado", "boca": "reta", "olhar": (1, -.6)})], ate=181, dof=1.5,
                   cam=[(0, 560, 1050, 1.4, 0), (1, 640, 900, 1.9, 0)], nota="Empurrão lento: o detalhe simples"))
    P.append(Plano("rua_casas", [bicho(780, anim=lambda t,u,d: {"vira": 0})], ate=191, dof=2,
                   cam=[(0, 780, 1000, 1.5, -3), (1, 780, 950, 1.7, 3)], nota="Porta da casa atrás dela; câmera gira"))
    P.append(Plano("rua_casas", [bicho(780, anim=lambda t,u,d: {"vira": -ease_io(seg(t, w(198), w(200)))})], ate=200, dof=3,
                   cam=[(0, 780, 560, 2.6, 6), (1, 780, 540, 2.9, 0)], legenda_y=1700, nota="De costas pra casa: a cabeça vira pra rua"))
    P.append(Plano("rua_casas", [bicho(780, anim=lambda t,u,d: {"vira": -1, "cabeca_rot": -8})], ate=204, entrada="flash", dof=4, legenda_y=1700,
                   fx=[fx_raios(780, 500, w(202), "#8f7cff")],
                   cam=[(0, 780, 560, 3.0, 0), (("t", w(202)), 780, 540, 3.2, 0), (("t", w(202) + .2), 760, 500, 4.6, 0, "back"), (1, 760, 500, 4.7, 0)],
                   tremor=[(w(202), 20, .4)], nota="FLASH + SOCO: olhando direto pra mim"))
    # ATO 3
    P.append(close(EU, "rua_casas", ate=207, x=560, st={"olhos": "arregalado", "boca": "o", "suor": 1, "tremendo": True, "bracos": "maos_rosto"},
                   holandes=5, fx=[fx_raios(560, 1060, w(206), "#7fd4ff")], nota="Sangue gelou: raios azuis"))
    P.append(close(EU, "rua_casas", ate=218, x=560, anim=lambda t,u,d: {"olhos": "arregalado", "boca": "nervoso", "suor": 1, "olhar": (-1 + 2 * ease_io(seg(t, w(209), w(218))), 0), "cabeca_rot": 8 - 16 * ease_io(seg(t, w(209), w(218)))},
                   zoom=(2.5, 2.2), holandes=-3, nota="Viro a cabeça devagar"))
    def vira_eu(xb, xe=540):
        return lambda t, u, d: {"vira": clamp((xe - xb) / 300, -1, 1) * ease_io(seg(t, w(219), w(223)))}
    P.append(Plano("rua_casas", [bicho(c, 1, vira_eu(c)) for c in CASAS if c != MINHA] + [Ator(EU, 540, 1600, 1.05, {"olhos": "arregalado", "boca": "o"}, z=5)],
                   ate=230, dof=1, cam=[(0, 540, 1100, 1.25, 0), (1, 540, 1050, 1.05, 0)], nota="Todas as cabeças viram ao mesmo tempo para mim; câmera recua"))
    def segue(xb):
        return lambda t, u, d: {"vira": clamp((540 + lerp(-150, 150, seg(t, w(231), w(236))) - xb) / 300, -1, 1)}
    P.append(Plano("rua_casas", [bicho(c, 1, segue(c)) for c in CASAS if c != MINHA] + [Ator(andando(EU, -150, 150, w(231), w(236)), 540, 1600, 1.05, {"olhos": "preocupado", "boca": "nervoso", "suor": 1}, z=5)],
                   ate=236, dof=1, cam=[(0, 540, 1250, 1.4, -2), (1, 560, 1250, 1.5, -3)], nota="Cada passo meu é acompanhado"))
    P.append(Plano("escuro_bokeh", [], ate=242, hud=[celular(vibra=(w(241), w(242) + .6))], tremor=[(w(241), 10, .5)], nota="Celular vibra"))
    P.append(Plano("escuro_bokeh", [], ate=248, hud=[celular(lambda t: ["Nova mensagem"])], cam=[(0, 540, 960, 1, 0), (1, 540, 960, 1.05, 0)], nota="Mensagem do vizinho"))
    P.append(Plano("rua_casas", [Ator(janela(VIZ), 540, 980, 1, {"olhos": "arregalado", "olhar": (-.5, .3), "boca": "nervoso", "suor": 1})], ate=259, dof=2,
                   cam=[(0, 540, 980, 1.8, 3), (1, 540, 970, 2.3, 4)], nota="Vizinho me olhando pela fresta do 2º andar"))
    msg = lambda t: ["FICA LONGE DO", "MEU PORTÃO."]
    P.append(Plano("escuro_bokeh", [], ate=264, entrada="flash", hud=[celular(msg)], tremor=[(w(260), 12, .3)], legenda_y=1720, nota="FLASH | mensagem: FICA LONGE"))
    P.append(Plano("rua_casas", [bicho(780)], ate=274, dof=3, fx=[ondas(780, 520, w(265))],
                   cam=[(0, 780, 700, 2.2, 0), (1, 780, 620, 2.5, 0)], nota="Sinal deles decifrado: ondas saindo da cabeça"))
    P.append(Plano("rua_casas", todos(lambda t,u,d: {"abre": .35 * ease_out(seg(t, w(277), w(279)))}), ate=283, dof=1.5, cam=[(0, 540, 1000, 1.2, 0), (1, 540, 1000, 1.3, 0)],
                   nota="Criaturas abrem os braços guardando os portões"))
    P.append(Plano("rua_casas", [bicho(780, 1, lambda t,u,d: {"abre": 1, "vira": -1}), Ator(janela(VIZ), 940, 1000, .6, {"olhos": "preocupado"}, z=-2)], ate=289,
                   dof=2, cam=[(0, 780, 1100, 1.8, 0), (1, 780, 1000, 2.2, 0)], tremor=[(w(287), 14, .3)], legenda_y=1700, nota="Ela protege a casa"))
    P.append(Plano("rua_casas", [bicho(c, 1, lambda t,u,d,c=c: {"vira": clamp((540 - c) / 300, -1, 1)}) for c in CASAS if c != MINHA] + [Ator(EU, 540, 1620, .9, {"olhos": "arregalado", "boca": "o"}, z=5)],
                   ate=295, entrada="chicote", dof=1, cam=[(0, 540, 1100, 1.6, 0), (("t", w(294)), 540, 1000, 1.2, 0), (1, 540, 950, 0.9, 0, "out")],
                   tremor=[(w(294), 16, .4)], legenda_y=1720, nota="CHICOTE | 'lá fora' = eu, sozinho no asfalto; câmera recua rápido"))
    P.append(close(EU, "rua_casas", ate=303, x=540, st={"olhos": "feliz", "boca": "nervoso", "suor": 1, "bracos": "peito"}, holandes=-5, nota="Riso nervoso"))
    P.append(Plano("rua_casas", todos(lambda t,u,d: {"vira": 0}) + [Ator(EU, 540, 1600, 1.0, anim=lambda t,u,d: {"olhos": "preocupado", "boca": "aberta", "bracos": "levanta", "pose_t": ease_out(seg(t, w(304), w(304) + .3))}, z=5)],
                   ate=312, dof=1, cam=[(0, 540, 1250, 1.6, 0), (1, 540, 1200, 1.35, 0)], legenda_y=1720, nota="'Proteger de quem?' braços abertos na rua vazia"))
    P.append(Plano("rua_casas", [Ator(carro, 760, 1700, 1, {"rev": 0}, z=6), Ator(EU, 160, 1620, 1, anim=lambda t,u,d: {"olhos": "preocupado", "boca": "reta", "olhar": (1, 0)}, z=5)],
                   ate=326, dof=2, cam=[(0, 400, 1300, 1.3, 0), (1, 720, 1250, 1.8, 0)], nota="Olho pro vidro escuro do carro; câmera vai até o vidro"))
    def ref(t, u, d):
        return {"rev": ease_io(seg(t, w(332), w(332) + .5)), "sorri": ease_out(seg(t, w(333), w(335) + .3))}
    P.append(Plano("rua_casas", [Ator(carro, 760, 1700, 1, anim=ref)], ate=341, dof=2,
                   cam=[(0, 770, 1260, 1.6, 0), (("t", w(333)), 775, 1230, 1.9, 0), (("t", w(335)), 775, 1220, 2.0, 0), (("t", w(335) + .25), 775, 1200, 2.7, 0, "back"), (1, 775, 1200, 2.8, 0)],
                   tremor=[(w(335), 18, .4)], hud=[preto_final(T[341][1] + .05)], legenda_y=1760,
                   nota="Reflexo vira silhueta com sorriso de dentes brancos; SOCO em 'dentes' | CORTE SECO pro preto"))
    return P


def sons(T, w):
    s = [(w(25), "brilho", .7), (w(27), "impacto", .4), (w(78), "carimbo", 1), (w(148), "impacto", .5),
         (w(156), "impacto", .5), (w(170), "impacto", .6), (w(202), "impacto", .9), (w(206), "impacto", .5),
         (w(241), "tic", .6), (w(241) + .15, "tic", .6), (w(241) + .3, "tic", .6), (w(260), "pop", .7),
         (w(294), "impacto", .7), (w(335), "impacto", 1.0), (w(19), "impacto", .4)]
    return s
