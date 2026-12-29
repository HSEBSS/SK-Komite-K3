/* BSS Approval Sheet — no CDN or third-party PDF service.
 * Canvas renders the same form for screen and direct A3 landscape PDF download.
 * All personnel, times, status and TTD come from the authorized Apps Script API.
 */
(function(root){
  'use strict';
  const W=1150, SCALE=3, PER_GROUP=13, PER_PAGE=3, PAGE_W=1190.55, PAGE_H=841.89;
  const INK='#121212', MUTED='#626a66', GREEN='#146a4b', BLUE='#dbe8f4', LINE='#303030';
  const mk=()=>document.createElement('canvas');
  const txt=(v)=>String(v==null?'':v);
  function box(c,x,y,w,h,fill){
    if(fill){c.fillStyle=fill;c.fillRect(x,y,w,h);}
    c.strokeStyle=LINE;c.lineWidth=.6;c.strokeRect(x+.3,y+.3,w-.6,h-.6);
  }
  function text(c,t,x,y,size=9,bold=false,align='left',color=INK){
    c.font=(bold?'bold ':'')+size+'px Arial, sans-serif';c.fillStyle=color;c.textAlign=align;c.textBaseline='middle';c.fillText(txt(t),x,y);
  }
  function wrap(c,value,maxW,size,bold){
    c.font=(bold?'bold ':'')+size+'px Arial, sans-serif';
    const words=txt(value).split(/\s+/).filter(Boolean),out=[];let line='';
    for(let word of words){
      if(c.measureText(word).width>maxW){
        if(line){out.push(line);line='';}
        let piece='';
        for(const ch of word){if(piece&&c.measureText(piece+ch).width>maxW){out.push(piece);piece='';}piece+=ch;}
        word=piece;
      }
      const next=line?line+' '+word:word;
      if(line&&c.measureText(next).width>maxW){out.push(line);line=word;}else line=next;
    }
    if(line)out.push(line);return out.length?out:[''];
  }
  function fitted(c,value,x,y,w,h,size=9,bold=false,color=INK,maxLines=4){
    let lines=wrap(c,value,w-6,size,bold);
    while((lines.length>maxLines||lines.length*(size+1.5)>h-3)&&size>5.5){size-=.25;lines=wrap(c,value,w-6,size,bold);}
    if(lines.length>maxLines){lines=lines.slice(0,maxLines);lines[maxLines-1]+='…';}
    const step=size+1.5,first=y+h/2-(lines.length-1)*step/2;
    lines.forEach((line,i)=>text(c,line,x+w/2,first+i*step,size,bold,'center',color));
  }
  function leftFit(c,value,x,y,w,max=9,color=INK){
    let size=max;c.font=size+'px Arial, sans-serif';while(c.measureText(txt(value)).width>w&&size>6){size-=.25;c.font=size+'px Arial, sans-serif';}
    text(c,value,x,y,size,false,'left',color);
  }
  function dateParts(value){
    const v=txt(value),m=v.match(/^(\d{4})-(\d{2})-(\d{2})(?:\s+(\d{2}:\d{2}(?::\d{2})?))?/);
    const months=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
    if(!m)return [v||'-',''];
    return [Number(m[3])+' '+(months[Number(m[2])-1]||m[2])+' '+m[1],m[4]?m[4]+' WIB':''];
  }
  function chunks(data){
    const departments=Array.isArray(data.departments)?data.departments:[];
    const groups=departments.length?departments:[{title:'Dept.',people:[]}];
    const pages=[];
    for(let offset=0;offset<groups.length;offset+=PER_GROUP){
      const cols=groups.slice(offset,offset+PER_GROUP);
      const n=Math.max(1,...cols.map(g=>(g.people||[]).length));
      for(let row=0;row<n;row+=PER_PAGE)pages.push({cols,row,bands:Math.min(PER_PAGE,n-row)});
    }
    return pages;
  }
  function browserImage(src){
    return new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=reject;im.src=src;});
  }
  async function loadSignature(p,cache,env){
    if(!p||p.status!=='APPROVED'||!/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(p.signature||''))return null;
    if(!cache.has(p.signature)){
      const promise=(env.loadImage||browserImage)(p.signature).then(im=>{
        const iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height;
        if(iw!==900||ih!==300)return null;
        // Crop transparent margins only, keeping the original stroke proportions.
        const temp=env.createCanvas();temp.width=iw;temp.height=ih;
        const c=temp.getContext('2d');c.drawImage(im,0,0);
        const d=c.getImageData(0,0,iw,ih).data;let minX=iw,minY=ih,maxX=-1,maxY=-1;
        for(let y=0;y<ih;y++)for(let x=0;x<iw;x++){
          const i=(y*iw+x)*4;if(d[i+3]>20&&(d[i]<240||d[i+1]<240||d[i+2]<240)){minX=Math.min(minX,x);minY=Math.min(minY,y);maxX=Math.max(maxX,x);maxY=Math.max(maxY,y);}
        }
        if(maxX<0)return null;
        minX=Math.max(0,minX-5);minY=Math.max(0,minY-5);maxX=Math.min(iw-1,maxX+5);maxY=Math.min(ih-1,maxY+5);
        return {im,x:minX,y:minY,w:maxX-minX+1,h:maxY-minY+1};
      }).catch(()=>null);
      cache.set(p.signature,promise);
    }
    return cache.get(p.signature);
  }
  async function drawSlot(c,p,x,y,cw,cache,env){
    const DATE_H=26,SIGN_H=96,NAME_H=29,slot=DATE_H+SIGN_H+NAME_H;
    box(c,x,y,cw,DATE_H);box(c,x,y+DATE_H,cw,SIGN_H);box(c,x,y+DATE_H+SIGN_H,cw,NAME_H);
    const date=p&&p.status==='APPROVED'?dateParts(p.at):['-',''];
    fitted(c,'Date : '+date[0],x,y,cw,14,8,false,INK,2);
    if(date[1])fitted(c,date[1],x,y+13,cw,12,7.4,false,MUTED,1);
    if(!p)return slot;
    const proof=await loadSignature(p,cache,env);
    if(p.status==='APPROVED'){
      if(proof){
        const scale=Math.min((cw-10)/proof.w,(SIGN_H-24)/proof.h);
        const iw=proof.w*scale,ih=proof.h*scale;
        c.drawImage(proof.im,proof.x,proof.y,proof.w,proof.h,x+(cw-iw)/2,y+DATE_H+(SIGN_H-14-ih)/2,iw,ih);
        fitted(c,'APPROVED',x,y+DATE_H+SIGN_H-15,cw,14,7.8,true,GREEN,1);
      }else{
        fitted(c,'APPROVED',x,y+DATE_H+22,cw,18,8.2,true,GREEN,1);
        fitted(c,'Bukti TTD tidak tersedia / tidak valid',x,y+DATE_H+43,cw,30,7.5,false,'#a34520',4);
      }
    }else{
      fitted(c,'MENUNGGU',x,y+DATE_H+37,cw,22,8,false,MUTED,1);
    }
    fitted(c,p.name||'',x,y+DATE_H+SIGN_H,cw,NAME_H,8.7,true,INK,3);
    return slot;
  }
  async function renderPages(data,opts={}){
    const env={createCanvas:opts.createCanvas||mk,loadImage:opts.loadImage||browserImage};
    const pages=chunks(data), result=[],cache=new Map();
    let logo=null;
    // Optional approved corporate logo stored alongside the site (no cross-origin request).
    if(opts.logoUrl&&/^([A-Za-z0-9_.\/-]+\.(png|jpe?g|webp))$/i.test(opts.logoUrl)&&!opts.logoUrl.startsWith('/')&&!opts.logoUrl.includes('..')){
      try{logo=await env.loadImage(opts.logoUrl);}catch(_){}
    }
    for(let pi=0;pi<pages.length;pi++){
      const {cols,row,bands}=pages[pi];
      const SLOT=151,HEAD=185,H=HEAD+bands*SLOT+42;
      const cv=env.createCanvas();cv.width=Math.round(W*SCALE);cv.height=Math.round(H*SCALE);
      const c=cv.getContext('2d');c.scale(SCALE,SCALE);c.fillStyle='#fff';c.fillRect(0,0,W,H);
      const x=1,y=1,w=W-2,logoW=92,metaW=173,topH=27,formH=27,titleH=28;
      box(c,x,y,logoW,topH+formH);
      if(logo){
        const lw=logo.naturalWidth||logo.width,lh=logo.naturalHeight||logo.height;
        if(lw&&lh){const scale=Math.min((logoW-6)/lw,(topH+formH-6)/lh);c.drawImage(logo,x+(logoW-lw*scale)/2,y+(topH+formH-lh*scale)/2,lw*scale,lh*scale);}
      }else{
        text(c,'BSS',x+logoW/2,y+18,25,true,'center','#bc2527');
        fitted(c,'PT BINA SARANA SUKSES',x,y+31,logoW,19,6.5,true,INK,2);
      }
      box(c,x+logoW,y,w-logoW,topH,BLUE);
      fitted(c,'INTEGRATED BSS EXCELLENT SYSTEM',x+logoW,y,w-logoW,topH,13,true);
      box(c,x+logoW,y+topH,w-logoW-metaW,formH);
      fitted(c,'FORM',x+logoW,y+topH,w-logoW-metaW,formH,12,true);
      box(c,x,y+topH+formH,w-metaW,titleH);
      fitted(c,'APPROVAL SHEET',x,y+topH+formH,w-metaW,titleH,13,true);
      const f=data.form||{}, meta=[['No. Dok',f.number],['Revisi',f.revision],['Tanggal',f.date],['Halaman',(pi+1)+' dari '+pages.length]];
      const mx=x+w-metaW,mh=(formH+titleH)/4;
      meta.forEach(([label,value],i)=>{
        box(c,mx,y+topH+i*mh,57,mh);box(c,mx+57,y+topH+i*mh,metaW-57,mh);
        leftFit(c,label,mx+3,y+topH+(i+.5)*mh,52,8);
        leftFit(c,': '+txt(value),mx+60,y+topH+(i+.5)*mh,metaW-62,8);
      });
      const descY=y+topH+formH+titleH;box(c,x,descY,w,54);
      leftFit(c,'Description',x+5,descY+17,74,9);
      leftFit(c,': '+txt(f.description),x+87,descY+17,w-95,9);
      leftFit(c,'Nomor',x+5,descY+35,74,9);
      leftFit(c,': '+txt(f.skNumber),x+87,descY+35,w-95,9);
      const gridY=descY+54,requestCol=1,cw=w/(cols.length+requestCol);
      box(c,x,gridY,cw,48);fitted(c,'REQUEST BY',x,gridY,cw,48,9,true);
      box(c,x+cw,gridY,w-cw,15);fitted(c,'APPROVED BY',x+cw,gridY,w-cw,15,9,true);
      cols.forEach((g,i)=>{const xx=x+(i+1)*cw;box(c,xx,gridY+15,cw,33);fitted(c,g.title,xx,gridY+15,cw,33,9,true,INK,3);});
      for(let r=0;r<bands;r++){
        const yy=gridY+48+r*SLOT;
        // Requestor is displayed once per page; remaining bands stay genuinely blank.
        await drawSlot(c,r===0?data.request:null,x,yy,cw,cache,env);
        for(let i=0;i<cols.length;i++)await drawSlot(c,(cols[i].people||[])[row+r]||null,x+(i+1)*cw,yy,cw,cache,env);
      }
      const endY=gridY+48+bands*SLOT;
      leftFit(c,'Data per: '+txt(data.generatedAt),x+3,endY+13,w-6,8,MUTED);
      const warning=data.versionChanged?'PERHATIAN: dokumen telah berubah; approval yang tercatat perlu ditinjau terhadap versi SK.':data.requestorMissing?'Requestor belum ditemukan secara unik di Master; tanggal dan tanda tangan tetap kosong.':'';
      if(warning)leftFit(c,warning,x+3,endY+28,w-6,8,'#a34520');
      result.push(cv);
    }
    return result;
  }
  // Serialize a standard PDF with one high-resolution JPEG XObject per A3 landscape page.
  // No backend export service, no external SDK, and no signature data sent elsewhere.
  function jpegBytes(canvas){
    const b64=canvas.toDataURL('image/jpeg',.94).split(',')[1],bin=atob(b64),out=new Uint8Array(bin.length);
    for(let i=0;i<bin.length;i++)out[i]=bin.charCodeAt(i);
    return out;
  }
  function pdfBytes(canvases){
    if(!canvases.length)throw Error('Approval Sheet kosong.');
    const encoder=new TextEncoder(),parts=[],offsets=[0];let length=0;
    function append(v){const b=typeof v==='string'?encoder.encode(v):v;parts.push(b);length+=b.length;}
    function obj(id,body){offsets[id]=length;append(id+' 0 obj\n');if(Array.isArray(body))body.forEach(append);else append(body);append('\nendobj\n');}
    append('%PDF-1.4\n%\u00e2\u00e3\u00cf\u00d3\n');
    obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
    const kids=canvases.map((_,i)=>(3+i*3)+' 0 R').join(' ');
    obj(2,'<< /Type /Pages /Count '+canvases.length+' /Kids ['+kids+'] >>');
    for(let i=0;i<canvases.length;i++){
      const cv=canvases[i],page=3+i*3,content=page+1,image=page+2;
      const margin=20,width=PAGE_W-2*margin,height=Math.min(PAGE_H-2*margin,width*cv.height/cv.width);
      const actualWidth=height*cv.width/cv.height,dx=(PAGE_W-actualWidth)/2,dy=PAGE_H-margin-height;
      const stream='q\n'+actualWidth.toFixed(3)+' 0 0 '+height.toFixed(3)+' '+dx.toFixed(3)+' '+dy.toFixed(3)+' cm\n/Im0 Do\nQ\n';
      obj(page,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+PAGE_W+' '+PAGE_H+'] /Resources << /XObject << /Im0 '+image+' 0 R >> >> /Contents '+content+' 0 R >>');
      obj(content,['<< /Length '+encoder.encode(stream).length+' >>\nstream\n',stream,'endstream']);
      const bytes=jpegBytes(cv);
      obj(image,['<< /Type /XObject /Subtype /Image /Width '+cv.width+' /Height '+cv.height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+bytes.length+' >>\nstream\n',bytes,'\nendstream']);
    }
    const xref=length,count=3+canvases.length*3;
    append('xref\n0 '+count+'\n0000000000 65535 f \n');
    for(let id=1;id<count;id++)append(String(offsets[id]).padStart(10,'0')+' 00000 n \n');
    append('trailer\n<< /Size '+count+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');
    const all=new Uint8Array(length);let at=0;for(const p of parts){all.set(p,at);at+=p.length;}return all;
  }
  function save(canvases,generatedAt){
    const bytes=pdfBytes(canvases),file=new Blob([bytes],{type:'application/pdf'}),url=URL.createObjectURL(file);
    const a=document.createElement('a'),stamp=String(generatedAt||'').slice(0,10).replace(/[^0-9-]/g,'');
    a.href=url;a.download='Approval_Sheet_Komite_K3'+(stamp?'_'+stamp:'')+'.pdf';
    document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),3000);
  }
  root.K3ApprovalSheet={renderPages,pdfBytes,save};
})(typeof window!=='undefined'?window:globalThis);
