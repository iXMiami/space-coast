#!/usr/bin/env python3
"""Expands image macros in preview/src/index.src.html -> preview/index.html.
<img data-img="photo-ID" data-sizes="..." [data-eager]>  => src + srcset (AVIF/WebP via auto=format)
<link data-preload-img="photo-ID"> => imagesrcset for the hero preload.
Run: python3 tools/build_html.py
"""
import re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
src = (root / 'preview/src/index.src.html').read_text()
W = [640, 1080, 1600, 2400]
def url(i, w, q=72): return f"https://images.unsplash.com/{i}?auto=format&fit=crop&w={w}&q={q}"
def srcset(i): return ', '.join(f"{url(i,w)} {w}w" for w in W)
def img(m):
    tag = m.group(0)
    i = re.search(r'data-img="([^"]+)"', tag).group(1)
    sizes = (re.search(r'data-sizes="([^"]+)"', tag) or [None, '100vw'])[1]
    eager = 'data-eager' in tag
    tag = re.sub(r'\s*data-img="[^"]+"', '', tag)
    tag = re.sub(r'\s*data-sizes="[^"]+"', '', tag)
    tag = tag.replace(' data-eager', '')
    extra = f' src="{url(i,1600)}" srcset="{srcset(i)}" sizes="{sizes}"'
    extra += ' fetchpriority="high" decoding="async"' if eager else ' loading="lazy" decoding="async"'
    return tag[:-1] + extra + '>'
out = re.sub(r'<img\b[^>]*data-img="[^"]+"[^>]*>', img, src)
out = re.sub(r'data-preload-img="([^"]+)"', lambda m: f'imagesrcset="{srcset(m.group(1))}" imagesizes="100vw" href="{url(m.group(1),1600)}"', out)
(root / 'preview/index.html').write_text(out)
print('built preview/index.html', len(out))
