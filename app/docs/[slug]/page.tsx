import fs from 'node:fs/promises';
import path from 'node:path';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Search, ExternalLink, ChevronRight } from 'lucide-react';

type Block =
  | { type: 'h1'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] };

type DocListItem = {
  slug: string;
  title: string;
};


function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

function parseMarkdown(markdown: string): Block[] {
  const lines = markdown.split(/\r?\n/);
  const blocks: Block[] = [];
  let paragraphBuffer: string[] = [];
  let listBuffer: string[] = [];

  const flushParagraph = () => {
    if (paragraphBuffer.length > 0) {
      blocks.push({ type: 'p', text: paragraphBuffer.join(' ') });
      paragraphBuffer = [];
    }
  };

  const flushList = () => {
    if (listBuffer.length > 0) {
      blocks.push({ type: 'ul', items: [...listBuffer] });
      listBuffer = [];
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }

    if (line.startsWith('# ')) {
      flushParagraph();
      flushList();
      blocks.push({ type: 'h1', text: line.slice(2).trim() });
      continue;
    }

    if (line.startsWith('## ')) {
      flushParagraph();
      flushList();
      blocks.push({ type: 'h2', text: line.slice(3).trim() });
      continue;
    }

    if (line.startsWith('- ') || line.startsWith('* ')) {
      flushParagraph();
      listBuffer.push(line.slice(2).trim());
      continue;
    }

    paragraphBuffer.push(line);
  }

  flushParagraph();
  flushList();

  return blocks;
}

async function getDoc(slug: string): Promise<{ title: string; blocks: Block[] } | null> {
  const docsDir = path.join(process.cwd(), 'content', 'docs');
  const filePath = path.join(docsDir, `${slug}.md`);

  try {
    const markdown = await fs.readFile(filePath, 'utf8');
    const blocks = parseMarkdown(markdown);
    const heading = blocks.find((b) => b.type === 'h1') as { type: 'h1'; text: string } | undefined;
    return {
      title: heading?.text ?? slug.toUpperCase(),
      blocks,
    };
  } catch {
    return null;
  }
}

function getDocTitleFromMarkdown(slug: string, markdown: string): string {
  const lines = markdown.split(/\r?\n/);
  const headingLine = lines.find((line) => line.trim().startsWith('# '));
  if (headingLine) {
    return headingLine.trim().slice(2).trim();
  }
  return slug.toUpperCase();
}

async function getDocsList(): Promise<DocListItem[]> {
  const docsDir = path.join(process.cwd(), 'content', 'docs');

  try {
    const entries = await fs.readdir(docsDir, { withFileTypes: true });
    const markdownFiles = entries
      .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith('.md'))
      .map((entry) => entry.name)
      .sort((a, b) => a.localeCompare(b));

    const docs = await Promise.all(
      markdownFiles.map(async (fileName) => {
        const slug = fileName.replace(/\.md$/i, '');
        const filePath = path.join(docsDir, fileName);
        const markdown = await fs.readFile(filePath, 'utf8');
        return {
          slug,
          title: getDocTitleFromMarkdown(slug, markdown),
        };
      })
    );

    return docs;
  } catch {
    return [];
  }
}

export default async function DocsPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ q?: string }>;
}) {
  const { slug } = await params;
  const { q } = await searchParams;
  const query = (q ?? '').trim().toLowerCase();

  const docsList = await getDocsList();
  const doc = await getDoc(slug);

  if (!doc) {
    notFound();
  }

  const sections = doc.blocks
    .filter((block): block is { type: 'h2'; text: string } => block.type === 'h2')
    .map((block) => ({
      id: slugify(block.text),
      text: block.text,
    }));

  const filteredDocs = query
    ? docsList.filter(
        (item) =>
          item.title.toLowerCase().includes(query) || item.slug.toLowerCase().includes(query)
      )
    : docsList;

  return (
    <div className="min-h-screen bg-[#f7f7f7] text-[#1f1f1f]">
      <header className="sticky top-0 z-30 border-b border-[#e5e5e5] bg-[#f7f7f7]/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-350 items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
            <Image
              src="/solidstate-logo.jpeg"
              alt="SolidState logo"
              width={24}
              height={24}
              className="rounded"
            />
            <span>SolidState Docs</span>
          </Link>
          <form method="GET" className="hidden md:flex items-center gap-2 rounded-xl border border-[#dddddd] bg-white px-3 py-2 min-w-72">
            <Search className="h-4 w-4 text-[#666]" />
            <input
              type="search"
              name="q"
              defaultValue={q ?? ''}
              placeholder="Search docs"
              className="w-full bg-transparent text-sm text-[#444] outline-none"
              aria-label="Search docs"
            />
          </form>
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#4d4d4d]">
            <span>Docs Directory</span>
            <span>APIs</span>
            <span>SDKs</span>
            <span>Help</span>
          </nav>
        </div>
      </header>

      <div className="mx-auto grid max-w-350 grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)_240px]">
        <aside className="hidden lg:block border-r border-[#e6e6e6] bg-[#f7f7f7] p-4">
          <form method="GET" className="mb-4 flex items-center gap-2 rounded-xl border border-[#dedede] bg-white px-3 py-2">
            <Search className="h-4 w-4 text-[#777]" />
            <input
              type="search"
              name="q"
              defaultValue={q ?? ''}
              placeholder="Search sidebar..."
              className="w-full bg-transparent text-sm text-[#555] outline-none"
              aria-label="Search sidebar"
            />
          </form>
          <ul className="space-y-1 text-[17px] text-[#3d3d3d]">
            {filteredDocs.map((item) => (
              <li key={item.slug}>
                <Link
                  href={q ? `/docs/${item.slug}?q=${encodeURIComponent(q)}` : `/docs/${item.slug}`}
                  className={`block w-full rounded-xl px-3 py-2 text-left ${item.slug === slug ? 'bg-[#ececec] font-semibold text-[#202124]' : 'hover:bg-[#efefef]'}`}
                >
                  {item.title}
                </Link>
              </li>
            ))}
            {filteredDocs.length === 0 ? (
              <li className="px-3 py-2 text-sm text-[#7a7a7a]">No matching docs</li>
            ) : null}
          </ul>
        </aside>

        <main className="min-w-0 px-6 py-8 md:px-10 lg:px-14">
          <div className="mb-8 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-[#666]">
              <span>Directory</span>
              <ChevronRight className="h-4 w-4" />
              <span className="font-medium text-[#222] uppercase">{slug}</span>
            </div>
            <button className="inline-flex items-center gap-2 rounded-lg border border-[#dedede] bg-white px-3 py-2 text-sm text-[#333] hover:bg-[#fafafa]">
              <ExternalLink className="h-4 w-4" />
              Copy page
            </button>
          </div>

          <article className="max-w-3xl space-y-6">
            {doc.blocks.map((block, index) => {
              if (block.type === 'h1') {
                return (
                  <h1 key={index} className="text-4xl md:text-5xl font-semibold tracking-tight text-[#202124]">
                    {block.text}
                  </h1>
                );
              }

              if (block.type === 'h2') {
                const id = slugify(block.text);
                return (
                  <h2 key={index} id={id} className="pt-6 text-2xl font-semibold text-[#202124]">
                    {block.text}
                  </h2>
                );
              }

              if (block.type === 'ul') {
                return (
                  <ul key={index} className="list-disc space-y-2 pl-6 text-[#333]">
                    {block.items.map((item) => (
                      <li key={item} className="text-base leading-8">{item}</li>
                    ))}
                  </ul>
                );
              }

              return (
                <p key={index} className="text-base leading-8 text-[#35363a]">
                  {block.text}
                </p>
              );
            })}
          </article>
        </main>

        <aside className="hidden lg:block border-l border-[#e6e6e6] px-6 py-8">
          <h3 className="mb-4 text-2xl font-semibold text-[#2a2a2a]">On this page</h3>
          <ul className="space-y-3 text-[20px] text-[#555]">
            <li>
              <Link href="#" className="text-[#242424] font-semibold">Overview</Link>
            </li>
            {sections.map((section) => (
              <li key={section.id}>
                <Link href={`#${section.id}`} className="hover:text-[#1f1f1f]">
                  {section.text}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
