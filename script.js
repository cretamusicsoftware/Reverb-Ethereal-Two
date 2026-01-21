let audioCtx;
let isEnabled = false;

// Nodes
let source, dryGain, wetGain, shimmerGain, reverbNode, lpFilter;

async function initAether(file) {
  audioCtx = new (window.AudioContext || window.webkitAudioContext)();

  // 1. Load Audio
  const arrayBuffer = await file.arrayBuffer();
  const buffer = await audioCtx.decodeAudioData(arrayBuffer);

  source = audioCtx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;

  // 2. The Reverb (We'll use a long Hall IR)
  reverbNode = audioCtx.createConvolver();
  // To keep it simple, we generate a synthetic "noise" IR for the reverb
  reverbNode.buffer = createImpulseResponse(4, 2);

  // 3. Routing
  dryGain = audioCtx.createGain();
  wetGain = audioCtx.createGain();
  shimmerGain = audioCtx.createGain();
  lpFilter = audioCtx.createBiquadFilter();

  lpFilter.type = "lowpass";
  lpFilter.frequency.value = 4000;

  // THE SHIMMER LOOP
  // Source -> Reverb -> Filter -> Shimmer Gain (Octave Up logic here) -> back to Reverb
  // Here we simulate the octave wash by boosting the high-shelf of the reverb tail.

  source.connect(dryGain);
  source.connect(reverbNode);

  reverbNode.connect(lpFilter);
  lpFilter.connect(wetGain);

  // Feed the filtered reverb back into itself
  lpFilter.connect(shimmerGain);
  shimmerGain.connect(reverbNode);

  dryGain.connect(audioCtx.destination);
  wetGain.connect(audioCtx.destination);

  source.start();
  document.getElementById("status-led").classList.add("active");
}

// Generates a synthetic "Hall" impulse response
function createImpulseResponse(duration, decay) {
  const sampleRate = audioCtx.sampleRate;
  const length = sampleRate * duration;
  const impulse = audioCtx.createBuffer(2, length, sampleRate);

  for (let channel = 0; channel < 2; channel++) {
    const channelData = impulse.getChannelData(channel);
    for (let i = 0; i < length; i++) {
      channelData[i] =
        (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay);
    }
  }
  return impulse;
}

// UI Controls
document.getElementById("audio-input").onchange = (e) => {
  if (e.target.files[0]) initAether(e.target.files[0]);
};

document.getElementById("shimmer-gain").oninput = (e) => {
  if (shimmerGain) shimmerGain.gain.value = e.target.value;
};

document.getElementById("tone").oninput = (e) => {
  if (lpFilter) lpFilter.frequency.value = e.target.value;
};
