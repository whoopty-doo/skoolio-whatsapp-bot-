import json,re,pathlib,hashlib
from html.parser import HTMLParser
root=pathlib.Path(__file__).resolve().parents[1]
class Policy(HTMLParser):
 def __init__(self):super().__init__(convert_charrefs=True);self.active=False;self.text=[];self.headings=0;self.lists=0
 def handle_starttag(self,t,a):
  if t=='article' and 'data-policy' in dict(a):self.active=True
  if self.active:
   if t in ['h1','h2','h3']:self.headings+=1
   if t=='li':self.lists+=1
 def handle_endtag(self,t):
  if t=='article':self.active=False
 def handle_data(self,d):
  if self.active:self.text.append(d)
count=0
for p in (root/'src/content/legal').glob('*.md'):
 front=p.read_text().split('---',2)[1];meta=dict((k.strip(),json.loads(v.strip())) for line in front.splitlines() if ':' in line for k,v in [line.split(':',1)])
 for locale in ['','af/']:
  for slug in [meta['slug'],*meta['aliases']]:
   html=(root/'dist'/locale/slug/'index.html').read_text();parsed=Policy();parsed.feed(html);text=''.join(parsed.text)
   if meta.get('sourceSection'):text=text.removeprefix('PlaySmart account deletion')
   digest=hashlib.sha256(re.sub(r'\s+','',text).encode()).hexdigest()
   assert digest==meta['sourceTextSha256'],f'Published text mismatch: {locale}{slug}: {digest}'
   assert html.count('<h1')==1,f'Multiple page titles: {locale}{slug}'
   canonical=re.search(r'<link rel="canonical" href="([^"]+)"',html)
   if canonical: assert canonical.group(1).endswith('/'+locale+meta['slug']+'/')
   count+=1
 print(f'PASS: {meta["slug"]}: published wording preserved; {parsed.headings} headings, {parsed.lists} list items')
print(f'PASS: {count} canonical, legacy and Afrikaans policy pages match published source text (ignoring whitespace).')
