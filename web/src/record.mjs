export const track = "20ciYCUgWW2cHd2o3IFqJ8";
export function isPlaying(data) {
  return (
    data.isPaused === false &&
    !data.isBuffering &&
    !(data.duration > 0 && data.position >= data.duration)
  );
}
// Keep third-party JS entirely inside Spotify's cross-origin frame. The
// message protocol may change: the native player remains independently usable.
const origin = 'https://open.spotify.com';
export async function loadSpotify() {
  return {createController(mount, options, register) {
    const frame = document.createElement('iframe');
    frame.src = `${origin}/embed/track/${track}?utm_source=iframe-api&theme=0`;
    frame.title = 'Spotify — Smoking Kills, SPOOR';
    frame.height = options.height;
    frame.allow = 'autoplay; encrypted-media; picture-in-picture';
    const listeners = new Map();
    const send = command => frame.contentWindow?.postMessage({command},origin);
    let ready = false;
    function receive(event) {
      if (event.origin !== origin || event.source !== frame.contentWindow) return;
      const {type,payload} = event.data ?? {};
      if (type === 'ready') {
        send('load_complete_ack');
        if (!ready) listeners.get('ready')?.();
        ready = true;
      } else if (type === 'playback_update' && typeof payload?.isPaused === 'boolean') {
        listeners.get(type)?.({data:payload});
      }
    }
    register({addListener:(key,fn)=>listeners.set(key,fn),play:()=>send('play'),pause:()=>send('pause'),destroy:()=>window.removeEventListener('message',receive)});
    window.addEventListener('message',receive);
    mount.replaceWith(frame);
  }};
}
