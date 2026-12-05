import { useEffect, useState } from 'react';

export async function api(endpoint, options = {}) {
  const { data, signal } = options;
  const csrf = document.cookie.split('; ').find((entry) => entry.startsWith('csrftoken='))?.slice(10);
  const response = await fetch('/djangoapp/' + endpoint, {
    signal,
    ...(data === undefined ? {} : {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-CSRFToken': csrf ?? '' },
      body: JSON.stringify(data),
    }),
  });
  if (response.status === 403) throw new Error('Refresh the page and try again.');
  const result = await response.json();
  if (!response.ok) throw new Error(result.error ?? 'The request failed.');
  return result;
}

export function useResource(endpoint) {
  const [resource, setResource] = useState({ endpoint, data: null, error: '' });
  useEffect(() => {
    const controller = new AbortController();
    api(endpoint, { signal: controller.signal })
      .then((data) => setResource({ endpoint, data, error: '' }))
      .catch((error) => {
        if (!controller.signal.aborted) setResource({ endpoint, data: null, error: error.message });
      });
    return () => controller.abort();
  }, [endpoint]);
  return resource.endpoint === endpoint ? resource : { data: null, error: '' };
}
