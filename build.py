#!/usr/bin/env python3
"""Builds the page GitHub Pages serves from the pieces in src/.

  python3 build.py               writes index.html, css/site.css and js/site.js
  python3 build.py --draft DIR   writes a review copy for a Claude artifact (draft bar, no live head)

Edit the files in src/, never the built ones: the next build overwrites them.
  src/page.html      the page in order: which partial or section goes where
  src/head.html      <head> for the live site (title, meta, link preview, structured data, fonts)
  src/partials/      pieces shared across the page (nav, menu, footer)
  src/sections/      one file per section, numbered in page order
  src/css/, src/js/  one file per part of the page, joined in file-name order
  src/site.json      settings for the review copy only
"""
import glob, json, os, re, sys

ROOT = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(ROOT, 'src')
STAMP = 'Built by build.py from src/{}. Edit those files, not this one.'


def read(*p):
    with open(os.path.join(SRC, *p), encoding='utf-8') as f:
        return f.read()


def body():
    """page.html with every <!-- @include file --> line replaced by that file."""
    def inc(m):
        return read(m.group(1))
    out = re.sub(r'<!-- @include (\S+) -->\n', inc, read('page.html'))
    assert '@include' not in out, 'an include did not resolve'
    return out


def joined(kind):
    files = sorted(glob.glob(os.path.join(SRC, kind, '*.' + kind)))
    return ''.join(open(f, encoding='utf-8').read() for f in files)


def css():
    return '/* ' + STAMP.format('css') + ' */\n' + joined('css')


def js():
    return '/* ' + STAMP.format('js') + ' */\n(function(){\n' + joined('js') + '})();\n'


def write(path, text):
    os.makedirs(os.path.dirname(path) or '.', exist_ok=True)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(text)


def live(out=ROOT):
    page = (read('head.html') + '<link rel="stylesheet" href="css/site.css">\n</head>\n<body>\n'
            + body() + '<script src="js/site.js"></script>\n</body>\n</html>\n')
    write(os.path.join(out, 'index.html'), page)
    write(os.path.join(out, 'css', 'site.css'), css())
    write(os.path.join(out, 'js', 'site.js'), js())


def draft(out):
    """Review copy: an artifact page has no <html>/<head> of its own, so keep only the head's
    content tags, add the draft title and the yellow draft bar, and swap links that only work live."""
    cfg = json.loads(read('site.json'))['draft']
    keep = [l for l in read('head.html').splitlines(True)
            if not re.match(r'\s*(<!doctype|<html|<head>|<meta charset|<meta name="viewport"|<title>|<style>:root)', l, re.I)]
    page = ('<title>' + cfg['title'] + '</title>\n<meta name="claude:viewport-fit-sides" content="cover">\n'
            + ''.join(keep) + '<link rel="stylesheet" href="css/site.css">\n<style>' + cfg['bar_css'] + '</style>\n'
            + '<div class="draftbar">' + cfg['bar'] + '</div>\n' + body()
            + '<script src="js/site.js"></script>\n')
    for a, b in cfg.get('replace', []):
        assert a in page, a
        page = page.replace(a, b)
    write(os.path.join(out, 'index.html'), page)
    write(os.path.join(out, 'css', 'site.css'), css())
    write(os.path.join(out, 'js', 'site.js'), js())


if __name__ == '__main__':
    if len(sys.argv) == 3 and sys.argv[1] == '--draft':
        draft(sys.argv[2])
    else:
        live()
    print('built')
