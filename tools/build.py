#!/usr/bin/env python3
"""Build index.html from src/. Run: python3 tools/build.py"""
import glob,os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
r=lambda p:open(os.path.join(R,p)).read()
css=r('src/style.css')[:-1]
js=''.join(open(f).read() for f in sorted(glob.glob(os.path.join(R,'src/js/*.js'))))[:-1]
out=r('src/index.tpl.html').replace('/*@CSS*/',css,1).replace('//@JS',js,1)
open(os.path.join(R,'index.html'),'w').write(out)
print('built index.html',len(out),'bytes')
