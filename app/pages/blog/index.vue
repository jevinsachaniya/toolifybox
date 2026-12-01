<script setup>
import { computed, ref } from 'vue';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  Search,
  X,
} from '@lucide/vue';
import { BLOG_POSTS, getBlogCategories } from '~/data/blogs.js';
import { breadcrumbSchema, usePageSeo } from '~/composables/usePageSeo';

const pageTitle = 'Blog — Guides, App Launches & Privacy-First Tips | We Make PDF';
const pageDescription = 'Read official product announcements, tutorials, and privacy-first document guides from We Make PDF, including Scanify: Cards and Receipt Scanner Application.';

const selectedCategory = ref('All');
const searchQuery = ref('');

const categories = computed(() => getBlogCategories());

const filteredPosts = computed(() => {
  const query = searchQuery.value.trim().toLowerCase();
  return BLOG_POSTS.filter((post) => {
    const matchesCat = selectedCategory.value === 'All' || post.category === selectedCategory.value;
    if (!matchesCat) return false;
    if (!query) return true;
    return (
      post.title.toLowerCase().includes(query)
      || post.subtitle.toLowerCase().includes(query)
      || post.excerpt.toLowerCase().includes(query)
      || post.category.toLowerCase().includes(query)
      || post.tags.some(tag => tag.toLowerCase().includes(query))
    );
  });
});

usePageSeo({
  title: pageTitle,
  description: pageDescription,
  path: '/blog',
  schemas: [
    ({ siteUrl }) => breadcrumbSchema(siteUrl, [
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
    ]),
    ({ siteUrl, canonical }) => ({
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: 'We Make PDF Blog',
      description: pageDescription,
      url: canonical,
      publisher: {
        '@type': 'Organization',
        name: 'We Make PDF',
        url: siteUrl,
      },
      blogPost: BLOG_POSTS.map(post => ({
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.excerpt,
        datePublished: post.publishedAt,
        url: `${siteUrl}/blog/${post.slug}`,
        author: {
          '@type': 'Organization',
          name: post.author,
        },
      })),
    }),
  ],
});
</script>

<template>
  <div class="site-shell info-shell">
    <a class="skip-link" href="#blog-posts">Skip to blog posts</a>
    <SiteHeader />

    <main id="main" class="info-main blog-main">
      <div class="info-ambient" aria-hidden="true"><span /><span /></div>

      <section class="info-hero container blog-hero">
        <nav class="info-breadcrumb" aria-label="Breadcrumb">
          <NuxtLink to="/">Home</NuxtLink>
          <span>/</span>
          <span aria-current="page">Blog</span>
        </nav>
        <span class="eyebrow"><BookOpen :size="13" /> WE MAKE PDF JOURNAL</span>
        <h1>Stories, App Launches &amp;<br /><span>Privacy-First Guides.</span></h1>
        <p>
          Explore official announcements, workflow tutorials, and deep dives into our offline-first document tools and mobile apps.
        </p>
      </section>

      <section id="blog-posts" class="container blog-section">
        <!-- Filter & Search Controls -->
        <div class="blog-controls">
          <div class="blog-category-tabs" role="tablist" aria-label="Filter blog posts by category">
            <button
              v-for="cat in categories"
              :key="cat"
              type="button"
              class="cat-tab"
              :class="{ active: selectedCategory === cat }"
              role="tab"
              :aria-selected="selectedCategory === cat"
              @click="selectedCategory = cat"
            >
              {{ cat }}
            </button>
          </div>

          <div class="blog-search-box">
            <Search :size="16" class="blog-search-icon" aria-hidden="true" />
            <input
              v-model="searchQuery"
              type="search"
              placeholder="Search articles, apps, or topics..."
              aria-label="Search blog posts"
              autocomplete="off"
            />
            <button
              v-if="searchQuery"
              type="button"
              class="blog-search-clear"
              aria-label="Clear blog search"
              @click="searchQuery = ''"
            >
              <X :size="14" />
            </button>
          </div>
        </div>

        <!-- Uniform Posts Grid (all blogs share the same card design) -->
        <div v-if="filteredPosts.length" class="blog-grid">
          <article v-for="post in filteredPosts" :key="post.slug" class="blog-card">
            <div class="blog-meta-row">
              <span class="blog-cat-pill">{{ post.category }}</span>
              <span class="blog-meta-item"><Clock :size="12" /> {{ post.readTime }}</span>
            </div>
            <h2>
              <NuxtLink :to="`/blog/${post.slug}`">{{ post.title }}</NuxtLink>
            </h2>
            <p>{{ post.excerpt }}</p>
            <div class="blog-card-footer">
              <span class="blog-meta-item"><Calendar :size="12" /> {{ post.publishedLabel }}</span>
              <NuxtLink :to="`/blog/${post.slug}`" class="blog-read-link">
                Read more <ArrowRight :size="14" />
              </NuxtLink>
            </div>
          </article>
        </div>

        <!-- Empty Search State -->
        <div v-if="!filteredPosts.length" class="blog-empty-state">
          <h3>No matching articles found</h3>
          <p>Try clearing your search or switching back to "All" categories.</p>
          <button
            type="button"
            class="primary-button"
            @click="searchQuery = ''; selectedCategory = 'All';"
          >
            Reset Filters
          </button>
        </div>
      </section>
    </main>

    <SiteFooter message="Privacy-first document tools, mobile apps, and practical guides." />
  </div>
</template>

<style scoped>
.blog-main {
  padding-bottom: 84px;
}

.blog-hero {
  padding-bottom: 42px;
}

.blog-section {
  display: grid;
  gap: 28px;
}

.blog-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.blog-category-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.blog-search-box {
  position: relative;
  display: flex;
  align-items: center;
  width: min(100%, 340px);
}

.blog-search-icon {
  position: absolute;
  left: 14px;
  color: var(--muted);
  pointer-events: none;
}

.blog-search-box input {
  width: 100%;
  padding: 11px 38px 11px 40px;
  border-radius: 12px;
  border: 1px solid rgba(148, 163, 184, 0.22);
  background: rgba(15, 23, 42, 0.68);
  color: #f8fafc;
  font-size: 13px;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.blog-search-box input:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(225, 29, 72, 0.16);
}

.blog-search-clear {
  position: absolute;
  right: 10px;
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: 999px;
  background: rgba(148, 163, 184, 0.16);
  color: #cbd5e1;
}

.blog-featured-card {
  display: grid;
  grid-template-columns: minmax(0, 1.6fr) minmax(240px, 0.9fr);
  gap: 28px;
  padding: 32px;
  border-radius: 22px;
  border: 1px solid rgba(148, 163, 184, 0.18);
  background: linear-gradient(145deg, rgba(15, 23, 42, 0.85), rgba(30, 41, 59, 0.68));
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.2);
}

.blog-featured-content {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.blog-meta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.blog-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(225, 29, 72, 0.18);
  border: 1px solid rgba(244, 63, 94, 0.35);
  color: #fda4af;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.04em;
}

.blog-cat-pill {
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(148, 163, 184, 0.14);
  color: #e2e8f0;
  font-size: 11px;
  font-weight: 700;
}

.blog-meta-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: #94a3b8;
  font-size: 12px;
  font-weight: 500;
}

.blog-featured-content h2 {
  font-family: var(--font-heading);
  font-size: clamp(24px, 3vw, 32px);
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: #f8fafc;
}

.blog-featured-content h2 a:hover {
  color: #fda4af;
}

.blog-featured-excerpt {
  color: #cbd5e1;
  font-size: 15px;
  line-height: 1.75;
}

.blog-tags-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.blog-tag {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  border-radius: 8px;
  border: 1px solid rgba(148, 163, 184, 0.16);
  background: rgba(15, 23, 42, 0.55);
  color: #cbd5e1;
  font-size: 11px;
  font-weight: 600;
}

.blog-featured-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  margin-top: 6px;
}

.blog-featured-actions .primary-button {
  width: auto;
}

.blog-count-note {
  color: #94a3b8;
  font-size: 12px;
  font-weight: 600;
}

.blog-featured-highlights {
  display: grid;
  gap: 12px;
  align-content: center;
}

.blog-highlight-box {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 16px 18px;
  border-radius: 14px;
  border: 1px solid rgba(148, 163, 184, 0.16);
  background: rgba(9, 13, 22, 0.55);
}

.highlight-label {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #fda4af;
}

.highlight-value {
  font-size: 19px;
  font-weight: 800;
  color: #f8fafc;
}

.highlight-detail {
  font-size: 12px;
  line-height: 1.45;
  color: #94a3b8;
}

.blog-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.blog-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 24px;
  border-radius: 18px;
  border: 1px solid rgba(148, 163, 184, 0.16);
  background: rgba(15, 23, 42, 0.68);
  transition: transform 0.2s var(--ease), border-color 0.2s var(--ease);
}

.blog-card:hover {
  transform: translateY(-3px);
  border-color: rgba(244, 63, 94, 0.45);
}

.blog-card h2,
.blog-card h3 {
  font-family: var(--font-heading);
  font-size: 19px;
  line-height: 1.3;
  color: #f8fafc;
}

.blog-card h2 a:hover,
.blog-card h3 a:hover {
  color: #fda4af;
}

.blog-card p {
  color: #94a3b8;
  font-size: 13.5px;
  line-height: 1.65;
  flex: 1;
}

.blog-card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 12px;
  border-top: 1px solid rgba(148, 163, 184, 0.12);
}

.blog-read-link {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: #fda4af;
  font-size: 13px;
  font-weight: 700;
}

.blog-empty-state {
  text-align: center;
  padding: 48px 24px;
  border-radius: 18px;
  border: 1px dashed rgba(148, 163, 184, 0.3);
  display: grid;
  justify-items: center;
  gap: 12px;
}

.blog-empty-state h3 {
  color: #f8fafc;
  font-size: 18px;
}

.blog-empty-state p {
  color: #94a3b8;
  font-size: 14px;
}

.blog-empty-state .primary-button {
  width: auto;
}

/* Light Theme Overrides */
html[data-theme='light'] .blog-search-box input {
  background: #ffffff;
  border-color: #dbe4ee;
  color: #0f172a;
}

html[data-theme='light'] .blog-search-clear {
  background: #e2e8f0;
  color: #334155;
}

html[data-theme='light'] .blog-featured-card {
  background: linear-gradient(145deg, #ffffff, #f8fafc);
  border-color: #e2e8f0;
  box-shadow: 0 18px 45px rgba(15, 23, 42, 0.06);
}

html[data-theme='light'] .blog-badge {
  background: #fff1f2;
  border-color: #fecdd3;
  color: #be123c;
}

html[data-theme='light'] .blog-cat-pill {
  background: #f1f5f9;
  color: #334155;
}

html[data-theme='light'] .blog-meta-item {
  color: #64748b;
}

html[data-theme='light'] .blog-featured-content h2,
html[data-theme='light'] .blog-card h2,
html[data-theme='light'] .blog-card h3,
html[data-theme='light'] .highlight-value,
html[data-theme='light'] .blog-empty-state h3 {
  color: #0f172a;
}

html[data-theme='light'] .blog-featured-content h2 a:hover,
html[data-theme='light'] .blog-card h2 a:hover,
html[data-theme='light'] .blog-card h3 a:hover,
html[data-theme='light'] .blog-read-link {
  color: #e11d48;
}

html[data-theme='light'] .blog-featured-excerpt,
html[data-theme='light'] .blog-card p,
html[data-theme='light'] .highlight-detail,
html[data-theme='light'] .blog-empty-state p {
  color: #475569;
}

html[data-theme='light'] .blog-tag {
  background: #f8fafc;
  border-color: #e2e8f0;
  color: #334155;
}

html[data-theme='light'] .blog-highlight-box {
  background: #f8fafc;
  border-color: #e2e8f0;
}

html[data-theme='light'] .highlight-label {
  color: #e11d48;
}

html[data-theme='light'] .blog-card {
  background: #ffffff;
  border-color: #e2e8f0;
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.045);
}

@media (max-width: 960px) {
  .blog-featured-card {
    grid-template-columns: 1fr;
    padding: 24px;
  }

  .blog-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .blog-grid {
    grid-template-columns: 1fr;
  }

  .blog-search-box {
    width: 100%;
  }

  .blog-featured-actions .primary-button {
    width: 100%;
  }
}
</style>
