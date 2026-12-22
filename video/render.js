// node render.js [tall|wide] [t1,t2,...]  -> MP4, or preview stills at the given seconds
const {chromium}=require('playwright'),{spawn}=require('child_process'),fs=require('fs'),os=require('os'),path=require('path');
(async()=>{const f=process.argv[2]||'tall',stills=process.argv[3],[W,H]=f==='wide'?[1920,1080]:[1080,1920],FPS=30,N=50*FPS;
const tmp=process.env.OUT||fs.mkdtempSync(path.join(os.tmpdir(),'tola-'));fs.mkdirSync(tmp,{recursive:true});
const b=await chromium.launch();const open=async()=>{const p=await b.newPage({viewport:{width:W,height:H}});p.on('pageerror',e=>{console.error(e);process.exit(1)});
 await p.goto(`file://${__dirname}/index.html?render&f=${f}`);await p.waitForFunction('window.ready');return p};
const shot=async(p,t,o)=>{await p.evaluate(t=>seek(t),t);await p.screenshot({path:o,type:'jpeg',quality:95})};
if(stills){const p=await open();for(const t of stills.split(','))await shot(p,+t,`${tmp}/${f}-${(+t).toFixed(2).padStart(5,'0')}.jpg`);await b.close();return}
let n=0;await Promise.all([...Array(4)].map(async()=>{const p=await open();while(n<N){const i=n++;await shot(p,i/FPS,`${tmp}/${String(i).padStart(5,'0')}.jpg`)}}));await b.close();
spawn('ffmpeg',['-y','-v','error','-framerate',FPS,'-i',`${tmp}/%05d.jpg`,'-i',`${__dirname}/audio.wav`,'-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-crf','17','-preset','slow','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',`${__dirname}/tola-missed-calls-${f==='wide'?'16x9':'9x16'}.mp4`],{stdio:'inherit'}).on('exit',c=>{fs.rmSync(tmp,{recursive:true});process.exit(c)})})();
