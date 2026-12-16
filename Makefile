.PHONY: test demo grafico serve assets check clean

test:
	node --test tests/*.test.ts

demo:
	./bin/ara197 demo

grafico:
	./bin/ara197 grafico assets/grafico.svg

serve:
	./bin/ara197 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara197 grafico /tmp/ara197-grafico-check.svg
	diff assets/grafico.svg /tmp/ara197-grafico-check.svg
	./bin/ara197 demo > /dev/null
	./bin/ara197 quiz exemplo/respostas.json > /dev/null

clean:
	true
