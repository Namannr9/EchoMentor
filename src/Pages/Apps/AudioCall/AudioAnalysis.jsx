export const setupLocalAudioAnalysis = (stream, setIsSpeaking) => {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const analyser = audioContext.createAnalyser();
    const source = audioContext.createMediaStreamSource(stream);
  
    source.connect(analyser);
    analyser.fftSize = 256;
    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
  
    const checkAudioActivity = () => {
      analyser.getByteFrequencyData(dataArray);
      const maxVolume = Math.max(...dataArray);
      setIsSpeaking(maxVolume > 100);
      requestAnimationFrame(checkAudioActivity);
    };
    checkAudioActivity();
  };
  
  export const setupRemoteAudioAnalysis = (stream, setIsSpeaking) => {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const analyser = audioContext.createAnalyser();
    const source = audioContext.createMediaStreamSource(stream);
  
    source.connect(analyser);
    analyser.fftSize = 256;
    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
  
    const checkAudioActivity = () => {
      analyser.getByteFrequencyData(dataArray);
      const maxVolume = Math.max(...dataArray);
      setIsSpeaking(maxVolume > 100);
      requestAnimationFrame(checkAudioActivity);
    };
    checkAudioActivity();
  };
  