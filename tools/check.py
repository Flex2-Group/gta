#!/usr/bin/env python3
"""Build + syntax-check the game JS with macOS JavaScriptCore (no browser needed). Run: python3 tools/check.py"""
import subprocess,os,glob,sys,tempfile
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
subprocess.run([sys.executable,os.path.join(R,'tools/build.py')],check=True)
js=''.join(open(f).read() for f in sorted(glob.glob(os.path.join(R,'src/js/*.js'))))
t=tempfile.NamedTemporaryFile('w',suffix='.mjs',delete=False);t.write(js);t.close()
J='/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc'
r=subprocess.run([J,'-e',f'try{{checkModuleSyntax(read("{t.name}"));print("OK")}}catch(e){{print("ERR "+e+" @"+(e.line||0))}}'],capture_output=True,text=True)
if r.stdout.startswith('OK'):print('syntax OK');sys.exit(0)
r.stderr=r.stdout
# map error line back to source file
import re
m=re.search(r'@(\d+)|:(\d+)',r.stderr);m=m and (m.group(1) or m.group(2));ln=int(m) if m else 0;acc=0
for f in sorted(glob.glob(os.path.join(R,'src/js/*.js'))):
    n=open(f).read().count('\n')
    if ln<=acc+n:print(f'ERROR in {os.path.basename(f)} line {ln-acc}');break
    acc+=n
print('\n'.join(l[:300] for l in r.stderr.splitlines()[:8]));sys.exit(1)
