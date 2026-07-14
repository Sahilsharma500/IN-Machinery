import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { Article, Category, CategorySlug } from './types';

const articlesDirectory = path.join(process.cwd(), 'content/articles');

import { CATEGORIES, getCategoryBySlug } from './constants';
export { CATEGORIES, getCategoryBySlug };

export function getArticles(): Article[] {
  // Ensure directory exists
  if (!fs.existsSync(articlesDirectory)) {
    fs.mkdirSync(articlesDirectory, { recursive: true });
    return [];
  }

  const fileNames = fs.readdirSync(articlesDirectory);
  const allArticlesData = fileNames
    .filter(fileName => fileName.endsWith('.md') || fileName.endsWith('.mdx'))
    .map(fileName => {
      const slug = fileName.replace(/\.mdx?$/, '');
      const fullPath = path.join(articlesDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');

      // Use gray-matter to parse the metadata section
      const { data, content } = matter(fileContents);

      // Validate required frontmatter properties
      return {
        slug,
        title: data.title || 'Untitled Article',
        category: (data.category || 'made-in-india') as CategorySlug,
        author: data.author || 'Staff Writer',
        authorRole: data.authorRole || 'Editorial Reporter',
        authorImage: data.authorImage || '/images/authors/avatar-placeholder.svg',
        date: data.date || '2026-07-01',
        excerpt: data.excerpt || '',
        coverImage: data.coverImage || '/images/articles/placeholder.svg',
        tags: data.tags || [],
        featured: !!data.featured,
        secondaryFeatured: !!data.secondaryFeatured,
        readTime: data.readTime || '3 min read',
        content,
      } as Article;
    });

  // Sort articles by date descending
  return allArticlesData.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getArticleBySlug(slug: string): Article | null {
  try {
    const markdownPath = path.join(articlesDirectory, `${slug}.md`);
    const mdxPath = path.join(articlesDirectory, `${slug}.mdx`);
    let fullPath = '';

    if (fs.existsSync(markdownPath)) {
      fullPath = markdownPath;
    } else if (fs.existsSync(mdxPath)) {
      fullPath = mdxPath;
    } else {
      return null;
    }

    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    return {
      slug,
      title: data.title || 'Untitled Article',
      category: (data.category || 'made-in-india') as CategorySlug,
      author: data.author || 'Staff Writer',
      authorRole: data.authorRole || 'Editorial Reporter',
      authorImage: data.authorImage || '/images/authors/avatar-placeholder.svg',
      date: data.date || '2026-07-01',
      excerpt: data.excerpt || '',
      coverImage: data.coverImage || '/images/articles/placeholder.svg',
      tags: data.tags || [],
      featured: !!data.featured,
      secondaryFeatured: !!data.secondaryFeatured,
      readTime: data.readTime || '3 min read',
      content,
    } as Article;
  } catch (error) {
    console.error(`Error loading article: ${slug}`, error);
    return null;
  }
}

export function getArticlesByCategory(category: CategorySlug): Article[] {
  return getArticles().filter(article => article.category === category);
}

export function getFeaturedArticles(): { featured: Article | null; secondary: Article[] } {
  const articles = getArticles();
  const featured = articles.find(article => article.featured) || articles[0] || null;
  
  // Find secondary featured or take the next 3 latest (excluding the main featured)
  const featuredSlug = featured?.slug;
  let secondary = articles.filter(article => article.secondaryFeatured && article.slug !== featuredSlug);
  
  if (secondary.length === 0) {
    secondary = articles.filter(article => article.slug !== featuredSlug).slice(0, 3);
  } else {
    secondary = secondary.slice(0, 3);
  }

  return { featured, secondary };
}

export function getLatestArticles(limit: number = 6, excludeSlugs: string[] = []): Article[] {
  return getArticles()
    .filter(article => !excludeSlugs.includes(article.slug))
    .slice(0, limit);
}
