import json,re
c=open('khung.css').read();c=re.sub(r'/\*.*?\*/','',c,flags=re.S);c=re.sub(r'\s*\n\s*','',c)
s=open('goc.js').read();assert s.count('"@@CSS@@"')==1
s=s.replace('"@@CSS@@"',json.dumps(c,ensure_ascii=False));open('../1.js','w').write(s)
open('../index.html','w').write('<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Mở tài liệu tương tác</title><meta name="robots" content="noindex"></head><body><div id="khung">Đang tải</div><script src="1.js"></script></body></html>\n')
print(len(s))
