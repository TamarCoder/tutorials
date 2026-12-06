// Tells the CSS where the circle starts and how big it must grow.
export function setCircleOrigin(element: Element) {
  const box = element.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );
  const root = document.documentElement.style;
  root.setProperty('--at', `${x}px ${y}px`);
  root.setProperty('--r', `${radius}px`);
}
