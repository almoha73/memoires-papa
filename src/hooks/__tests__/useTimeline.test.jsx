import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { useTimelineData, resetTimelineCache } from '@/hooks/useTimeline';

function TestConsumer() {
  const { data, loading, error } = useTimelineData();
  if (loading) return <div>loading</div>;
  if (error) return <div>error</div>;
  return <div>{data.title}</div>;
}

describe('useTimelineData', () => {
  beforeEach(() => {
    resetTimelineCache();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('caches timeline data across multiple mounts without refetching', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => ({ title: "L'histoire d'une vie", events: [] }),
    });

    const { unmount } = render(<TestConsumer />);
    await waitFor(() => expect(screen.getByText("L'histoire d'une vie")).toBeInTheDocument());
    unmount();

    render(<TestConsumer />);
    expect(screen.getByText("L'histoire d'une vie")).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
