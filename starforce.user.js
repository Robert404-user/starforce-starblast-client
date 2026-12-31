// ==UserScript==
// @name         Starforce Client
// @namespace    starforce.atlas
// @version      2.8.21
// @author       Robert
// @description  StarForce for Starblast.io by Robert. Automatically loads the latest signed client at launch. Press Shift for settings.
// @copyright    2026 Robert. All rights reserved.
// @license      All rights reserved
// @antifeature  tracking Installs, active players, flight time and average FPS. On by default. Turn off in basic settings or Performance.
// @antifeature  membership A Discord code unlocks the switch to hide community promotions.
// @icon         https://starforce-5hn.pages.dev/orbit.svg
// @require      https://starforce-5hn.pages.dev/download/verify/v1-9270eee5730d6795.js#sha256=9270eee5730d6795e6323e130d546271e54860cc9d13848984a02aa0b3f0eb46
// @match        https://starblast.io/*
// @run-at       document-start
// @sandbox      raw
// @grant        none
// @updateURL    https://starforce-5hn.pages.dev/download/starforce.meta.js
// @downloadURL  https://starforce-5hn.pages.dev/download/starforce.user.js
// ==/UserScript==
// STARFORCE · Copyright © 2026 Robert (RbtNotFound). All rights reserved.
// The loader version is independent of the client version. The pinned
// verifier authenticates a small data record. The browser checks the
// external script with Subresource Integrity before it can run.
(() => {
  'use strict';
  if(location.origin!=='https://starblast.io' || location.pathname.includes('modding'))return;
  const host=window===top;
  if(!host && (parent!==top || !(
      location.pathname==='/' && window.frameElement?.id==='sf-atlas-web' ||
      location.pathname==='/app.html' && window.frameElement?.id==='sf-atlas-desktop')))return;
  const slot='__sfLaunchV1';
  if(window.__sfAtlasMounted || Object.hasOwn(window,slot))return;
  const home=host && location.pathname==='/' && !location.hash.slice(1) &&
    /^(\?atlas=(desktop|free|web|setup))?$/.test(location.search) &&
    !document.querySelector('#canvaswrapper canvas');
  const skipKey='sf.vanilla.once';
  if(host)try{
    const until=Number(sessionStorage.getItem(skipKey));
    sessionStorage.removeItem(skipKey);
    if(until>Date.now() && until<=Date.now()+30000)return;
  }catch{}
  const state={current:null};
  Object.defineProperty(window,slot,{value:state,configurable:true});
  const base='https://starforce-5hn.pages.dev';
  const installer=base+'/download/starforce.user.js';
  const main=ready();
  const finishGraphics=home?()=>{}:earlyGraphics();
  start().catch(()=>{
    finishGraphics(false);
    main.then(problem).catch(()=>{});
  });

  // GitHub selects the release. A signed Pages mirror covers a GitHub outage.
  // The shared half-minute cache key contains no player or machine identifier.
  // Layout switches reuse the signed release, even during a new deployment.
  async function current(){
    if(!host && parent[slot]?.current)return parent[slot].current;
    const channel='https://raw.githubusercontent.com/Robert404-user/starforce-starblast-client/main/current.json';
    const selected=await record(channel+'?r='+Math.floor(Date.now()/30000),3500);
    if(selected!==undefined)return selected;
    return record(base+'/current.json',5000);
  }
  async function record(url,limit){
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),limit);
    try{
      const response=await fetch(url,{
        method:'GET',mode:'cors',credentials:'omit',cache:'no-store',
        redirect:'error',referrerPolicy:'no-referrer',signal:controller.signal
      }).catch(()=>null);
      if(!response||response.status===429||response.status>=500)return;
      if(response.status!==200 || !/^(?:application\/json|text\/plain)(?:;|$)/i.test(response.headers.get('content-type')) ||
         Number(response.headers.get('content-length'))>1024)throw Error('Release unavailable');
      const reader=response.body.getReader(),buffer=new Uint8Array(1024);
      let used=0;
      for(;;){
        const {done,value}=await reader.read();
        if(done)break;
        if(value.length>buffer.length-used){controller.abort();throw Error('Release too large')}
        buffer.set(value,used);used+=value.length;
      }
      return JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(buffer.subarray(0,used)));
    }finally{clearTimeout(timeout)}
  }
  async function start(){
    const pinned=await verifyStarForceRelease(await current());
    await main;
    if(window.__sfAtlasMounted){finishGraphics(false);return}
    const {version,sha256,signature,integrity}=pinned;
    state.current=Object.freeze({version,sha256,signature});
    Object.freeze(state);
    const entry='startStarforce_'+version.replaceAll('.','_');
    const src=base+'/download/client/'+version+'-'+sha256.slice(0,16)+'.js';
    await new Promise((ok,no)=>{
      const tag=document.createElement('script');
      if(!('integrity' in tag))return no(Error('Integrity checks unavailable'));
      const timer=setTimeout(()=>end(false),15000);
      function end(success){
        clearTimeout(timer);
        tag.onload=tag.onerror=null;tag.remove();
        if(success && typeof window[entry]==='function')ok();
        else no(Error('Could not load the signed client'));
      }
      tag.crossOrigin='anonymous';tag.referrerPolicy='no-referrer';
      tag.integrity=integrity;tag.src=src;tag.async=true;
      tag.onload=()=>end(true);tag.onerror=()=>end(false);
      (document.head||document.documentElement).append(tag);
    });
    finishGraphics(false);
    if(window.__sfAtlasMounted)return;
    const run=window[entry];
    run();
    if(window.__sfAtlasVersion!==version)throw Error('Client did not start');
    finishGraphics(true);
  }

  function ready(){
    return new Promise(resolve=>{
      function begin(){
        if(home && !window.__sfAtlasMounted){
          // Reserve only the empty launcher page. Invitation links, direct game
          // pages and both game frames must retain their original documents.
          document.open();
          document.write('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>StarForce</title></head><body style="margin:0;background:#09081a;color:#fff;font:16px system-ui"><main id="sf-launch" style="min-height:100vh;display:grid;place-content:center;text-align:center;padding:24px;box-sizing:border-box"><strong style="font-size:clamp(34px,6vw,68px);font-style:italic;letter-spacing:-.05em">Star<span style="color:#b18cff">Force</span></strong><p role="status" style="color:#cdc6ec">Checking for updates…</p></main></body></html>');
          document.close();
        }
        resolve();
      }
      if(document.documentElement){begin();return}
      const observer=new MutationObserver(()=>{
        if(document.documentElement){observer.disconnect();begin()}
      });
      observer.observe(document,{childList:true});
    });
  }

  // Preserve the first WebGL context options while the browser loads the
  // verified client. Remove this one-shot hook before handing over. There
  // is never a network operation or a release check on a graphics call.
  function earlyGraphics(){
    let gpu=true,lowLatency=false,first;
    try{
      const opts=JSON.parse(localStorage.getItem('sf.atlas.1')||'{}');
      gpu=opts.gpu!==false;lowLatency=opts.lowLatency===true;
    }catch{}
    if(!gpu&&!lowLatency)return ()=>{};
    const proto=HTMLCanvasElement.prototype,original=proto.getContext;
    function context(kind,attrs){
      if(kind!=='webgl'&&kind!=='webgl2'&&kind!=='experimental-webgl')return original.apply(this,arguments);
      const opts={...attrs};
      if(gpu)opts.powerPreference??='high-performance';
      if(lowLatency&&opts.alpha!==true)opts.desynchronized??=true;
      const gl=original.call(this,kind,opts)||original.apply(this,arguments);
      if(gl){
        first={canvas:this,kind};
        if(proto.getContext===context)proto.getContext=original;
      }
      return gl;
    }
    try{proto.getContext=context}catch{}
    return handoff=>{
      if(proto.getContext===context)proto.getContext=original;
      // getContext on the same canvas and type returns the same WebGL
      // context, so the existing client can install its normal state cache.
      if(handoff&&first&&proto.getContext!==original){
        try{first.canvas.getContext(first.kind)}catch{}
      }
      if(handoff)first=null;
    };
  }
  function problem(){
    if(window.__sfAtlasMounted || document.getElementById('sf-launch-error'))return;
    const root=document.getElementById('sf-launch');
    const box=document.createElement('aside');
    box.id='sf-launch-error';box.setAttribute('role','alert');
    box.style.cssText='all:initial;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:14px;padding:18px;border:1px solid #9777dd;border-radius:14px;background:#15102b;color:#fff;font:16px/1.45 system-ui;'+
      (root?'':'position:fixed;bottom:15px;left:50%;transform:translateX(-50%);z-index:2147483647;max-width:90vw');
    const text=document.createElement('span');
    text.textContent='StarForce couldn’t verify the latest client.';
    const retry=document.createElement('button');
    retry.textContent='Retry';retry.onclick=()=>location.reload();
    const update=document.createElement('a');
    update.href=installer;update.target='_blank';update.rel='noopener noreferrer';
    update.textContent='Check loader';update.style.color='#dbceff';
    box.append(text,retry,update);
    const close=document.createElement('button');
    close.textContent=root?'Play without StarForce':'Dismiss';
    close.onclick=()=>{
      if(!root){box.remove();return}
      try{sessionStorage.setItem(skipKey,String(Date.now()+25000));location.reload()}
      catch{text.textContent='Disable the userscript and reload to play without StarForce.'}
    };
    for(const button of [retry,close])button.style.cssText='font:600 15px system-ui;border:0;border-radius:8px;color:white;background:#6641ba;padding:10px 16px;cursor:pointer';
    box.append(close);
    if(root)root.replaceChildren(box);
    else document.documentElement.append(box);
  }
})();
// STARFORCE · Proprietary software. Permission requests to lacunely on Discord.
