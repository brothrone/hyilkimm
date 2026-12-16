importScripts('py/pyodide.js')
self.onmessage=async ({data})=>{
 try{
 const py=await loadPyodide({indexURL:new URL('py/',location.href).href})
 if(/\bnumpy\b/.test(data))await py.loadPackage('numpy')
 const log=[];let n=0
 const add=s=>{if(n<12000)log.push(s.slice(0,12000-n));n+=s.length+1}
 py.setStdout({batched:add});py.setStderr({batched:add})
 postMessage({ready:true})
 try{py.runPython(data);py.runPython("import sys; sys.stdout.flush()")}catch(e){add(String(e).split('File "<exec>"').at(-1).trim())}
 postMessage({out:log.join('\n')+(n>12000?'\n긴 출력을 여기까지 표시했어.':'')})
 }catch(e){postMessage({out:'실행 준비 중 오류가 났어. '+String(e)})}
}
