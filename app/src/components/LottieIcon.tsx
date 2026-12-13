import { DotLottieReact, setWasmUrl } from '@lottiefiles/dotlottie-react';
import wasmUrl from '@lottiefiles/dotlottie-web/dotlottie-player.wasm?url';
import gear from '../lottie/gear.json';
import pulse from '../lottie/pulse.json';
import neuron from '../lottie/neuron.json';
import { reducedMotion } from '../lib/smooth';

// The player's WebAssembly file ships with the site instead of coming from a CDN.
setWasmUrl(wasmUrl);

const files = { gear, pulse, neuron };
const data = Object.fromEntries(Object.entries(files).map(([k, v]) => [k, JSON.stringify(v)])) as Record<
  keyof typeof files,
  string
>;

export type IconName = keyof typeof files;

export default function LottieIcon({ name, size = 40 }: { name: IconName; size?: number }) {
  return (
    <span className="inline-block shrink-0" style={{ width: size, height: size }} aria-hidden="true">
      <DotLottieReact data={data[name]} loop autoplay={!reducedMotion()} style={{ width: size, height: size }} />
    </span>
  );
}
