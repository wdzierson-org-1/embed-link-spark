import { ArrowUpRight, Check, FileText, Mic, StickyNote } from 'lucide-react';
import { St4shSymbol } from '@/components/brand/St4sh';

const examples = [
  { kind: 'Video', title: 'A recipe worth keeping', image: '/site/img/shot-tiktok.jpg' },
  { kind: 'Screenshot', title: 'That little place in Paris', image: '/site/img/shot-maps.jpg' },
  { kind: 'Photo', title: 'Somewhere to slow down', image: '/site/img/hotel-courtyard.jpg' },
  { kind: 'PDF', title: 'A paper to come back to', icon: FileText },
  { kind: 'Note', title: 'An idea for a rainy day', icon: StickyNote },
  { kind: 'Audio', title: 'A thought on the way home', icon: Mic },
];

/** Small, illustrative examples. These are not saves or actions. */
export default function FirstSaveGuide() {
  return (
    <div className="relative z-10 mx-auto max-w-[1040px] pb-8 pt-8 sm:pt-10">
      <section aria-labelledby="first-save-heading" className="text-center">
        <h2 id="first-save-heading" className="mx-auto max-w-[16em] text-[clamp(28px,3vw,40px)] font-medium leading-[1.02] tracking-[-0.04em] text-ink">
          Save your first thing.
        </h2>
        <p className="mx-auto mt-4 max-w-[32em] text-[17px] leading-[1.45] text-muted-foreground">
          Paste a link, drop a file in the box above, or type a note.
          Stash gathers the background so you can find it again by what it’s about.
        </p>
        <p className="mb-3 mt-7 font-pixel text-pixel text-muted-foreground">a few things you can save</p>
        <ul aria-label="Things you can save" className="mx-auto grid max-w-[900px] grid-cols-1 gap-2 text-left min-[520px]:grid-cols-2 lg:grid-cols-3">
          {examples.map(({ kind, title, image, icon: Icon }) => (
            <li key={kind} className="flex min-w-0 items-center gap-3 rounded-object border border-line bg-white/90 p-2">
              {image ? (
                <img src={image} alt="" draggable={false} width={48} height={48} className="h-12 w-12 shrink-0 rounded-object object-cover" />
              ) : (
                <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-object bg-fill text-ink">
                  {Icon && <Icon size={24} strokeWidth={1.25} />}
                </span>
              )}
              <div className="min-w-0">
                <p className="font-pixel text-pixel text-muted-foreground">{kind}</p>
                <p className="mt-1 text-[15px] font-medium leading-tight text-ink">{title}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="stash-elsewhere-heading" className="mt-12 border-t border-line pt-6 sm:mt-14">
        <h3 id="stash-elsewhere-heading" className="text-section-title font-medium text-ink">Take Stash with you.</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <a href="/connect" className="group flex flex-col overflow-hidden rounded-object border border-line bg-white shadow-object transition-[border-color,box-shadow] hover:border-ink hover:shadow-print focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">
            <div role="img" aria-label="An AI conversation finding a recipe saved in Stash" className="flex h-40 items-center justify-center bg-fill px-6">
              <div aria-hidden="true" className="w-full max-w-[240px] border border-line bg-white p-3 shadow-object">
                <p className="border-b border-line-soft pb-2 text-[13px] text-muted-foreground">Find that recipe I saved.</p>
                <div className="mt-3 flex items-center gap-2">
                  <St4shSymbol className="h-5 w-5 shrink-0" />
                  <span className="font-pixel text-pixel text-ink">found in your stash</span>
                </div>
                <div className="mt-2 flex items-center gap-2 text-[13px]">
                  <img src="/site/img/shot-tiktok.jpg" alt="" draggable={false} className="h-8 w-8 rounded-object object-cover" />
                  A recipe worth keeping
                </div>
              </div>
            </div>
            <div className="flex flex-1 flex-col p-4">
              <h4 className="text-[18px] font-medium leading-tight text-ink">Your AI, with Stash MCP</h4>
              <p className="mb-4 mt-2 text-sm leading-snug text-muted-foreground">Let Claude, ChatGPT and more find and read what you’ve saved.</p>
              <span className="mt-auto flex items-center gap-1 text-label text-ink group-hover:underline">Connect your AI <ArrowUpRight size={15} aria-hidden="true" /></span>
            </div>
          </a>

          <a href="/extension" className="group flex flex-col overflow-hidden rounded-object border border-line bg-white shadow-object transition-[border-color,box-shadow] hover:border-ink hover:shadow-print focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">
            <div role="img" aria-label="The Stash extension saving a page from a browser toolbar" className="flex h-40 items-center justify-center bg-fill px-6">
              <div aria-hidden="true" className="w-full max-w-[240px] border border-line bg-white shadow-object">
                <div className="flex items-center gap-2 border-b border-line p-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground" />
                  <span className="h-1.5 w-1.5 rounded-full bg-line" />
                  <span className="h-1.5 w-1.5 rounded-full bg-line" />
                  <span className="ml-1 h-4 flex-1 bg-fill" />
                  <St4shSymbol className="h-5 w-5" />
                </div>
                <div className="p-3">
                  <div className="mb-2 h-2 w-3/4 bg-line" />
                  <div className="h-2 w-1/2 bg-fill" />
                  <div className="mt-3 inline-flex items-center gap-2 bg-ink px-2 py-1.5 font-pixel text-pixel text-white"><Check size={12} /> saved to Stash</div>
                </div>
              </div>
            </div>
            <div className="flex flex-1 flex-col p-4">
              <h4 className="text-[18px] font-medium leading-tight text-ink">Chrome extension</h4>
              <p className="mb-4 mt-2 text-sm leading-snug text-muted-foreground">Save the page you’re on, a selection or an image in one click.</p>
              <span className="mt-auto flex items-center gap-1 text-label text-ink group-hover:underline">Get the extension <ArrowUpRight size={15} aria-hidden="true" /></span>
            </div>
          </a>

          <a href="/iphone" className="group flex flex-col overflow-hidden rounded-object border border-line bg-white shadow-object transition-[border-color,box-shadow] hover:border-ink hover:shadow-print focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">
            <div className="flex h-40 justify-center overflow-hidden bg-fill py-3">
              <img src="/site/img/iphone-share.png" alt="Saving photos to Stash from the iPhone share sheet" draggable={false} width={616} height={1290} className="h-full w-auto rounded-[12px] border border-line object-contain" />
            </div>
            <div className="flex flex-1 flex-col p-4">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <h4 className="text-[18px] font-medium leading-tight text-ink">iPhone app</h4>
                <span className="border border-line px-1.5 py-1 font-pixel text-pixel leading-none text-muted-foreground">Coming soon</span>
              </div>
              <p className="mb-4 mt-2 text-sm leading-snug text-muted-foreground">A place for the things you find on your phone. Share straight to Stash.</p>
              <span className="mt-auto flex items-center gap-1 text-label text-ink group-hover:underline">Meet Stash for iPhone <ArrowUpRight size={15} aria-hidden="true" /></span>
            </div>
          </a>
        </div>
      </section>
    </div>
  );
}
