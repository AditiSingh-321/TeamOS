import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { test } from "node:test";
import ts from "typescript";
import { signalVersion } from "../src/lib/collaboration/sync.ts";

const source=readFileSync(new URL("../src/components/collaboration/live-sync.tsx",import.meta.url),"utf8");
const compiled=ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX}}).outputText;
const flush=()=>new Promise(resolve=>setImmediate(resolve));

// Execute the real component's effect with deterministic network, channel and timer boundaries.
function harness(outcomes=[]){
 let clock=1800000000000,cleanup,poll,nextTimer=0;const timers=new Map();
 const statuses=[],channels=[],removed=[],requests=[],events=[],redirects=[];
 const state={statuses,channels,removed,requests,events,redirects};
 const db={realtime:{setAuth:async()=>{}},channel(){
  const channel={on(){return channel;},subscribe(callback){channel.callback=callback;return channel;}};
  channels.push(channel);return channel;
 },async removeChannel(channel){removed.push(channel);channel.callback?.("CLOSED");},async removeAllChannels(){}};
 const imports={
  "react/jsx-runtime":{jsx:()=>null,jsxs:()=>null},
  react:{useEffect:effect=>{cleanup=effect();},useState:value=>{statuses.push(value);return[value,next=>statuses.push(next)];}},
  "next/navigation":{usePathname:()=>"/projects",useSearchParams:()=>new URLSearchParams(),useRouter:()=>({refresh(){},replace:path=>redirects.push(path)})},
  "@supabase/supabase-js":{createClient:()=>db},
  "@/lib/collaboration/sync":{signalVersion,createInvalidator:()=>({event(){},reconnect(){},dispose(){}})},
 };
 const exports={};
 runInNewContext(compiled,{
  exports,require:name=>{assert.ok(imports[name],name);return imports[name];},
  process:{env:{NEXT_PUBLIC_SUPABASE_URL:"https://example.supabase.co",NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:"sb_publishable_fixture"}},
  navigator:{onLine:true},document:{visibilityState:"visible",addEventListener(){},removeEventListener(){}},
  window:{addEventListener(){},removeEventListener(){},dispatchEvent:event=>events.push(event.type)},
  Event,URLSearchParams,AbortSignal,Date:class extends Date{static now(){return clock;}},
  setInterval:callback=>{poll=callback;return 1;},clearInterval(){},
  setTimeout:callback=>{const id=++nextTimer;timers.set(id,callback);return id;},clearTimeout:id=>timers.delete(id),
  async fetch(url){
   requests.push(url);const outcome=outcomes.shift();if(outcome instanceof Error)throw outcome;
   const status=typeof outcome==="number"?outcome:200;
   return {status,ok:status===200,json:async()=>({userId:"user",scopes:["u:user"],signals:[],...(url.includes("token=1")?{token:"fixture-token",expiresAt:clock/1000+3600}:{})})};
  },
 });
 exports.LiveSync({workspaceId:"workspace",userId:"user"});
 return {...state,poll:()=>poll(),cleanup:()=>cleanup(),async retry(){clock+=5000;const [id,callback]=timers.entries().next().value;timers.delete(id);callback();await flush();},get pendingRetries(){return timers.size;}};
}

test("a transient session-check failure returns to Live without replacing a healthy socket",async()=>{
 const h=harness([null,new Error("temporary network failure"),null]);await flush();
 h.channels[0].callback("SUBSCRIBED");assert.equal(h.statuses.at(-1),"Live");
 h.poll();await flush();assert.equal(h.statuses.at(-1),"Sync unavailable · retrying");
 await h.retry();assert.equal(h.statuses.at(-1),"Live");assert.equal(h.channels.length,1);assert.equal(h.requests.length,3);
 h.cleanup();assert.equal(h.pendingRetries,0);
});

test("a failed socket reconnects in one retry and ignores callbacks from its removed channel",async()=>{
 const h=harness();await flush();const old=h.channels[0];old.callback("SUBSCRIBED");old.callback("TIMED_OUT");
 await h.retry();assert.equal(h.channels.length,2);assert.equal(h.removed[0],old);assert.match(h.requests[1],/token=1/);
 old.callback("SUBSCRIBED");assert.equal(h.statuses.at(-1),"Reconnecting");
 h.channels[1].callback("SUBSCRIBED");assert.equal(h.statuses.at(-1),"Live");h.cleanup();
});

test("an unauthorized session check closes the socket and redirects rather than restoring Live",async()=>{
 const h=harness([null,401]);await flush();h.channels[0].callback("SUBSCRIBED");h.poll();await flush();
 assert.equal(h.statuses.at(-1),"Access changed");assert.deepEqual(h.redirects,["/login"]);assert.ok(h.events.includes("teamos:access-changed"));
 assert.equal(h.channels.length,1);assert.equal(h.removed.length,1);h.cleanup();
});

test("a socket that recovers itself cancels the pending replacement",async()=>{
 const h=harness();await flush();const channel=h.channels[0];channel.callback("SUBSCRIBED");channel.callback("TIMED_OUT");
 assert.equal(h.pendingRetries,1);channel.callback("SUBSCRIBED");assert.equal(h.pendingRetries,0);
 h.poll();await flush();assert.equal(h.statuses.at(-1),"Live");assert.equal(h.channels.length,1);assert.equal(h.removed.length,0);h.cleanup();
});
