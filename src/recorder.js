// Audio stays in memory. Stop tracks even when a view is replaced mid-recording.
window.A1.recorder = function recorder() {
  const {h,add} = window.A1;
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder)
    return h("p",{class:"muted small"},"Recording unavailable. Practice aloud or use a voice memo.");
  let media, url, disposed = false;
  const status=h("span",{role:"status",class:"small muted"},"Optional · audio stays on this page");
  const audio=h("audio",{controls:true,hidden:true});
  const toggle=h("button",{class:"ghost",onclick:async()=>{
    if (media?.state==="recording") { stop(); return; }
    toggle.disabled=true;
    let stream;
    try {
      stream=await navigator.mediaDevices.getUserMedia({audio:true});
      if (disposed) { release(stream); return; }
      const chunks=[];
      media=new MediaRecorder(stream);
      media.ondataavailable=e=>chunks.push(e.data);
      media.onstop=()=>{
        release(stream);
        if (disposed) return;
        if (url) URL.revokeObjectURL(url);
        url=URL.createObjectURL(new Blob(chunks,{type:media.mimeType}));
        audio.src=url;
        audio.hidden=false;
        toggle.disabled=false;
        toggle.textContent="Record again";
        status.textContent="Listen for clear words and a complete response.";
      };
      media.onerror=()=>{stop(); status.textContent="Recording interrupted.";};
      audio.pause();
      media.start();
      toggle.disabled=false;
      toggle.textContent="Stop recording";
      status.textContent="Recording…";
    } catch {
      release(stream);
      toggle.disabled=false;
      status.textContent="Microphone unavailable. Check permissions or continue aloud.";
    }
  }},"Record yourself");
  const root=h("div",{class:"row recorder"},toggle,status,audio);
  function release(stream) {stream?.getTracks().forEach(t=>t.stop());}
  function stop() {
    if (media?.state==="recording") {toggle.disabled=true;media.stop();}
    release(media?.stream);
  }
  root.stopRecording=stop;
  const observer=new MutationObserver(()=>{
    if (root.isConnected) return;
    disposed=true;
    observer.disconnect();
    stop();
    audio.pause();
    if (url) URL.revokeObjectURL(url);
  });
  observer.observe(document.getElementById("main"),{childList:true,subtree:true});
  return root;
};
