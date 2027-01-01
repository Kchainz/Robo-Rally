"""Build the test version of the game: index.html with the tuning panel added.
Usage: python3 tools/build-test.py OUT.html"""
import pathlib, sys
here = pathlib.Path(__file__).resolve().parent
page = (here.parent / 'index.html').read_bytes().decode()
mark = "/*TUNING-PANEL (the test build puts tools/tune-panel.js here)*/"
assert page.count(mark) == 1, 'marker missing from index.html'
pathlib.Path(sys.argv[1]).write_bytes(page.replace(mark, (here / 'tune-panel.js').read_bytes().decode()).encode())
