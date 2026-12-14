"""Compare built policy pages with their recorded published-source text hashes."""
import hashlib
import json
import pathlib
import re
from html.parser import HTMLParser

ROOT = pathlib.Path(__file__).resolve().parents[1]

class Policy(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.active = False
        self.in_title = False
        self.text = []
        self.title = []

    def handle_starttag(self, tag, attrs):
        if tag == 'article' and 'data-policy' in dict(attrs):
            self.active = True
        if self.active and tag == 'h1':
            self.in_title = True

    def handle_endtag(self, tag):
        if tag == 'h1':
            self.in_title = False
        if tag == 'article':
            self.active = False

    def handle_data(self, data):
        if self.active:
            self.text.append(data)
            if self.in_title:
                self.title.append(data)

documents = {}
for path in (ROOT / 'src/content/legal').glob('*.md'):
    frontmatter = path.read_text().split('---', 2)[1]
    metadata = dict(
        (key.strip(), json.loads(value.strip()))
        for line in frontmatter.splitlines() if ':' in line
        for key, value in [line.split(':', 1)]
    )
    documents[(metadata['slug'], metadata['locale'])] = metadata

count = 0
for slug in sorted({key[0] for key in documents}):
    source = documents[(slug, 'en')]
    aliases = sorted({alias for (document_slug, _), metadata in documents.items()
                      if document_slug == slug for alias in metadata['aliases']})
    for locale in ['en', 'af']:
        metadata = documents.get((slug, locale), source)
        prefix = 'af/' if locale == 'af' else ''
        for route in [slug, *aliases]:
            html = (ROOT / 'dist' / prefix / route / 'index.html').read_text()
            parsed = Policy()
            parsed.feed(html)
            text = ''.join(parsed.text)
            if metadata.get('sourceSection'):
                text = text.removeprefix(''.join(parsed.title))
            digest = hashlib.sha256(re.sub(r'\s+', '', text).encode()).hexdigest()
            assert digest == metadata['sourceTextSha256'], f'Published text mismatch: {prefix}{route}'
            assert html.count('<h1') == 1, f'Multiple page titles: {prefix}{route}'
            canonical = re.search(r'<link rel="canonical" href="([^"]+)"', html)
            if canonical:
                assert canonical.group(1).endswith('/' + prefix + slug + '/')
            count += 1
    print(f'PASS: {slug}: published wording preserved across canonical, legacy and language routes')
print(f'PASS: {count} rendered policy pages match source text, ignoring whitespace.')
