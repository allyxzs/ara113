.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara113 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara113 demo

grafico:
	./bin/ara113 grafico > assets/grafico.svg

serve:
	./bin/ara113 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara113 grafico > /tmp/ara113-grafico-check.svg
	diff assets/grafico.svg /tmp/ara113-grafico-check.svg
	./bin/ara113 demo > /dev/null
	./bin/ara113 rodar exemplo/suite-exemplo.json > /dev/null

clean:
	rm -rf node_modules dist
