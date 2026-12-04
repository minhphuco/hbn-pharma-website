import React from 'react';
import { urlFor } from '@/lib/sanity';

interface Span {
  _key?: string;
  _type?: string;
  text?: string;
  marks?: string[];
}

interface Block {
  _key?: string;
  _type?: string;
  style?: string;
  listItem?: string;
  children?: Span[];
  asset?: unknown;
  alt?: string;
}

function renderSpans(children: Span[] = []) {
  return children.map((child, idx) => {
    const key = child._key || idx;
    const text = child.text || '';
    const marks = child.marks || [];
    let node: React.ReactNode = text;
    if (marks.includes('strong')) node = <strong key={`s-${key}`}>{node}</strong>;
    if (marks.includes('em')) node = <em key={`e-${key}`}>{node}</em>;
    if (marks.includes('underline')) node = <u key={`u-${key}`}>{node}</u>;
    return <React.Fragment key={key}>{node}</React.Fragment>;
  });
}

/**
 * Renders Sanity Portable Text blocks or a plain string fallback.
 */
export default function PortableTextContent({
  content,
  fallback = '',
}: {
  content: Block[] | string | null | undefined;
  fallback?: string;
}) {
  if (!content) {
    return fallback ? <p className="text-neutral-600 leading-relaxed mb-4">{fallback}</p> : null;
  }

  if (typeof content === 'string') {
    return <p className="text-neutral-600 leading-relaxed mb-4 whitespace-pre-line">{content}</p>;
  }

  if (!Array.isArray(content) || content.length === 0) {
    return fallback ? <p className="text-neutral-600 leading-relaxed mb-4">{fallback}</p> : null;
  }

  return (
    <div className="space-y-4 text-neutral-700 leading-relaxed">
      {content.map((block, idx) => {
        const key = block._key || idx;

        if (block._type === 'image' && block.asset) {
          const src = urlFor(block);
          return src ? (
            <figure key={key} className="my-6">
              <img src={src} alt={block.alt || ''} className="w-full rounded-xl object-cover max-h-[480px]" />
            </figure>
          ) : null;
        }

        if (block._type !== 'block') return null;

        const inner = renderSpans(block.children);
        if (block.listItem === 'bullet') {
          return (
            <li key={key} className="ml-6 list-disc">
              {inner}
            </li>
          );
        }
        if (block.listItem === 'number') {
          return (
            <li key={key} className="ml-6 list-decimal">
              {inner}
            </li>
          );
        }

        switch (block.style) {
          case 'h2':
            return (
              <h2 key={key} className="text-2xl font-bold text-neutral-900 mt-6 mb-2">
                {inner}
              </h2>
            );
          case 'h3':
            return (
              <h3 key={key} className="text-xl font-bold text-neutral-900 mt-5 mb-2">
                {inner}
              </h3>
            );
          case 'h4':
            return (
              <h4 key={key} className="text-lg font-semibold text-neutral-900 mt-4 mb-1">
                {inner}
              </h4>
            );
          case 'blockquote':
            return (
              <blockquote key={key} className="border-l-4 border-primary-500 pl-4 italic text-neutral-600 my-4">
                {inner}
              </blockquote>
            );
          default:
            return <p key={key}>{inner}</p>;
        }
      })}
    </div>
  );
}
