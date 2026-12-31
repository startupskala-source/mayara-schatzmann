# junta HTML, CSS, JS e a primeira cena num arquivo só (abre sem esperar mais nada) e gera ../dist
import re,shutil,os,base64
O='../dist/'
shutil.rmtree(O,ignore_errors=True);os.makedirs(O)
for d in('midia','fontes'): shutil.copytree(d,O+d)
os.remove(O+'midia/abertura.webp')
s=open('index.html',encoding='utf-8').read();c=open('css/pagina.css',encoding='utf-8').read()
c=c.replace('../midia/abertura.webp','data:image/webp;base64,'+base64.b64encode(open('midia/abertura.webp','rb').read()).decode()).replace('url(../','url(')
s=s.replace('<link rel="stylesheet" href="css/pagina.css">','<style>\n'+c+'</style>')
def js(m):
    t=open(m[1],encoding='utf-8').read();assert '</script' not in t;return '<script>\n'+t+'</script>'
s=re.sub(r'<script src="(js/[\w.]+)"></script>',js,s)
assert 'src="js/' not in s and 'href="css/' not in s
open(O+'index.html','w',encoding='utf-8',newline='\n').write(s);print('html KB',len(s.encode())//1024)
open(O+'_headers','w').write('/fontes/*\n  Cache-Control: public, max-age=31536000, immutable\n/midia/*\n  Cache-Control: public, max-age=86400\n')
