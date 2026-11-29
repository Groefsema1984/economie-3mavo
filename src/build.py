import os,sys
d=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0,os.path.join(d,'..','gedeeld'))
from bouw import bouw
import re,json
eigen=['site.js','data-basis.js','data-h1.js','data-h2.js','data-h3.js','data-h4.js','data-h5.js','data-h6.js','data-h7.js','data-h8.js','data-nieuw.js','data-uitleg.js','data-examen.js','core.js','ui.js','examen.js','extra.js','lagen.js','docent.js','oud.js','data-verbeterd.js']
modules=['account.js','top5.js','signalen.js','samenvatting.js','kwaliteit.js','mclengte.js','update.js']
# lagen per begrip uit lagen.txt (begrip = k/m/v)
laag={}
for l in open(os.path.join(d,'lagen.txt'),encoding='utf-8').read().split('\n'):
    m=re.match(r'^\s*([^#\[].*?)\s*=\s*([kmv])\s*$',l)
    if m: laag[m.group(1)]=m.group(2)
print('begrippen met laag:',len(laag))
bouw(d, eigen, modules, voor='const BEGRIP_LAAG = '+json.dumps(laag,ensure_ascii=False)+';', dest=sys.argv[1] if len(sys.argv)>1 else None)
