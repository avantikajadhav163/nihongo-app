export function speakRomaji(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    console.warn('Speech synthesis is not supported in this browser environment.');
    return;
  }

  window.speechSynthesis.cancel(); // stop previous speech

  const utterance = new SpeechSynthesisUtterance(text);
  
  // Try to find a Japanese voice
  const voices = window.speechSynthesis.getVoices();
  const jaVoice = voices.find(v => v.lang.includes('ja') || v.lang.includes('JP'));

  if (jaVoice) {
    utterance.voice = jaVoice;
    utterance.lang = 'ja-JP';
  } else {
    utterance.lang = 'en-US'; // Fallback
  }

  utterance.rate = 0.9; // slightly slower for language learning
  utterance.pitch = 1.0;

  window.speechSynthesis.speak(utterance);
}
