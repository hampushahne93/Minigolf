exec(open('tools/texturer.py').read().split("N=1024")[0].split("rng=np.random")[0].replace("for a,b,s in [","for a,b,s in [][:0] and [").replace("for a,b in [('ez_16","for a,b in [][:0] and [('ez_16"))
src=open('tools/texturer.py').read();exec("rng=np.random"+src.split("rng=np.random",1)[1].split("N=1024")[0])
N=1024;Y,X=np.mgrid[0:N,0:N]/N;tau=2*np.pi
f=noise(N,[8,16,32,64,128,256,512],11);f2=noise(N,[4,8,16,32],12);fin=noise(N,[128,256,512],13);r1=noise(N,[4,8,16],14)
C=lambda a:np.array(a,np.float32)
# mattan i gratt sa att varje miljo kan fa egen farg
g=cv2.cvtColor(cv2.imread(A+'filt.webp'),cv2.COLOR_BGR2GRAY).astype(np.float32);sv('matta',np.clip(np.repeat((g/g.mean()*150)[...,None],3,-1),0,255).astype(np.uint8))
# sand med vindrander
rip=np.sin((Y*26+ (r1-.5)*5+(f2-.5)*1.6)*tau);h=rip*.35*(.35+f2)+fin*.8+f*.4
save('sand',C([.80,.66,.46])*(.72+.12*rip*(.4+f2)[...]*1+.34*fin+.12*f)[...,None],h,5)
# sno
sp=(fin>.70)*.06;save('sno',C([.90,.94,1.])*(.88+.12*f+sp)[...,None],f2*2.4+f*1.1+fin*.35,5)
# manjord med smakratrar
h=f*.8+fin*.7
for i in range(70):
  cx,cy=rng.random(2);r=.006+.05*rng.random()**4;d=np.hypot((X-cx+.5)%1-.5,(Y-cy+.5)%1-.5)/r;h=h+np.where(d<1,(d*d-1)*.6*min(1,r*40+.2)+.15,.15*np.exp(-(d-1)*3))*min(1.,r*45+.25)
save('mane',C([.50,.49,.475])*(.62+.3*f+.35*fin+.10*(h-h.mean()))[...,None],h,7)
# rod sandsten i lager
lay=np.zeros_like(X)
for k,a in [(3,.4),(7,.35),(17,.22),(41,.14)]: lay+=a*np.sin((Y*k+ (r1-.5)*.35*k*.25+rng.random())*tau)
t=np.clip(lay*.5+.5,0,1)[...,None];col=(C([.60,.27,.15])*(1-t)+C([.86,.53,.33])*t)*(.62+.45*f+.25*fin)[...,None];save('klippa',col,lay*1.2+f*1.6+fin*.5,7)
# granit
s2=noise(N,[256,512],21);blk=(s2<.27)[...,None];col=(C([.62,.57,.55])*(.7+.35*f+.3*fin)[...,None]);col=np.where(blk,col*.45,col);lav=np.clip((noise(N,[8,16,32,128],22)-.60)*9,0,1)[...,None];col=col*(1-lav*.6)+C([.62,.62,.42])*lav*.6;save('granit',col,f*2.2+fin*.7,5)
# is
cr=np.abs(noise(N,[4,8,16,32],31)-.5);c2=np.abs(noise(N,[8,16,32],32)-.5);ln=np.exp(-cr/.004)*.55+np.exp(-c2/.003)*.35
save('is',C([.56,.78,.90])*(.72+.28*r1+.12*f)[...,None]+ln[...,None]*.38,f2*.5+f*.15-ln*.12,2.2)
# metallplat med paneler
P=4;fx=(X*P)%1;fy=(Y*P)%1;e=np.minimum(np.minimum(fx,1-fx),np.minimum(fy,1-fy));m=np.clip((e-.012)/.012,0,1);id_=rng.random((P,P))[(Y*P).astype(int),(X*P).astype(int)]
rv=np.zeros_like(X)
for a in (.07,.93):
  for b in (.07,.93): rv=np.maximum(rv,np.clip(1-np.hypot(fx-a,fy-b)/.02,0,1))
wear=np.clip((f-.52)*3,0,1);save('plat',C([.72,.73,.75])*((.72+.14*id_+.12*fin)*(.35+.65*m)-wear*.10+rv*.12)[...,None],m*1.6+rv*1.2+fin*.12,4)
# plankor (dack och brygga)
k=8;b=(X*k)%1;ed=np.minimum(b,1-b);gr=cv2.GaussianBlur(np.random.default_rng(5).random((N,N)).astype(np.float32),(0,0),sigmaX=1,sigmaY=22);gr=(gr-gr.min())/np.ptp(gr);tone=rng.random(k)[(X*k).astype(int)];end=np.abs(((Y+rng.random(k)[(X*k).astype(int)])%1)-.5);gap=np.clip(ed/.025,0,1)*np.clip(end/.003,0,1)
save('plank',C([.66,.55,.42])*((.62+.25*tone+.42*(gr-.5)+.12*f)*(.25+.75*gap))[...,None],gap*1.5+gr*.6,5)
