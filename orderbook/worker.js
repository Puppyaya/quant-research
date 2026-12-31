import createEngine from './engine.js';

let module;
try {
  module = await createEngine();
  self.postMessage({ ready: true });
} catch (error) {
  self.postMessage({ fatal: String(error) });
}

self.onmessage = ({ data }) => {
  try {
    const raw = module.ccall(data.name, 'string', data.args.map(() => 'number'), data.args);
    self.postMessage({ id: data.id, value: JSON.parse(raw) });
  } catch (error) {
    self.postMessage({ id: data.id, error: String(error) });
  }
};
