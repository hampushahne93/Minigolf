import cv2,numpy as np
from scipy.spatial import cKDTree
D='/home/claude/dl/t/';A='public/assets/'
def sv(n,im,q=82): cv2.imwrite(A+n+'.webp',im,[cv2.IMWRITE_WEBP_QUALITY,q])
for a,b,s in [('ez_1.jpeg','bjork',512),('ez_2.jpeg','bjork_n',512),('ez_5.jpeg','ek',512),('ez_6.jpeg','ek_n',512),('ez_9.jpeg','tall',512),('ez_10.jpeg','tall_n',512),('grass.jpg','gras',1024),('dirt_color.jpg','jord',512),('dirt_normal.jpg','jord_n',512),('water.jpg','vatten',512)]:
  sv(b,cv2.resize(cv2.imread(D+a),(s,s),interpolation=cv2.INTER_AREA))
for a,b in [('ez_16.png','blad_ask'),('ez_17.png','blad_asp'),('ez_18.png','blad_ek'),('ez_19.png','blad_gran')]:
  im=cv2.resize(cv2.imread(D+a,-1),(512,512),interpolation=cv2.INTER_AREA)
  if 'asp' in b: # hostgult lov till sommargront
    h=cv2.cvtColor(im[...,:3],cv2.COLOR_BGR2HSV).astype(np.int32);m=h[...,1]>60;h[...,0][m]=np.clip(h[...,0][m]+22,0,179);h[...,2][m]=h[...,2][m]*70//100;im[...,:3]=cv2.cvtColor(h.astype(np.uint8),cv2.COLOR_HSV2BGR)
  # dra ut fargen under genomskinliga pixlar sa att kanterna inte blir morka
  al=im[...,3]; c=im[...,:3].astype(np.float32);w=(al>128).astype(np.float32);cc=c*w[...,None];k=(41,41);bl=cv2.GaussianBlur(cc,k,9)/np.maximum(cv2.GaussianBlur(w,k,9),1e-3)[...,None];mean=(cc.sum((0,1))/w.sum());far=cv2.GaussianBlur(w,k,9)<.01
  bl[far]=mean;im[...,:3]=np.where(w[...,None]>0,c,bl).clip(0,255).astype(np.uint8);sv(b,im,88)
rng=np.random.default_rng(4)
def noise(n,o,seed):
  r=np.random.default_rng(seed);out=np.zeros((n,n),np.float32);a=1;t=0
  for k in o:
    g=r.random((k,k)).astype(np.float32);g=np.pad(g,2,mode='wrap');s=n//k;big=cv2.resize(g,None,fx=s,fy=s,interpolation=cv2.INTER_CUBIC)[2*s:2*s+n,2*s:2*s+n];out+=a*big;t+=a;a*=.55
  return out/t
def vor(pts,n,k=2):
  P=np.concatenate([pts+[i,j] for i in(-1,0,1) for j in(-1,0,1)]);idx=np.tile(np.arange(len(pts)),9)
  g=(np.arange(n)+.5)/n;X,Y=np.meshgrid(g,g);d,i=cKDTree(P).query(np.stack([X,Y],-1).reshape(-1,2),k=k);return d.reshape(n,n,k),idx[i[:,0]].reshape(n,n)
def nrm(h,s):
  dx=(np.roll(h,-1,1)-np.roll(h,1,1))*s;dy=(np.roll(h,-1,0)-np.roll(h,1,0))*s;l=1/np.sqrt(dx*dx+dy*dy+1);return np.stack([l*.5+.5,(dy*l)*.5+.5,(-dx*l)*.5+.5],-1)
def save(n,col,h,s): sv(n,(np.clip(col,0,1)*255).astype(np.uint8)[...,::-1]);sv(n+'_n',(nrm(h,s)*255).astype(np.uint8),86)
N=1024
f=noise(N,[8,16,32,64,128,256,512],1);f2=noise(N,[4,8,16,32],2)
# grus
p=rng.random((5200,2));d,i=vor(p,N);r=np.clip((d[...,1]-d[...,0])*70,0,1);dome=np.sqrt(r)
v=rng.random(5200)[i];w=rng.random(5200)[i]
base=np.array([.60,.55,.48]);col=base*(.55+.6*v[...,None])*(1+(w[...,None]-.5)*np.array([.18,.02,-.16]))*(.35+.65*dome[...,None])*(.8+.4*f[...,None]);save('grus',col,dome*(.6+.4*v)+f*.2,5)
# huggna stenblock i forband
n=N;Y,X=np.mgrid[0:n,0:n]/n;rows=6;ry=Y*rows;ri=ry.astype(int);off=np.array([0,.37,.11,.5,.24,.68]);cols=4
wx=(X+off[ri]/cols*1.0+ (f2-.5)*.012)%1;cx=wx*cols;ci=cx.astype(int)
jit=rng.random((rows,cols));ex=np.minimum(cx%1,1-cx%1)/cols;ey=np.minimum(ry%1,1-ry%1)/rows;e=np.minimum(ex,ey)+(f-.5)*.012
m=np.clip((e-.004)/.012,0,1);m=m*m*(3-2*m);t=jit[ri,ci];hue=rng.random((rows,cols))[ri,ci]
g=(.50+.22*t+(f-.5)*.55+(f2-.5)*.25);col=g[...,None]*(np.array([1,.95,.87])+(hue[...,None]-.5)*np.array([.10,.0,-.10]));col=col*m[...,None]+(1-m[...,None])*np.array([.34,.32,.29])*(.7+.6*f[...,None]);save('sten',col,m*.9+f*.9*m+t*.1,6)
# rodfargad panel med lockbrador (vit version farglaggs i spelet)
k=8;b=(X*k)%1;lock=(b<.26);edge=np.minimum(np.abs(b-0),np.minimum(np.abs(b-.26),np.abs(b-1)))
grain=cv2.GaussianBlur(np.random.default_rng(3).random((n,n)).astype(np.float32),(0,0),sigmaX=.8,sigmaY=26);grain=(grain-grain.min())/(np.ptp(grain))
bid=(X*k).astype(int)*2+lock;tone=rng.random(2*k+2)[bid]
g=(.78+.14*tone+.22*(grain-.5)*2+(f2-.5)*.15)*(1-.55*np.exp(-edge/.03)*(~lock));save('panel',np.repeat(g[...,None],3,-1),lock*1.2+grain*.35,5)
# takspan/tegel
rows=10;cols=8;ry=Y*rows;ri=ry.astype(int);cx=(X*cols+(ri%2)*.5)%cols;ci=cx.astype(int);fx=cx%1;fy=ry%1
t=rng.random((rows,cols))[ri,ci];hump=np.sin(fx*np.pi)**.6;g=(.55+.35*t)*(.45+.55*hump)*(.55+.45*fy)*(.8+.4*f);save('tak',g[...,None]*np.array([1.05,.52,.38]),hump*.8+fy*1.4,7)
