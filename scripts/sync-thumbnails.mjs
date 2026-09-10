// Public unityroom thumbnails only. Hand-written descriptions and overrides are not touched.
import {readFile,writeFile} from 'node:fs/promises';
import sharp from 'sharp';
import {fileURLToPath} from 'node:url';
import {Buffer} from 'node:buffer';
const path=new URL('../src/data/imported.json',import.meta.url);
const entries=JSON.parse(await readFile(path,'utf8'));
for(const entry of entries){
  const pageUrl=new URL(entry.source);
  if(pageUrl.hostname!=='unityroom.com')continue;
  const response=await fetch(pageUrl,{signal:AbortSignal.timeout(20000)});
  if(!response.ok)throw new Error(`${entry.slug}: HTTP ${response.status}`);
  const html=await response.text();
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
