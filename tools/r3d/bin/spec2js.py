#!/usr/bin/env python3
"""spec2js.py <spec.json> <out.js> : emit window.SPEC for kit/runner.js (scene keys only)."""
import json, sys
s = json.load(open(sys.argv[1]))
keep = ('set', 'env', 'shot', 'tag', 'stat', 'pins', 'show', 'hide', 'place', 'move', 'fx', 'code')
out = {'title': s.get('title', {'top': 'ODD ARCHIVE', 'big': ''}), 'sets': s.get('sets', {}), 'actors': s.get('actors', {}),
       'beats': [{k: b[k] for k in keep if k in b} for b in s['beats']]}
open(sys.argv[2], 'w').write('window.SPEC = ' + json.dumps(out) + ';\n')
print('beats', len(out['beats']), 'sets', list(out['sets']), 'actors', list(out['actors']))
