import { HVProvider, setTheme } from '@cloud-development-team/hv-ui-components';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useEffect } from 'react';
import { PageType, Theme } from '@/types/enum';
import { setHeaders } from '@/utils';

function App({
  token,
  appId = import.meta.env.VITE_APP_ID,
  tenantId = import.meta.env.VITE_TENANT_ID,
  appVersion,
  theme,
  orgId,
  pageId,
}: {
  token: string;
  appId: string;
  theme: Theme;
  orgId: string;
  pageId: PageType;
  tenantId: string;
  appVersion: string;
}) {
  useEffect(() => {
    let libraryTheme = theme;
    if (theme?.toLowerCase() === Theme.SYSTEM) {
      libraryTheme = window.matchMedia('(prefers-color-scheme: dark)').matches
        ? Theme.DARK
        : Theme.LIGHT;
    }
    setTheme((libraryTheme?.toLowerCase() as Exclude<Theme, Theme.SYSTEM>) || Theme.LIGHT);
  }, [theme]);

  useEffect(() => {
    setHeaders(token, tenantId, appId, appVersion);
  }, [token, tenantId, appId, appVersion]);

  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        refetchOnWindowFocus: false,
        retry: 1,
        staleTime: 5 * 60 * 1000, // 5 minutes
      },
    },
  });

  return (
    <HVProvider>
      <QueryClientProvider client={queryClient}>
        {/* {pageId === PageType.LICENSES && <Licenses orgId={orgId} appId={appId} />} */}
      </QueryClientProvider>
    </HVProvider>
  );
}

export default App;
