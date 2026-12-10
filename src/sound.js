// M12 — tiny WebAudio chimes, no audio files. Fails silently if audio is blocked.
let ctx;
export function chime(kind = 'move') {
  try {
    ctx ??= new (window.AudioContext || window.webkitAudioContext)();
    const notes = kind === 'done' ? [659.25, 783.99, 1046.5] : [523.25, 659.25];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t = ctx.currentTime + i * 0.08;
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.12, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.4);
    });
  } catch {
    /* no audio — fine */
  }
}
