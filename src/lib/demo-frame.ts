export function demoFrame(src: string, title: string): HTMLIFrameElement {
  const frame = document.createElement('iframe');
  frame.src = src;
  frame.title = title;
  frame.setAttribute('sandbox', 'allow-scripts allow-pointer-lock');
  frame.allow = 'fullscreen; gamepad; autoplay';
  return frame;
}
