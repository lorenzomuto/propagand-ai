const fs=require('node:fs');const vm=require('node:vm');const assert=require('node:assert/strict');
const html=fs.readFileSync(require('node:path').join(__dirname,'../docs/index.html'),'utf8');
const ids=new Map(),tabs=[],presets=[],downloads=[],clipboard=[];
class El{
 constructor(tag='div',id=''){this.tag=tag;this.id=id;this.text='';this.children=[];this.dataset={};this.attributes={};this.value='';this.disabled=false;this.style={};this.events={};this.validation='';}
 set textContent(x){this.text=String(x);this.children=[]}get textContent(){return this.text+this.children.map(c=>c.textContent).join('\n')}
 append(...children){this.children.push(...children)} replaceChildren(){this.children=[];this.text=''}setAttribute(k,v){this.attributes[k]=String(v)}
 addEventListener(k,f){this.events[k]=f} focus(){this.focused=true}click(){if(this.tag==='a')downloads.push(this);else this.onclick?.()}
 setCustomValidity(x){this.validation=x}reportValidity(){return !this.validation}select(){}remove(){}
}
for(const m of html.matchAll(/<(\w+)[^>]*\bid="([^"]+)"[^>]*>/g)){const x=new El(m[1],m[2]);ids.set(x.id,x);const tab=m[0].match(/data-tab="([^"]+)"/);if(tab){x.dataset.tab=tab[1];tabs.push(x)}}
for(const m of html.matchAll(/<button[^>]*data-example="([^"]+)"[^>]*>/g)){const x=new El('button');x.dataset.example=m[1];presets.push(x)}
const doc={getElementById:id=>ids.get(id),querySelectorAll:s=>s==='.tab'?tabs:s==='[data-example]'?presets:[],createElement:t=>new El(t),body:new El('body')};
const blobs=[];const c={document:doc,navigator:{clipboard:{writeText:async text=>clipboard.push(text)}},Blob,URL:{createObjectURL:b=>{blobs.push(b);return 'blob:test'},revokeObjectURL:()=>{}},setTimeout:()=>{},console};vm.createContext(c);const js=html.match(/<script>([\s\S]*?)<\/script>/)[1];new vm.Script(js).runInContext(c);
const $=id=>ids.get(id),out=()=>$('out').textContent, has=t=>assert.ok(out().includes(t),t),tab=n=>tabs.find(e=>e.dataset.tab===n).click(),input=(id,v)=>{$(id).value=v;$('brief').events.input()},build=()=>$('brief').events.submit({preventDefault(){}});
(async()=>{assert.equal(tabs.length,5);has('Evidence ledger');has('Illustrative example');$('nextStage').click();has('Creative hypothesis');tabs[1].events.keydown({key:'ArrowRight',preventDefault(){}});has('Missing evidence or reference');
tab('tell');has('Three opening approaches');has('[Insert a verified fact');assert.equal($('out').children.filter(e=>e.className==='hook').length,3);tab('test');has('Primary metric');assert.equal($('nextStage').disabled,true);
input('topic','<img src=x onerror=alert(1)>');has('Your brief has changed');assert.equal($('copyPrompt').disabled,true);assert.equal($('downloadWorksheet').disabled,true);
input('evidence','Sample assertion');input('proofSource','https://example.com/claim');build();tab('prove');has('Verification pending');input('proofStatus','checked');build();has('User-marked checked');tab('tell');has('Sample assertion');input('proofStatus','contradicted');build();tab('prove');has('Do not use as proof');tab('tell');assert.ok(!out().includes('Sample assertion'));
$('downloadWorksheet').click();const md=await blobs[0].text();for(const n of ['OBSERVE','FEEL','PROVE','TELL','TEST','Do not use as proof'])assert.ok(md.includes(n),n);assert.equal(downloads[0].download,'propagand-ai-worksheet.md');$('copyPrompt').click();await Promise.resolve();assert.ok(clipboard[0].includes('independently verified claims'));
for(const [ex,f] of [['coffee','short'],['museum','carousel'],['creator','caption']]){presets.find(p=>p.dataset.example===ex).click();assert.equal($('format').value,f);assert.equal($('proofStatus').value,'unverified');tab('tell');assert.equal($('out').children.filter(e=>e.className==='hook').length,3)}
$('reset').click();has('Evidence ledger');input('topic','   ');build();assert.equal($('topic').validation,'Enter a topic.');input('topic','A new story');build();has('A new story');assert.equal($('topic').validation,'');console.log('PASS: 5 stages, keyboard event, 3 presets, stale-result guard, 3 proof states, Markdown export, clipboard prompt, reset and invalid topic (simulated DOM).');})().catch(e=>{console.error(e);process.exit(1)});
