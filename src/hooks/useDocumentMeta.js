import { useEffect } from 'react';

const DEFAULT_DESCRIPTION =
  "Talk to verified Listening Guides, Counselling Guides, and Astro Guides who help you navigate life's important situations with clarity and trust.";

/** Sets the browser tab title and meta description for the current page. */
export function useDocumentMeta(title, description = DEFAULT_DESCRIPTION) {
  useEffect(() => {
    document.title = title;
    let tag = document.querySelector('meta[name="description"]');
    if (!tag) {
      tag = document.createElement('meta');
      tag.setAttribute('name', 'description');
      document.head.appendChild(tag);
    }
    tag.setAttribute('content', description);
  }, [title, description]);
}
