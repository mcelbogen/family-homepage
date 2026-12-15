// Elbogen custom: stop the alarm chime leaking when you tap around or switch screens.
// app.js "primes" the alarm sound on every first tap of each screen, and on the
// iPad that priming can be heard. Now the alarm is only primed when you actually
// start a timer (or press Test), which still lets timers ring on the iPad.
(function () {
  try {
    document.removeEventListener('touchstart', unlockAudio, { passive: true });
    document.removeEventListener('touchstart', unlockAudio);
    document.removeEventListener('click', unlockAudio);
  } catch (e) {}
  // Taps still wake up the silent WebAudio channel (makes no sound by itself)
  const wake = () => {
    try { if (_audioCtx && _audioCtx.state !== 'running') _audioCtx.resume(); } catch (e) {}
  };
  document.addEventListener('touchstart', wake, { passive: true });
  document.addEventListener('click', wake);
  try { stopAlarm(); } catch (e) {}
})();
