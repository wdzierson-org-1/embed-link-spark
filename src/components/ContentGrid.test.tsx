import { render, screen } from '@testing-library/react';
import ContentGrid from './ContentGrid';

const { mockIn, mockSelect, mockFrom } = vi.hoisted(() => {
  const inFn = vi.fn(() => Promise.resolve({ data: [], error: null }));
  const select = vi.fn(() => ({ in: inFn }));
  const from = vi.fn(() => ({ select }));
  return { mockIn: inFn, mockSelect: select, mockFrom: from };
});

vi.mock('@/integrations/supabase/client', () => ({
  supabase: { from: mockFrom },
}));

// user: null keeps the tag fetch inert (fetchItemTags early-returns)
vi.mock('@/hooks/useAuth', () => ({
  useAuth: () => ({ user: null }),
}));

// ContentItem drags in heavy deps — stub it down to the title
vi.mock('./ContentItem', () => ({
  default: ({ item }: { item: { title: string } }) => <div data-testid="card">{item.title}</div>,
}));

const items = [
  { id: 'a', title: 'Alpha card', type: 'text', created_at: '2026-08-01T00:00:00Z' },
  { id: 'b', title: 'Bravo card', type: 'text', created_at: '2026-08-02T00:00:00Z' },
  { id: 'c', title: 'Charlie card', type: 'text', created_at: '2026-08-03T00:00:00Z' },
];

const baseProps = {
  items,
  onDeleteItem: () => {},
  onEditItem: () => {},
  onChatWithItem: () => {},
  tagFilters: [] as string[],
};

describe('ContentGrid first-save guide', () => {
  it('shows examples and setup guides for an empty personal library', () => {
    render(<ContentGrid {...baseProps} items={[]} />);
    expect(screen.getByRole('heading', { name: 'Save your first thing.' })).toBeInTheDocument();
    expect(screen.getByRole('list', { name: 'Things you can save' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /MCP/ })).toHaveAttribute('href', '/connect');
    expect(screen.getByRole('link', { name: /Chrome extension/ })).toHaveAttribute('href', '/extension');
    expect(screen.getByRole('link', { name: /iPhone app/ })).toHaveAttribute('href', '/iphone');
    expect(screen.getByText('Coming soon')).toBeInTheDocument();
  });

  it.each([
    { items, tagFilters: ['missing-tag'] },
    { items, typeFilter: 'media' as const },
    { items: [], isPublicView: true },
    { items: [], searchQuery: 'missing' },
  ])('does not advertise a first save in filtered or public views: %j', (props) => {
    render(<ContentGrid {...baseProps} {...props} />);
    expect(screen.queryByRole('heading', { name: 'Save your first thing.' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /MCP/ })).not.toBeInTheDocument();
  });
});

describe('ContentGrid rank precedence', () => {
  beforeEach(() => vi.clearAllMocks());

  it('focusItemIds beats server results AND the client substring filter', () => {
    render(
      <ContentGrid
        {...baseProps}
        focusItemIds={['b']}
        serverResultIds={['a', 'c']}
        searchQuery="zzz-no-match"
      />
    );

    expect(screen.getByText('Bravo card')).toBeInTheDocument();
    expect(screen.queryByText('Alpha card')).not.toBeInTheDocument();
    expect(screen.queryByText('Charlie card')).not.toBeInTheDocument();
  });

  it('without focus, server results filter and order the grid', () => {
    render(
      <ContentGrid
        {...baseProps}
        focusItemIds={null}
        serverResultIds={['c', 'a']}
        searchQuery="anything"
      />
    );

    const titles = screen.getAllByTestId('card').map(el => el.textContent);
    expect(titles).toEqual(['Charlie card', 'Alpha card']); // server relevance order
    expect(screen.queryByText('Bravo card')).not.toBeInTheDocument();
  });
});

describe('ContentGrid reminders', () => {
  // Declared in chronological (created_at desc) order, as real data arrives —
  // due-first hoisting reorders this for the owner view but a public view
  // (finding 1) must leave it exactly as given.
  const dueItems = [
    { id: 'n', title: 'Newest plain', type: 'text', created_at: '2026-09-06T10:00:00Z' },
    { id: 's', title: 'Scheduled card', type: 'text', created_at: '2026-08-02T00:00:00Z',
      remind_at: new Date(Date.now() + 86_400_000).toISOString(), reminder_cleared_at: null },
    { id: 'd', title: 'Due card', type: 'text', created_at: '2026-08-01T00:00:00Z',
      remind_at: new Date(Date.now() - 60_000).toISOString(), reminder_cleared_at: null },
  ];

  it('lifts due cards above the chronological list', () => {
    render(<ContentGrid {...baseProps} items={dueItems} />);
    const titles = screen.getAllByTestId('card').map(el => el.textContent);
    expect(titles).toEqual(['Due card', 'Newest plain', 'Scheduled card']);
  });

  it('leaves server relevance order alone during a search', () => {
    render(<ContentGrid {...baseProps} items={dueItems} serverResultIds={['n', 'd']} searchQuery="x" />);
    const titles = screen.getAllByTestId('card').map(el => el.textContent);
    expect(titles).toEqual(['Newest plain', 'Due card']);
  });

  it('does not lift due cards above the chronological list in a public view', () => {
    render(<ContentGrid {...baseProps} items={dueItems} isPublicView />);
    const titles = screen.getAllByTestId('card').map(el => el.textContent);
    expect(titles).toEqual(['Newest plain', 'Scheduled card', 'Due card']);
  });
});
