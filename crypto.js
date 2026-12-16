const names=['Wasserlabor','Neun Kugeln','Müller-Rätsel','Sanduhren','Der sparsame Massstab','Türme von Hanoi'];
const words=['WASSER','KUGELN','MUEHLE','GLASZEIT','LINEAL','TUERME'];
const clean=s=>s.toUpperCase().replaceAll('Ä','AE').replaceAll('Ö','OE').replaceAll('Ü','UE').normalize('NFD').replace(/[^A-Z]/g,'');
function encrypt(word,k){return [...word].map((c,i)=>String.fromCharCode(65+(c.charCodeAt()+k.charCodeAt(i%k.length)-130)%26)).join('')}
