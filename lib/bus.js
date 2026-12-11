// Tiny window-event bus: Book buttons pre-fill the contact form, buttons open dialogs.
export const TOPIC = 'pranasanti:topic';
export const DIALOG = 'pranasanti:dialog';

export function setTopic(topic) {
  window.dispatchEvent(new CustomEvent(TOPIC, { detail: topic }));
}
export function openDialog(id) {
  window.dispatchEvent(new CustomEvent(DIALOG, { detail: id }));
}
