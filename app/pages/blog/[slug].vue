<script setup>
import { computed } from 'vue';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  ShieldCheck,
  Smartphone,
  Tag,
  User,
} from '@lucide/vue';
import { BLOG_POSTS, getBlogPostBySlug } from '~/data/blogs.js';
import { breadcrumbSchema, usePageSeo } from '~/composables/usePageSeo';

const route = useRoute();
const slug = String(route.params.slug || '');
const post = getBlogPostBySlug(slug);

if (!post) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Blog post not found',
  });
}

const relatedPosts = computed(() =>
  BLOG_POSTS.filter(item => item.slug !== post.slug).slice(0, 3),
);

usePageSeo({
  title: `${post.title} | We Make PDF Blog`,
  description: post.excerpt,
  path: `/blog/${post.slug}`,
  schemas: [
    ({ siteUrl }) => breadcrumbSchema(siteUrl, [
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: post.title, path: `/blog/${post.slug}` },
    ]),
    ({ siteUrl, canonical }) => ({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      url: canonical,
      datePublished: post.publishedAt,
      dateModified: post.publishedAt,
      author: {
        '@type': 'Organization',
        name: post.author,
      },
      publisher: {
        '@type': 'Organization',
        name: 'We Make PDF',
        url: siteUrl,
      },
      keywords: post.tags.join(', '),
    }),
  ],
});
</script>

<template>
  <div class="site-shell info-shell">
    <a class="skip-link" href="#article-content">Skip to article</a>
    <SiteHeader />

    <main id="main" class="info-main legal-main">
      <div class="info-ambient" aria-hidden="true"><span /><span /></div>

      <section class="legal-hero container">
        <nav class="info-breadcrumb" aria-label="Breadcrumb">
          <NuxtLink to="/">Home</NuxtLink>
          <span>/</span>
          <NuxtLink to="/blog">Blog</NuxtLink>
          <span>/</span>
          <span aria-current="page">{{ post.title }}</span>
        </nav>

        <span class="eyebrow"><Smartphone :size="13" /> {{ post.category.toUpperCase() }}</span>
        <h1>{{ post.title }}</h1>
        <p>{{ post.subtitle }}</p>

        <div class="legal-meta blog-article-meta">
          <span><Calendar :size="12" /> {{ post.publishedLabel }}</span>
          <span aria-hidden="true">•</span>
          <span><Clock :size="12" /> {{ post.readTime }}</span>
          <span aria-hidden="true">•</span>
          <span><User :size="12" /> {{ post.author }}</span>
        </div>
      </section>

      <div class="legal-layout container">
        <aside class="legal-toc" aria-label="Article contents">
          <span>On this page</span>
          <nav>
            <a
              v-for="section in post.sections"
              :key="section.id"
              :href="`#${section.id}`"
            >
              {{ section.heading }}
            </a>
          </nav>

          <div class="toc-back-wrap">
            <NuxtLink to="/blog" class="toc-back-link">
              <ArrowLeft :size="14" /> All Blog Posts
            </NuxtLink>
          </div>
        </aside>

        <article id="article-content" class="legal-content">
          <!-- Highlights Strip -->
          <div v-if="post.highlights?.length" class="article-highlights">
            <div v-for="item in post.highlights" :key="item.label" class="article-highlight-card">
              <span>{{ item.label }}</span>
              <strong>{{ item.value }}</strong>
              <small>{{ item.detail }}</small>
            </div>
          </div>

          <!-- Article Sections -->
          <section
            v-for="(section, idx) in post.sections"
            :id="section.id"
            :key="section.id"
          >
            <span class="legal-section-number">{{ String(idx + 1).padStart(2, '0') }}</span>
            <h2>{{ section.heading }}</h2>

            <p v-for="(paragraph, pIdx) in section.paragraphs" :key="pIdx">
              {{ paragraph }}
            </p>

            <ul v-if="section.bullets?.length">
              <li v-for="(bullet, bIdx) in section.bullets" :key="bIdx">
                {{ bullet }}
              </li>
            </ul>

            <div v-if="section.callout" class="legal-summary article-callout">
              <span><ShieldCheck :size="20" /></span>
              <div>
                <h3>{{ section.callout.title }}</h3>
                <p>{{ section.callout.text }}</p>
              </div>
            </div>
          </section>

          <!-- Tags -->
          <section v-if="post.tags?.length" class="article-tags-box">
            <h3>Topics Covered</h3>
            <div class="article-tags-list">
              <span v-for="tag in post.tags" :key="tag" class="article-tag-pill">
                <Tag :size="12" /> {{ tag }}
              </span>
            </div>
          </section>

          <!-- Action CTA -->
          <section v-if="post.cta" class="article-cta-box">
            <div class="article-cta-actions">
              <a
                v-if="post.cta.primaryTo && /^https?:\/\//i.test(post.cta.primaryTo)"
                :href="post.cta.primaryTo"
                target="_blank"
                rel="noopener noreferrer"
                class="primary-button"
              >
                {{ post.cta.primaryLabel }} <ArrowRight :size="15" />
              </a>
              <NuxtLink v-else-if="post.cta.primaryTo" :to="post.cta.primaryTo" class="primary-button">
                {{ post.cta.primaryLabel }} <ArrowRight :size="15" />
              </NuxtLink>

              <a
                v-if="post.cta.secondaryTo && /^https?:\/\//i.test(post.cta.secondaryTo)"
                :href="post.cta.secondaryTo"
                target="_blank"
                rel="noopener noreferrer"
                class="article-secondary-btn"
              >
                {{ post.cta.secondaryLabel }} <ArrowRight :size="15" />
              </a>
              <NuxtLink v-else-if="post.cta.secondaryTo" :to="post.cta.secondaryTo" class="article-secondary-btn">
                {{ post.cta.secondaryLabel }} <ArrowRight :size="15" />
              </NuxtLink>
            </div>
          </section>

          <!-- Related Posts (visible when multiple blogs exist) -->
          <section v-if="relatedPosts.length" class="article-related-box">
            <h3>More from the We Make PDF Blog</h3>
            <div class="article-related-grid">
              <NuxtLink
                v-for="item in relatedPosts"
                :key="item.slug"
                :to="`/blog/${item.slug}`"
                class="article-related-card"
              >
                <span class="related-cat">{{ item.category }}</span>
                <strong>{{ item.title }}</strong>
                <small>{{ item.publishedLabel }} • {{ item.readTime }}</small>
              </NuxtLink>
            </div>
          </section>
        </article>
      </div>
    </main>

    <SiteFooter message="Privacy-first document tools, mobile apps, and practical guides." />
  </div>
</template>

<style scoped>
.blog-article-meta {
  gap: 10px;
}

.blog-article-meta span {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  text-transform: none;
  letter-spacing: normal;
  font-weight: 600;
}

.toc-back-wrap {
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px solid rgba(148, 163, 184, 0.14);
}

.toc-back-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 700;
  color: #fda4af;
}

.article-highlights {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 18px;
}

.article-highlight-card {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 16px 18px;
  border-radius: 16px;
  border: 1px solid rgba(148, 163, 184, 0.16);
  background: rgba(15, 23, 42, 0.68);
}

.article-highlight-card span {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: #fda4af;
}

.article-highlight-card strong {
  font-size: 18px;
  font-weight: 800;
  color: #f8fafc;
}

.article-highlight-card small {
  font-size: 12px;
  line-height: 1.45;
  color: #94a3b8;
}

.article-callout {
  margin-top: 18px;
  margin-bottom: 0;
}

.article-callout h3 {
  font-size: 15px;
  color: #f8fafc;
  margin-bottom: 4px;
}

.article-tags-box h3,
.article-related-box h3 {
  font-size: 16px;
  color: #f8fafc;
  margin-bottom: 12px;
}

.article-tags-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.article-tag-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid rgba(148, 163, 184, 0.18);
  background: rgba(15, 23, 42, 0.5);
  color: #cbd5e1;
  font-size: 12px;
  font-weight: 600;
}

.article-cta-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.article-cta-actions .primary-button {
  width: auto;
}

.article-secondary-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 13px 20px;
  border-radius: 12px;
  border: 1px solid rgba(148, 163, 184, 0.25);
  background: rgba(15, 23, 42, 0.55);
  color: #f8fafc;
  font-size: 14px;
  font-weight: 700;
  transition: border-color 0.2s, background 0.2s;
}

.article-secondary-btn:hover {
  border-color: rgba(244, 63, 94, 0.55);
  background: rgba(30, 41, 59, 0.8);
}

.article-related-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.article-related-card {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 16px;
  border-radius: 14px;
  border: 1px solid rgba(148, 163, 184, 0.16);
  background: rgba(9, 13, 22, 0.45);
}

.related-cat {
  font-size: 11px;
  font-weight: 700;
  color: #fda4af;
}

.article-related-card strong {
  font-size: 14px;
  color: #f8fafc;
}

.article-related-card small {
  font-size: 12px;
  color: #94a3b8;
}

/* Light Theme Overrides */
html[data-theme='light'] .toc-back-wrap {
  border-color: #e2e8f0;
}

html[data-theme='light'] .toc-back-link,
html[data-theme='light'] .article-highlight-card span,
html[data-theme='light'] .related-cat {
  color: #e11d48;
}

html[data-theme='light'] .article-highlight-card {
  background: #ffffff;
  border-color: #e2e8f0;
  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.04);
}

html[data-theme='light'] .article-highlight-card strong,
html[data-theme='light'] .article-callout h3,
html[data-theme='light'] .article-tags-box h3,
html[data-theme='light'] .article-related-box h3,
html[data-theme='light'] .article-related-card strong {
  color: #0f172a;
}

html[data-theme='light'] .article-highlight-card small,
html[data-theme='light'] .article-related-card small {
  color: #64748b;
}

html[data-theme='light'] .article-tag-pill {
  background: #f8fafc;
  border-color: #e2e8f0;
  color: #334155;
}

html[data-theme='light'] .article-secondary-btn {
  background: #ffffff;
  border-color: #dbe4ee;
  color: #0f172a;
}

html[data-theme='light'] .article-secondary-btn:hover {
  border-color: #f43f5e;
  background: #fff1f2;
}

html[data-theme='light'] .article-related-card {
  background: #f8fafc;
  border-color: #e2e8f0;
}

@media (max-width: 768px) {
  .article-highlights,
  .article-related-grid {
    grid-template-columns: 1fr;
  }

  .article-cta-actions .primary-button,
  .article-secondary-btn {
    width: 100%;
    justify-content: center;
  }
}
</style>
