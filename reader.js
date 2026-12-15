/* line reader: PaddleOCR English model (Apache 2.0) run on the phone */
let session;
async function reader(){if(session)return session;const get=async f=>new Uint8Array(await(await fetch(f)).arrayBuffer()),a=await get('ortwasm.aa'),b=await get('ortwasm.ab'),w=new Uint8Array(a.length+b.length);w.set(a);w.set(b,a.length);
ort.env.wasm.numThreads=1;ort.env.wasm.wasmBinary=w;ort.env.wasm.wasmPaths=new URL('./',location.href).href;return session=await ort.InferenceSession.create(await get('reader.onnx'),{executionProviders:['wasm']})}
async function readLine(img,allow){const s=await reader(),H=48,W=Math.max(48,Math.min(1280,Math.ceil(img.width*H/img.height))),c=el('canvas');c.width=Math.max(W,320);c.height=H;const g=c.getContext('2d',{willReadFrequently:true});g.fillStyle='#fff';g.fillRect(0,0,c.width,H);g.drawImage(img,0,0,W,H);const d=g.getImageData(0,0,c.width,H).data,n=c.width*H,x=new Float32Array(3*n);
for(let p=0;p<n;p++){x[p]=d[p*4+2]/127.5-1;x[n+p]=d[p*4+1]/127.5-1;x[2*n+p]=d[p*4]/127.5-1}
const out=(await s.run({[s.inputNames[0]]:new ort.Tensor('float32',x,[1,3,H,c.width])}))[s.outputNames[0]],[,T,N]=out.dims,P=out.data,ok=allow&&CHARS.map((ch,i)=>allow.includes(ch));let text='',last=0,sum=0,count=0,low=1;
for(let t=0;t<T;t++){let best=0,bp=P[t*N];for(let i=1;i<N;i++)if(P[t*N+i]>bp&&(!ok||ok[i-1])){bp=P[t*N+i];best=i}if(best&&best!==last){text+=CHARS[best-1];sum+=bp;count++;low=Math.min(low,bp)}last=best}
return{text:text.trim(),c:count?100*sum/count:0,low:100*low}}
