<template>
  <div class="min-h-screen pt-24 pb-20 bg-white dark:bg-slate-950">
    <!-- Hero Section -->
    <section class="py-16">
      <div class="container mx-auto px-6">
        <div class="text-center max-w-4xl mx-auto mb-16">
          <NuxtLink to="/" class="inline-flex items-center text-sm text-slate-500 dark:text-slate-400 hover:text-yellow-600 dark:hover:text-teal-400 transition-colors mb-8 no-underline font-heading font-semibold gap-1">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
            </svg>
            Back to Home
          </NuxtLink>
          <h1 class="font-heading text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-white leading-[1.05] tracking-tight mb-6">
            ALL <span class="text-yellow-500 dark:text-teal-400">Projects</span>
          </h1>
          <p class="font-body text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
            Browse my complete portfolio of {{ projects.length }} projects — from SaaS platforms to creative web experiments.
          </p>
        </div>

        <!-- Filter Tabs -->
        <div class="flex flex-wrap justify-center gap-3 mb-12">
          <button
            v-for="cat in categories"
            :key="cat"
            @click="activeFilter = cat"
            class="px-5 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 hover:scale-105 font-heading"
            :class="activeFilter === cat
              ? 'bg-yellow-500 dark:bg-teal-500 text-white shadow-lg shadow-yellow-500/25 dark:shadow-teal-500/25'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-yellow-500 dark:hover:border-teal-500'"
          >
            {{ cat }}
          </button>
        </div>

        <!-- Projects Grid -->
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <NuxtLink
            v-for="(project, index) in filteredProjects"
            :key="project.id"
            :to="`/projects/${project.id}`"
            class="project-card group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden cursor-pointer no-underline flex flex-col h-full"
            :style="`animation-delay: ${index * 0.05}s`"
          >
            <!-- Project Screenshot Image -->
            <div class="relative overflow-hidden bg-slate-50 dark:bg-slate-800">
              <div class="p-4 pb-0">
                <div class="rounded-xl overflow-hidden border border-slate-200/80 dark:border-slate-700/60 shadow-sm">
                  <img 
                    :src="project.image" 
                    :alt="project.title"
                    class="w-full aspect-video object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            <!-- Card Content -->
            <div class="p-5 pt-4 flex-1 flex flex-col">
              <!-- Tags -->
              <div class="flex flex-wrap gap-2 mb-4">
                <span
                  v-for="tech in project.techStack.slice(0, 3)"
                  :key="tech"
                  class="px-3 py-1 text-[11px] font-bold uppercase tracking-wider rounded-md font-heading transition-colors duration-300"
                  :class="[
                    project.techStack.indexOf(tech) === 0 
                      ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 border border-emerald-200/50 dark:border-emerald-800/50' 
                      : project.techStack.indexOf(tech) === 1
                        ? 'bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 border border-blue-200/50 dark:border-blue-800/50'
                        : 'bg-purple-50 dark:bg-purple-950/30 text-purple-600 dark:text-purple-400 border border-purple-200/50 dark:border-purple-800/50'
                  ]"
                >{{ tech }}</span>
              </div>

              <!-- Title -->
              <h3 class="font-heading text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white uppercase tracking-tight leading-tight mb-3 group-hover:text-yellow-600 dark:group-hover:text-teal-400 transition-colors duration-300">
                {{ project.title }}
              </h3>

              <!-- Description -->
              <p class="font-body text-sm text-slate-500 dark:text-slate-400 leading-relaxed flex-1">
                {{ project.description }}
              </p>
            </div>
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
useSeoMeta({
  title: 'All Projects - Yonas Getaw',
  description: 'Browse my complete portfolio of projects including web apps, mobile apps, AI tools and more.'
})

const { projects } = useProjects()
const activeFilter = ref('All')

const categories = computed(() => {
  const cats = ['All', ...new Set(projects.map(p => p.category))]
  return cats
})

const filteredProjects = computed(() => {
  if (activeFilter.value === 'All') return projects
  return projects.filter(p => p.category === activeFilter.value)
})
</script>

<style scoped>
.project-card {
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06), 0 1px 2px rgba(0, 0, 0, 0.04);
  border: 1px solid rgba(0, 0, 0, 0.05);
  transition: transform 0.4s cubic-bezier(0.23, 1, 0.32, 1),
              box-shadow 0.4s cubic-bezier(0.23, 1, 0.32, 1);
}

.project-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08),
              0 8px 16px rgba(0, 0, 0, 0.06);
}
</style>
