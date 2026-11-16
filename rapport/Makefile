latex = latexmk -pdf -interaction=nonstopmode -halt-on-error
doc  = Rapport_Preliminaire_IRISI

.PHONY: all clean

all: $(doc).pdf

$(doc).pdf: $(doc).tex images/maquette-filaire.png images/logo-fst.png
	$(latex) $(doc).tex

clean:
	latexmk -C $(doc).tex
	rm -f $(doc).bbl

.PRECIOUS: $(doc).pdf
