#!/usr/bin/env python3
"""Gera assets/demo.gif e assets/print.png (820x460) a partir da saída real
de `./ara498 demo`, desenhando a parede lambe-lambe com PIL.
Uso: python3 tools/gerar_assets.py   (requer Pillow; só para regenerar assets)
"""
import json
import subprocess
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

RAIZ = Path(__file__).resolve().parent.parent
LARG, ALT = 820, 460

FONTES = {
    "condensada": "/usr/share/fonts/truetype/dejavu/DejaVuSansCondensed-Bold.ttf",
    "serifada": "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf",
    "serifada_it": "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf",
    "sans": "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    "sans_b": "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    "mono": "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf",
    "mono_b": "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf",
}


def fonte(nome, tamanho):
    return ImageFont.truetype(FONTES[nome], tamanho)


def parede():
    img = Image.new("RGB", (LARG, ALT), (111, 96, 76))
    d = ImageDraw.Draw(img)
    for y in range(0, ALT, 46):
        d.line([(0, y), (LARG, y)], fill=(84, 71, 55), width=3)
        desloc = 60 if (y // 46) % 2 else 0
        for x in range(desloc, LARG, 120):
            d.line([(x, y), (x, y + 46)], fill=(84, 71, 55), width=3)
    return img


def cartaz(img, caixa, cor, rotacao=0):
    """Papel com bordas irregulares, colado torto, com fita no topo."""
    x0, y0, x1, y1 = caixa
    papel = Image.new("RGBA", (x1 - x0 + 30, y1 - y0 + 30), (0, 0, 0, 0))
    d = ImageDraw.Draw(papel)
    w, h = papel.size
    pontos = [(16, 20), (w // 3, 13), (w - 18, 17), (w - 12, h // 3),
              (w - 17, h - 15), (w // 2, h - 11), (18, h - 16), (12, h // 2)]
    d.polygon(pontos, fill=cor + (255,))
    for fx in (40, w - 110):
        fita = Image.new("RGBA", (86, 24), (240, 230, 190, 190))
        fita = fita.rotate(7 if fx < w // 2 else -6, expand=True)
        papel.alpha_composite(fita, (fx, 0))
    papel = papel.rotate(rotacao, expand=True, resample=Image.BICUBIC)
    img.paste(papel, (x0 - 15, y0 - 15), papel)
    return img


def quadro(demo, etapa):
    """etapa 0..5: cartazes vão sendo colados na parede."""
    img = parede()
    d = ImageDraw.Draw(img)
    degraus = demo["escala"]["degraus"]
    # Cartaz vermelho principal, sempre presente.
    cartaz(img, (28, 26, 470, 300), (192, 57, 43), rotacao=1.1)
    d = ImageDraw.Draw(img)
    d.text((52, 48), "ARA 498 · 100% LOCAL", font=fonte("mono_b", 15), fill=(253, 243, 216))
    d.text((48, 74), "Aa", font=fonte("serifada", 92), fill=(253, 243, 216))
    d.text((196, 96), "TIPO-", font=fonte("condensada", 66), fill=(253, 243, 216))
    d.text((196, 158), "GRAFIA", font=fonte("condensada", 66), fill=(253, 243, 216))
    d.text((52, 240), "Letra grande, cola fresca:", font=fonte("serifada_it", 21), fill=(253, 243, 216))
    d.text((52, 266), "escala e ritmo sem baixar fonte.", font=fonte("serifada_it", 21), fill=(253, 243, 216))

    if etapa >= 1:  # cartaz creme da escala, degraus aparecendo
        cartaz(img, (496, 26, 792, 300), (253, 243, 216), rotacao=-0.8)
        d = ImageDraw.Draw(img)
        d.text((520, 44), "ESCALA 16 × 1,25", font=fonte("condensada", 27), fill=(26, 21, 18))
        visiveis = degraus if etapa >= 3 else degraus[2:2 + etapa * 3]
        y = 84
        for g in reversed(visiveis):
            tamanho = max(11, min(30, int(g["px"] * 0.5)))
            d.text((520, y), f"Aa {g['nome']}", font=fonte("condensada", tamanho), fill=(26, 21, 18))
            d.text((706, y + tamanho - 13), f"{g['px']}px", font=fonte("mono", 12), fill=(146, 43, 33))
            y += tamanho + 7
            if y > 272:
                break

    if etapa >= 2:  # cartaz amarelo do ritmo/medida
        cartaz(img, (28, 322, 470, 436), (244, 208, 63), rotacao=-0.6)
        d = ImageDraw.Draw(img)
        m = demo["medida"]
        d.text((50, 340), "RITMO & MEDIDA", font=fonte("condensada", 30), fill=(26, 21, 18))
        d.text((50, 378), f"corpo 16px · linha 24px · grade 8px", font=fonte("mono", 15), fill=(26, 21, 18))
        d.text((50, 402), f"640px = {m['caracteresPorLinha']} caracteres/linha (ideal 45–75)",
               font=fonte("mono", 15), fill=(26, 21, 18))

    if etapa >= 4:  # cartaz verde do fiscal de CSS
        cartaz(img, (496, 322, 792, 436), (20, 90, 50), rotacao=0.9)
        d = ImageDraw.Draw(img)
        a = demo["analiseDemo"]
        d.text((520, 340), f"FISCAL DE CSS · {a['nota']}/100", font=fonte("condensada", 24), fill=(234, 250, 241))
        d.text((520, 378), "fora da escala: 17px", font=fonte("mono", 15), fill=(234, 250, 241))
        d.text((520, 402), "fora da grade: linha 23px", font=fonte("mono", 15), fill=(234, 250, 241))

    if etapa >= 5:  # carimbo final
        carimbo = Image.new("RGBA", (300, 40), (0, 0, 0, 0))
        dc = ImageDraw.Draw(carimbo)
        dc.rectangle([2, 2, 297, 37], outline=(26, 21, 18, 255), width=4)
        dc.text((14, 10), "127.0.0.1:4980 · SEM CDN", font=fonte("mono_b", 16), fill=(26, 21, 18, 255))
        carimbo = carimbo.rotate(3, expand=True, resample=Image.BICUBIC)
        img.paste(carimbo, (262, 410), carimbo)
    return img


def main():
    saida = subprocess.run(
        ["node", str(RAIZ / "src" / "cli.ts"), "demo"],
        capture_output=True, text=True, check=True,
    )
    demo = json.loads(saida.stdout)
    quadros = [quadro(demo, etapa) for etapa in range(6)]
    quadros[-1].save(RAIZ / "assets" / "print.png")
    quadros[0].save(
        RAIZ / "assets" / "demo.gif",
        save_all=True,
        append_images=quadros[1:] + [quadros[-1]] * 3,
        duration=[650, 650, 650, 650, 650, 650, 650, 650, 1400],
        loop=0,
    )
    print("assets/demo.gif e assets/print.png gerados (820x460) a partir da demo real.")


if __name__ == "__main__":
    main()
