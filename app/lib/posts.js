import fs from 'node:fs';
import path from 'node:path';
import { Marked } from 'marked';
import { highlightHtml } from './highlight';

// Every .md file in content/blog is a post. The file name is its URL.
const postsDir = path.join(process.cwd(), 'content/blog');

function readPost(file) {
    const source = fs.readFileSync(path.join(postsDir, file), 'utf8');
    const [, header, body] = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) ?? [];
    if (!header) throw new Error(`${file} needs a header between two --- lines`);

    const fields = Object.fromEntries(
        header.split('\n').map((line) => {
            const colon = line.indexOf(':');
            return [line.slice(0, colon).trim(), line.slice(colon + 1).trim()];
        })
    );
    return { slug: file.replace(/\.md$/, ''), ...fields, body };
}

export const getPosts = () =>
    fs.readdirSync(postsDir)
        .filter((file) => file.endsWith('.md'))
        .map(readPost)
        .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));

export const getPost = (slug) => getPosts().find((post) => post.slug === slug);

const markdown = new Marked({
    async: true,
    async walkTokens(token) {
        if (token.type === 'code') token.html = await highlightHtml(token.text, token.lang || 'text');
    },
    renderer: {
        code: ({ html, lang }) =>
            `<div class="code-block"><div class="code-block-bar"><span>${lang || 'text'}</span><button type="button" data-copy>Copy</button></div>${html}</div>`,
    },
});

export const renderPost = (post) => markdown.parse(post.body);

export const formatDate = (date) =>
    new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
