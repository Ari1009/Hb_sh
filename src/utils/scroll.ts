export function scrollToTerminalBottom(): void {
  const el = document.getElementById('terminal-root');
  if (!el) return;
  try {
    el.scrollTop = el.scrollHeight;
  } catch {
    // ignore
  }
}
