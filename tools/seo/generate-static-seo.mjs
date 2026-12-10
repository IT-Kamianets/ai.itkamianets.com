import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '../..');
const outputDirs = [path.join(rootDir, 'dist/app/browser')];

const packages = await readJson('src/data/catalog/packages.json');
const constructors = await readJson('src/data/catalog/constructors.json');
const agents = await readJson('src/data/catalog/agents.json');

const staticRoutes = [
	'/',
	'/packages',
	...packages.map((item) => `/packages/${item.slug}`),
	'/docs',
	'/docs/build-an-agent',
	'/docs/installation',
	'/docs/architecture',
	'/docs/security',
	'/docs/examples',
	'/development',
	'/constructors',
	...constructors.map((item) => `/constructors/${item.slug}`),
	'/agents',
	...agents.map((item) => `/agents/${item.slug}`),
];

const company = await readJson('src/data/company/company.json');
const siteUrl = trimTrailingSlash(company.siteUrl || 'https://example.com');
const pageSeo = company.pageSeo ?? {};

const routes = staticRoutes.filter((route) => isIndexable(route, pageSeo));
const lastmod = new Date().toISOString().slice(0, 10);

await Promise.all(
	outputDirs.map(async (outputDir) => {
		await mkdir(outputDir, { recursive: true });
		// Angular already prerenders HTML. Jekyll would turn packages.md into
		// packages.html, which takes precedence over the /packages catalog.
		await writeFile(path.join(outputDir, '.nojekyll'), '');
		await writeFile(path.join(outputDir, 'sitemap.xml'), buildSitemap(routes, siteUrl, lastmod));
		await writeFile(path.join(outputDir, 'robots.txt'), buildRobots(siteUrl));
		await Promise.all(staticRoutes.map((route) => syncSocialMetadata(outputDir, route, siteUrl)));
	}),
);

function buildSitemap(routes, siteUrl, lastmod) {
	const urls = routes
		.map(
			(route) => `	<url>
		<loc>${escapeXml(toAbsoluteUrl(siteUrl, route))}</loc>
		<lastmod>${lastmod}</lastmod>
	</url>`,
		)
		.join('\n');

	return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

/** Keep all share-image tags consistent with the route metadata produced by Angular. */
async function syncSocialMetadata(outputDir, route, siteUrl) {
	const file = path.join(outputDir, route, 'index.html');
	const html = await readFile(file, 'utf8');
	const image = pageSeo[route]?.image ?? company.defaultSeo?.image ?? company.image;
	const imageUrl = new URL(image, siteUrl);
	if (imageUrl.origin === new URL(siteUrl).origin) {
		await access(path.join(outputDir, decodeURIComponent(imageUrl.pathname)));
	}
	const encodedImage = escapeXml(imageUrl.href);
	const title = html.match(/<meta\s+property="og:title"\s+content="([^"]+)"/)?.[1];
	const alt = title ?? escapeXml(company.name);
	const tags = [
		['itemprop', 'image', encodedImage],
		['property', 'og:url', escapeXml(toAbsoluteUrl(siteUrl, route))],
		['property', 'og:image', encodedImage],
		['property', 'og:image:width', '1200'],
		['property', 'og:image:height', '630'],
		['property', 'og:image:alt', alt],
		['name', 'twitter:image', encodedImage],
		['name', 'twitter:image:src', encodedImage],
		['name', 'twitter:image:alt', alt],
	];
	const updated = tags.reduce(
		(markup, [attribute, name, value]) => setMeta(markup, attribute, name, value),
		html,
	);
	if (updated !== html) {
		await writeFile(file, updated);
	}
}

function setMeta(html, attribute, name, value) {
	const tag = `<meta ${attribute}="${name}" content="${value}">`;
	const matcher = new RegExp(`<meta\\s+${attribute}="${name}"\\s+content="[^"]*"\\s*/?>`);
	return matcher.test(html) ? html.replace(matcher, () => tag) : html.replace('</head>', `  ${tag}\n</head>`);
}

function buildRobots(siteUrl) {
	return `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;
}

function isIndexable(route, pageSeo) {
	const robots = pageSeo[route]?.robots;

	return typeof robots !== 'string' || !robots.toLowerCase().includes('noindex');
}

async function readJson(relativePath) {
	return JSON.parse(await readFile(path.join(rootDir, relativePath), 'utf8'));
}

function toAbsoluteUrl(siteUrl, route) {
	return `${siteUrl}${route === '/' ? '' : route}`;
}

function trimTrailingSlash(value) {
	return value.endsWith('/') ? value.slice(0, -1) : value;
}

function escapeXml(value) {
	return value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&apos;');
}
