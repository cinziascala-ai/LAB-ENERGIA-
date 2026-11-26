export type LessonViewMode = 'completo' | 'dispensa' | 'esercitazioni' | 'verifica';

export type ShareHostMode = 'app' | 'custom';

const STORAGE_HOST_MODE_KEY = 'energia_share_host_mode_v2';
const STORAGE_CUSTOM_URL_KEY = 'energia_share_custom_url_v2';

export function detectEnvironmentUrls(): {
  isPrivatePreview: boolean;
  publicAppUrl: string | null;
  currentOriginUrl: string;
} {
  if (typeof window === 'undefined') {
    return {
      isPrivatePreview: false,
      publicAppUrl: null,
      currentOriginUrl: ''
    };
  }

  const { protocol, hostname, origin, pathname } = window.location;
  const cleanPath = pathname.endsWith('/') ? pathname : pathname.replace(/\/[^/]*$/, '/');
  const currentOriginUrl = `${origin}${cleanPath}`;

  if (hostname.startsWith('ais-dev-')) {
    const publicHost = hostname.replace(/^ais-dev-/, 'ais-pre-');
    return {
      isPrivatePreview: true,
      publicAppUrl: `${protocol}//${publicHost}${cleanPath}`,
      currentOriginUrl
    };
  }

  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    return {
      isPrivatePreview: true,
      publicAppUrl: null,
      currentOriginUrl
    };
  }

  return {
    isPrivatePreview: false,
    publicAppUrl: currentOriginUrl,
    currentOriginUrl
  };
}

export function getSavedShareConfig(): {
  hostMode: ShareHostMode;
  customUrl: string;
} {
  const env = detectEnvironmentUrls();
  const defaultHostMode: ShareHostMode = env.publicAppUrl ? 'app' : 'custom';

  try {
    const savedMode = localStorage.getItem(STORAGE_HOST_MODE_KEY) as ShareHostMode | null;
    const savedCustom = localStorage.getItem(STORAGE_CUSTOM_URL_KEY) ?? '';

    const validMode =
      savedMode && (savedMode === 'app' || savedMode === 'custom')
        ? savedMode
        : defaultHostMode;

    const resolvedMode =
      validMode === 'app' && !env.publicAppUrl ? 'custom' : validMode;

    return {
      hostMode: resolvedMode,
      customUrl: savedCustom
    };
  } catch {
    return {
      hostMode: defaultHostMode,
      customUrl: ''
    };
  }
}

export function saveShareConfig(hostMode: ShareHostMode, customUrl: string): void {
  try {
    localStorage.setItem(STORAGE_HOST_MODE_KEY, hostMode);
    localStorage.setItem(STORAGE_CUSTOM_URL_KEY, customUrl);
  } catch {
    // Ignore storage quota errors
  }
}

export function resolvePublicBaseUrl(
  hostMode?: ShareHostMode,
  customUrl?: string
): string | null {
  const env = detectEnvironmentUrls();
  const config = getSavedShareConfig();
  const activeMode = hostMode ?? config.hostMode;
  const activeCustom = (customUrl ?? config.customUrl).trim();

  if (activeMode === 'app') {
    return env.publicAppUrl;
  }

  if (activeCustom) {
    return activeCustom.startsWith('http://') || activeCustom.startsWith('https://')
      ? activeCustom
      : `https://${activeCustom}`;
  }

  return null;
}

export function buildShareableUrl(
  mode: LessonViewMode,
  options?: {
    hostMode?: ShareHostMode;
    customUrl?: string;
    hash?: string;
  }
): string {
  const base = resolvePublicBaseUrl(options?.hostMode, options?.customUrl);
  if (!base) {
    return '';
  }

  try {
    const url = new URL(base);
    url.hash = options?.hash ? `#${options.hash.replace(/^#/, '')}` : '';
    if (mode === 'completo') {
      url.searchParams.delete('vista');
    } else {
      url.searchParams.set('vista', mode);
    }
    return url.toString();
  } catch {
    return '';
  }
}
