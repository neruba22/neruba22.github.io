// Public unityroom thumbnails and evaluation summaries. Hand-written project copy is not touched.
import {readFile,writeFile} from 'node:fs/promises';
import sharp from 'sharp';
import {fileURLToPath} from 'node:url';
import {Buffer} from 'node:buffer';
const path=new URL('../src/data/imported.json',import.meta.url);
const ratingsPath=new URL('../src/data/ratings.json',import.meta.url);
const entries=JSON.parse(await readFile(path,'utf8'));
const ratings={};
const retrievedAt=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo'}).format(new Date());
const decodeAttribute=value=>value
  .replaceAll('&quot;','"').replaceAll('&#039;',"'")
  .replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&amp;','&');
for(const entry of entries){
  const pageUrl=new URL(entry.source);
  if(pageUrl.hostname!=='unityroom.com')continue;
  const response=await fetch(pageUrl,{signal:AbortSignal.timeout(20000)});
  if(!response.ok)throw new Error(`${entry.slug}: HTTP ${response.status}`);
  const html=await response.text();
  const viewCount=Number(html.match(/<div class="title"><i class="far fa-eye"><\/i>閲覧<\/div>\s*<div class="body">([\d,]+)<\/div>/i)?.[1]?.replaceAll(',',''));
  if(!Number.isInteger(viewCount))throw new Error(`${entry.slug}: view count not found`);
  const chartAttribute=html.match(/<canvas[^>]+key="EvaluationChart"[^>]+data-data="([^"]+)"/i)?.[1];
  if(chartAttribute){
    const chart=JSON.parse(decodeAttribute(chartAttribute));
    const labels=chart.labels;
    const dataset=chart.datasets?.[0];
    const count=Number(dataset?.label?.match(/評価([\d,]+)件/)?.[1]?.replaceAll(',',''));
    if(!Array.isArray(labels)||!Array.isArray(dataset?.data)||labels.length!==dataset.data.length||!Number.isInteger(count)){
      throw new Error(`${entry.slug}: unexpected evaluation data`);
    }
    const scores=labels.map((label,index)=>({label,score:Number(dataset.data[index])}));
    if(scores.some(({score})=>!Number.isFinite(score)||score<0||score>5))throw new Error(`${entry.slug}: invalid evaluation score`);
    ratings[entry.slug]={ratings:scores,ratingCount:count,viewCount,ratingUpdatedAt:retrievedAt};
  }
  const source=html.match(/<meta\s+property="og:image"\s+content="([^"]+)"/i)?.[1]?.replaceAll('&amp;','&');
  if(!source)throw new Error(`${entry.slug}: thumbnail not found`);
  const url=new URL(source);
  if(url.protocol!=='https:'||!url.hostname.endsWith('.unityroom.com'))throw new Error('Unexpected image origin');
  const result=await fetch(url,{signal:AbortSignal.timeout(20000)});
  if(!result.ok)throw new Error(`${entry.slug}: image HTTP ${result.status}`);
  const buffer=Buffer.from(await result.arrayBuffer());
  const metadata=await sharp(buffer,{animated:true}).metadata();
  if(!['gif','png','jpeg','webp'].includes(metadata.format))throw new Error('Unsupported thumbnail');
  const extension=metadata.format==='jpeg'?'jpg':metadata.format;
  const filename=entry.image.toLowerCase().endsWith(`.${extension}`)?entry.image.split('/').pop():`${entry.slug}.${extension}`;
  await writeFile(new URL(`../public/images/${filename}`,import.meta.url),buffer);
  // Static alternative for pause, reduced motion and no-JavaScript browsers.
  if(metadata.format==='gif')await sharp(buffer,{animated:false}).webp({quality:88}).toFile(fileURLToPath(new URL(`../public/images/${entry.slug}.webp`,import.meta.url)));
  entry.image=`/images/${filename}`;entry.imageSource=source;
  console.log(`${entry.slug}: ${metadata.format}, ${metadata.pages??1} frames`);
}
await writeFile(path,JSON.stringify(entries,null,2)+'\n');
await writeFile(ratingsPath,JSON.stringify(ratings,null,2)+'\n');
