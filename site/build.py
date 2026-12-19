"""CSS·JS를 index.html에 합쳐 더블클릭으로 열리는 단일 파일을 만듭니다.
여행 데이터를 고친 뒤 다시 실행하세요:  python build.py
"""
import base64
import pathlib

root = pathlib.Path(__file__).resolve().parent
read = lambda p: (root / p).read_text(encoding="utf-8")

html = read("index.html")
icon = "data:image/svg+xml;base64," + base64.b64encode(read("icon.svg").encode("utf-8")).decode()


def swap(old, new):
    global html
    assert old in html, old
    html = html.replace(old, new)


swap('<link rel="manifest" href="manifest.webmanifest">\n', "")
swap('href="icon.svg" type="image/svg+xml"', 'href="%s" type="image/svg+xml"' % icon)
swap('<link rel="apple-touch-icon" href="icon.svg">\n', "")
css = read("css/style.css")
for f in sorted((root / "fonts").glob("*.ttf")):
    ref = 'url("../fonts/%s")' % f.name
    assert ref in css, ref
    css = css.replace(ref, 'url("data:font/ttf;base64,%s")' % base64.b64encode(f.read_bytes()).decode())
swap('<link rel="stylesheet" href="css/style.css">', "<style>\n" + css + "</style>")
for src in ("js/trip-data.js", "js/app.js"):
    js = read(src).replace("</script", "<\\/script")
    for f in sorted((root / "photos").glob("*.jpg")):
        js = js.replace('"photos/%s"' % f.name, '"data:image/jpeg;base64,%s"' % base64.b64encode(f.read_bytes()).decode())
    swap('<script src="%s"></script>' % src, "<script>\n" + js + "</script>")
# 단일 파일에는 sw.js가 없으므로 등록을 끕니다.
swap('"serviceWorker" in navigator &&', "false &&")

out = root.parent / "홍콩마카오_여행가이드.html"
out.write_text(html, encoding="utf-8")
print(out, out.stat().st_size, "bytes")
