.PHONY: demo serve test grafico assets help

help:
	./ara498 help

demo:
	./ara498 demo

serve:
	./ara498 serve

test:
	node --test tests/testes.ts

grafico:
	./ara498 grafico --saida assets/grafico.svg

assets: grafico
	python3 tools/gerar_assets.py
