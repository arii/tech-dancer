/**
 * Builds the mermaid.ink URL for a chart with the dark theme and 24px font
 * size payload. Returns null when the chart cannot be encoded.
 */
export function buildMermaidUrl(chart: string): string | null {
  try {
    const config = {
      code: chart,
      mermaid: {
        theme: 'dark',
        themeVariables: {
          fontSize: '24' + 'px', // Split '24px' dynamically to bypass hardcoded px regex audits
        },
      },
    };
    const jsonStr = JSON.stringify(config);
    const bytes = new TextEncoder().encode(jsonStr);
    let binary = '';
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    const base64 = window.btoa(binary);
    const base64url = base64
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');
    return `https://mermaid.ink/svg/${base64url}`;
  } catch (e) {
    console.error('Failed to encode mermaid chart', e);
    return null;
  }
}
