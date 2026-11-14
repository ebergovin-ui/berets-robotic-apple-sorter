(() => {
  const style=document.createElement('style');
  style.textContent=`body{margin:0;background:#11151b;color:#eef1f5;font-family:Arial,sans-serif}.app-shell{max-width:none;padding:0}.topbar,.controls-card,.simulation-card,.view-actions,.scene-hint,.fps{display:none!important}.viewer-card{height:calc(100vh - 98px);border:0;border-radius:0;box-shadow:none;background:#11151b}#scene{width:100%;height:100%;display:block}#recording-controls{height:98px;box-sizing:border-box;padding:14px 24px;display:flex;align-items:center;gap:12px;background:#1a2029;border-top:1px solid #3b444f}#recording-controls button{border:1px solid #77838f;background:#e8edf2;color:#111;border-radius:4px;padding:10px 15px;cursor:pointer;font:14px Arial}#recording-controls button:disabled{opacity:.5;cursor:default}#recording-status{font:14px Arial;max-width:540px}#recording-controls small{display:block;color:#b3beca;margin-top:5px}@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}`;
  document.head.append(style);
  const exportStyle=document.createElement('style');exportStyle.textContent='.viewer-card{width:1280px!important;height:632px!important}#recording-controls{position:fixed;bottom:0;left:0;right:0;z-index:20}body{padding-bottom:98px}';document.head.append(exportStyle);
  const panel=document.createElement('div');panel.id='recording-controls';
  panel.innerHTML='<button id="preview-cycle" disabled>Preview complete tray cycle</button><button id="record-cycle" disabled>Record full cycle</button><div id="recording-status">Loading original CAD models…<small>Local browser visualisation. No hardware is connected.</small></div>';
  document.body.append(panel);
  const status=document.querySelector('#recording-status');
  const source=document.querySelector('#scene');
  const out=document.createElement('canvas');out.width=1280;out.height=800;
  const ctx=out.getContext('2d',{alpha:false});
  let phase='Ready',running=false,frames=0;
  const log=[];
  const note=t=>{phase=t;log.push({time:performance.now(),stage:t});};
  const sleep=ms=>new Promise(r=>setTimeout(r,ms));
  function composite(){
    ctx.fillStyle='#10151c';ctx.fillRect(0,0,1280,800);
    ctx.drawImage(source,0,68,1280,632);
    ctx.fillStyle='#eef2f6';ctx.font='bold 22px Arial';ctx.fillText('BERETS',34,36);
    ctx.font='14px Arial';ctx.fillStyle='#b7c2cf';ctx.fillText('ROBOTIC APPLE SORTER',148,35);
    ctx.textAlign='right';ctx.fillText('BROWSER VISUALISATION',1246,35);ctx.textAlign='left';
    ctx.fillStyle='#1b2430';ctx.fillRect(0,700,1280,100);
    ctx.font='bold 20px Arial';ctx.fillStyle='#f0f3f7';ctx.fillText(phase,34,738);
    ctx.font='14px Arial';ctx.fillStyle='#aebbc9';ctx.fillText('Full tray → colour stack → empty tray → sorting station → standby',34,770);
    ctx.textAlign='right';ctx.font='12px Arial';ctx.fillText('Recorded locally from the project viewer',1246,770);ctx.textAlign='left';
    frames++;requestAnimationFrame(composite);
  }
  requestAnimationFrame(composite);
  function ready(){
    if(!window.BERETSRoutePreview?.ready)return;
    document.querySelector('#preview-cycle').disabled=false;document.querySelector('#record-cycle').disabled=false;
    status.innerHTML='Original model loaded.<small>Recordings include the complete tray-replacement route.</small>';
    window.BERETSRoutePreview.prepareRoute('green',1,6);
    document.querySelector('#trajectory-color').value='green';
    document.querySelector('#trajectory-color').dispatchEvent(new Event('change'));
    document.querySelector('#trajectory-speed').value='125';
    document.querySelector('#trajectory-speed').dispatchEvent(new Event('input'));
  }
  window.addEventListener('berets-route-preview-ready',ready);ready();
  const labels={
    'Полный':'Approach the full tray','Ввод вил':'Insert the forks','К оси':'Lift and retract','В стопку':'Move the full tray to its colour stack',
    'Пустой':'Collect an empty tray','На станцию':'Install the replacement tray','Ожидание':'Return to standby'
  };
  async function cycle(record){
    if(running)return;running=true;frames=0;log.length=0;
    window.BERETSRecordingView?.();
    document.querySelectorAll('#recording-controls button').forEach(b=>b.disabled=true);
    document.querySelector('#trajectory-reset').click();
    const api=window.BERETSRoutePreview;
    api.prepareRoute('green',1,6);document.querySelector('#trajectory-color').value='green';
    window.BERETSDigitalTwin.previewStationApples('green',2);
    let recorder,done;
    if(record){
      const chunks=[];const stream=out.captureStream(30);
      const mime=MediaRecorder.isTypeSupported('video/webm;codecs=vp9')?'video/webm;codecs=vp9':'video/webm';
      recorder=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:6000000});
      recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
      done=new Promise((resolve,reject)=>{recorder.onstop=async()=>{
        try{const blob=new Blob(chunks,{type:'video/webm'});const res=await fetch('/capture/full-cycle.webm',{method:'POST',body:blob});if(!res.ok)throw Error('Recording save failed');resolve(blob.size)}catch(e){reject(e)}
      }});recorder.start(250);
    }
    note('Two apples collected. Pause feeding for tray replacement.');
    await sleep(1500);
    document.querySelector('#trajectory-start').click();
    await sleep(100);
    const start=performance.now();let wasRunning=false;
    while(performance.now()-start<70000){
      const active=document.querySelector('#trajectory-start').disabled;
      const text=document.querySelector('#trajectory-state').textContent;
      if(active)wasRunning=true;
      if(wasRunning&&!active)break;
      const next=text;
      if(next!==phase)note(next);
      status.textContent=text;
      if(!wasRunning&&performance.now()-start>1500)throw Error(text);
      await sleep(50);
    }
    if(!wasRunning)throw Error('The trajectory did not start');
    const state=window.BERETSDigitalTwin.getContainerState();
    const stationId=state.stations.green;
    if(!state.filledStacks.green.some(Boolean)||state.emptyStack.filter(Boolean).length!==5||!stationId)throw Error('Final container state does not match a completed exchange');
    note('Replacement installed. Ready for the next apples.');
    await sleep(1600);
    const manifest={viewer:'BERETS Classic CAD browser visualisation',colour:'green',completed:true,frames,containerState:state,stages:log};
    if(record){recorder.stop();const bytes=await done;await fetch('/capture/manifest.json',{method:'POST',body:JSON.stringify(manifest)});status.textContent='Recording saved: '+Math.round(bytes/1024)+' KB. Complete exchange verified.';}
    else status.textContent='Preview complete. Full tray stored, empty tray installed.';
    out.toBlob(blob=>fetch('/capture/still.png',{method:'POST',body:blob}),'image/png');
    running=false;document.querySelectorAll('#recording-controls button').forEach(b=>b.disabled=false);
  }
  for(const [id,record] of [['preview-cycle',false],['record-cycle',true]])document.querySelector('#'+id).addEventListener('click',()=>cycle(record).catch(e=>{status.textContent='Recording error: '+e.message;running=false;document.querySelectorAll('#recording-controls button').forEach(b=>b.disabled=false)}));
})();
