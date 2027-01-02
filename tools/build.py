"""Join the files in src/ into the game page.

  python3 tools/build.py                  writes index.html, the game people play
  python3 tools/build.py --check          only says whether index.html is up to date
  python3 tools/build.py --test OUT.html  writes the test version, with the tuning panel added

src/page.html is the starting point. "@include FILE" at the end of a line is replaced by that file,
and "@sound FILE" by that recording from src/sounds as base64 text."""
import base64, pathlib, re, sys
root = pathlib.Path(__file__).resolve().parent.parent
src = root / 'src'
MARK = "/*TUNING-PANEL (the test build puts tools/tune-panel.js here)*/"
used = set()

def text(path):
    return path.read_bytes().decode()

def include(name):
    assert name not in used, name + ' is included twice'
    used.add(name)
    body = text(src / name)
    assert body.endswith('\n'), name + ' must end with a new line'
    return re.sub(r'@include (\S+)\n', lambda m: include(m[1]), body)

def sound(m):
    used.add('sounds/' + m[1])
    return base64.b64encode((src / 'sounds' / m[1]).read_bytes()).decode()

def build():
    page = re.sub(r'@sound (\S+\.mp3)', sound, include('page.html'))
    left = {p.relative_to(src).as_posix() for p in src.rglob('*') if p.is_file()} - used
    assert not left, 'not used by the game: ' + ', '.join(sorted(left))
    assert page.count(MARK) == 1, 'the tuning panel marker is missing from src/game.js'
    return page

if __name__ == '__main__':
    page, args, live = build(), sys.argv[1:], root / 'index.html'
    if args == ['--check']:
        if live.read_bytes() != page.encode():
            sys.exit('index.html does not match src/. Run python3 tools/build.py')
        print('index.html matches src/')
    elif len(args) == 2 and args[0] == '--test':
        pathlib.Path(args[1]).write_bytes(page.replace(MARK, text(root / 'tools/tune-panel.js')).encode())
    elif not args:
        live.write_bytes(page.encode())
    else:
        sys.exit(__doc__)
