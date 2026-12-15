import sys
head=open('/root/channel/r3d/core_head.html').read(); tail=open('/root/channel/r3d/core_tail.html').read()
sc="\n".join(open(f).read() for f in sys.argv[1:-1]); open(sys.argv[-1],'w').write(head+"\n"+sc+"\n"+tail)
