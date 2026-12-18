export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function stopSpeaking() {
  if (!isSpeechSupported()) return;
  window.speechSynthesis.cancel();
}

function pickNaturalChineseVoice(
  voices: SpeechSynthesisVoice[]
): SpeechSynthesisVoice | undefined {
  const zhVoices = voices.filter((v) =>
    v.lang.toLowerCase().startsWith('zh')
  );
  if (zhVoices.length === 0) return undefined;

  const preferredKeywords = [
    'natural',
    'xiaoxiao',
    'yunxi',
    'google',
    'ting-ting',
    'tingting',
    'meijia',
  ];

  for (const kw of preferredKeywords) {
    const match = zhVoices.find((v) => v.name.toLowerCase().includes(kw));
    if (match) return match;
  }

  return (
    zhVoices.find((v) => v.lang.toLowerCase().startsWith('zh-my')) ||
    zhVoices.find((v) => v.lang.toLowerCase().startsWith('zh-cn')) ||
    zhVoices[0]
  );
}

export function speakChinese(
  text: string,
  onEnd?: () => void,
  onError?: () => void
) {
  if (!isSpeechSupported()) {
    onError?.();
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'zh-CN';
  utterance.rate = 1.16;
  utterance.pitch = 1.0;

  const voice = pickNaturalChineseVoice(window.speechSynthesis.getVoices());
  if (voice) {
    utterance.voice = voice;
  }

  utterance.onend = () => onEnd?.();
  utterance.onerror = () => onError?.();

  window.speechSynthesis.speak(utterance);
}
