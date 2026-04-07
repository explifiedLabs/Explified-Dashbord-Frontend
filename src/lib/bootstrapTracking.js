const parseEmbedScriptTag = (rawTag) => {
  if (!rawTag) return null;

  const wrapper = document.createElement('div');
  wrapper.innerHTML = rawTag.trim();
  const scriptNode = wrapper.querySelector('script');

  if (!scriptNode) return null;

  return {
    src: scriptNode.getAttribute('src') || '',
    apiKey: scriptNode.getAttribute('data-api-key') || '',
    domain: scriptNode.getAttribute('data-domain') || '',
    isAsync: scriptNode.hasAttribute('async'),
  };
};

const getTrackingConfig = () => {
  const fromTag = parseEmbedScriptTag(import.meta.env.VITE_EMBED_SCRIPT_TAG);
  if (fromTag?.src) return fromTag;

  return {
    src: import.meta.env.VITE_EMBED_SCRIPT_SRC || '',
    apiKey: import.meta.env.VITE_TRACKING_API_KEY || '',
    domain: import.meta.env.VITE_TRACKING_DOMAIN || '',
    isAsync: true,
  };
};

export const bootstrapTrackingSdk = () => {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const config = getTrackingConfig();
  if (!config.src) return;

  const existing = document.querySelector('script[data-explified-tracking="1"]');
  if (existing) return;

  const script = document.createElement('script');
  script.src = config.src;
  script.async = config.isAsync;
  script.setAttribute('data-explified-tracking', '1');

  if (config.apiKey) {
    script.setAttribute('data-api-key', config.apiKey);
  }

  if (config.domain) {
    script.setAttribute('data-domain', config.domain);
  }

  document.head.appendChild(script);
};
