#!/usr/bin/env python3
"""Gera assets/print.png e assets/demo.gif do ARA 113 (PIL, determinístico).
Cena: dashboard escuro verde-azulado, semáforo-herói à esquerda e os
casos da suíte demo à direita; no GIF os casos acendem um a um."""
import os
from PIL import Image, ImageDraw, ImageFont

RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
ASSETS = os.path.join(RAIZ, "assets")
W, H = 1080, 620
SANS = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
SANS_B = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
def f(t, b=False): return ImageFont.truetype(SANS_B if b else SANS, t)
BG=(4,33,28); VIDRO=(13,54,47); BORDA=(38,110,98); TEXTO=(234,255,248)
SUAVE=(143,216,202); LIMA=(182,255,60); ROSA=(255,84,112); AMARELO=(255,210,60)
CASOS=[("soma de dois positivos",True),("soma com zero não muda nada",True),
("média de notas iguais é a própria nota",True),("quatro é par",True),
("inverter um palíndromo devolve o mesmo",True),
("desconto de 10% em 200 — expectativa errada",False)]

def cena(feitos):
    img=Image.new("RGB",(W,H),BG); d=ImageDraw.Draw(img,"RGBA")
    for i in range(90):
        d.ellipse([760-i*3,-260-i*2,1240+i*3,220+i*2],fill=(11,79,67,3))
    d.text((48,42),"113 · Testes do Zero",font=f(38,True),fill=TEXTO)
    d.text((48,92),"por que testar — e como escrever o primeiro teste",font=f(18),fill=SUAVE)
    for i,t in enumerate(["Suíte","Anatomia","Dicas"]):
        x=760+i*100
        d.rounded_rectangle([x,44,x+88,80],18,fill=LIMA if i==0 else VIDRO,outline=BORDA)
        d.text((x+44,62),t,font=f(15,True),fill=BG if i==0 else TEXTO,anchor="mm")
    d.rounded_rectangle([48,140,360,560],26,fill=VIDRO+(235,),outline=BORDA,width=2)
    d.rounded_rectangle([144,166,264,400],34,fill=(0,0,0,120))
    res=CASOS[:feitos]; ok=sum(1 for _,p in res if p)
    acesa=None
    if feitos==len(CASOS): acesa="amarela" if 0<ok<len(CASOS) else ("verde" if ok else "vermelha")
    for j,(nome,cor) in enumerate([("vermelha",ROSA),("amarela",AMARELO),("verde",LIMA)]):
        cy=205+j*78
        d.ellipse([172,cy-32,236,cy+32],fill=cor if acesa==nome else (18,59,52))
        if acesa==nome: d.ellipse([160,cy-44,248,cy+44],outline=cor,width=3)
    taxa="—" if feitos==0 else str(round(ok/feitos*100))
    d.text((204,452),taxa+"%",font=f(64,True),fill=TEXTO,anchor="mm")
    d.text((204,496),f"{ok}/{feitos} verdes" if feitos else "aperte rodar",font=f(17),fill=SUAVE,anchor="mm")
    d.rounded_rectangle([84,516,324,552],18,fill=LIMA)
    d.text((204,534),"▶ Rodar suíte simulada",font=f(16,True),fill=BG,anchor="mm")
    d.rounded_rectangle([384,140,1032,560],26,fill=VIDRO+(235,),outline=BORDA,width=2)
    for i,(nome,passou) in enumerate(CASOS):
        y=166+i*64; feito=i<feitos
        d.rounded_rectangle([408,y,1008,y+52],16,fill=(0,0,0,90))
        cor=LIMA if passou else ROSA
        selo="✓ VERDE" if passou else "✗ VERMELHO"
        if feito:
            d.rounded_rectangle([424,y+12,424+(86 if passou else 118),y+40],14,outline=cor,width=2)
            d.text((424+(43 if passou else 59),y+26),selo,font=f(13,True),fill=cor,anchor="mm")
        else:
            d.text((467,y+26),"aguardando",font=f(13),fill=SUAVE,anchor="mm")
        d.text((560,y+26),nome,font=f(16,True),fill=TEXTO if feito else SUAVE,anchor="lm")
    return img

os.makedirs(ASSETS,exist_ok=True)
cena(6).save(os.path.join(ASSETS,"print.png"))
quadros=[cena(i) for i in range(7)]+[cena(6)]*3
quadros[0].save(os.path.join(ASSETS,"demo.gif"),save_all=True,append_images=quadros[1:],duration=650,loop=0)
print("print.png e demo.gif gerados")
