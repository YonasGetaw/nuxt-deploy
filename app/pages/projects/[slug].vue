<template>
  <div class="min-h-screen pt-24 pb-20 bg-white dark:bg-slate-950">
    <div class="container mx-auto px-6" v-if="project">
      <!-- Back Button -->
      <NuxtLink to="/projects" class="inline-flex items-center text-sm text-slate-500 dark:text-slate-400 hover:text-yellow-600 dark:hover:text-teal-400 transition-colors mb-8 no-underline font-heading font-semibold">
        <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
        </svg>
        Back to Projects
      </NuxtLink>

      <!-- Project Hero -->
      <div class="grid lg:grid-cols-2 gap-12 items-center mb-16">
        <!-- Project Visual -->
        <div class="relative">
          <div class="absolute -inset-4 bg-gradient-to-br from-yellow-500/20 to-amber-600/20 dark:from-teal-500/20 dark:to-teal-650/20 rounded-3xl blur-2xl"></div>
          <div class="relative aspect-video rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow-2xl bg-slate-100 dark:bg-slate-800">
            <img 
              :src="project.image" 
              :alt="project.title"
              class="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
        </div>

        <!-- Project Info -->
        <div class="space-y-6">
          <div class="flex items-center space-x-3">
            <span
              v-for="tag in project.tags"
              :key="tag"
              class="px-3 py-1 text-sm font-semibold rounded-lg bg-yellow-500/10 dark:bg-teal-500/10 text-yellow-600 dark:text-teal-400 font-heading"
            >{{ tag }}</span>
            <span class="text-sm text-slate-500 dark:text-slate-400 font-heading">{{ project.year }}</span>
          </div>

          <h1 class="font-heading text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white leading-[1.05] tracking-tight">
            {{ project.title }}
          </h1>

          <p class="font-body text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            {{ project.longDescription }}
          </p>

          <!-- Tech Stack -->
          <div>
            <h3 class="font-heading text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3">Tech Stack</h3>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="tech in project.techStack"
                :key="tech"
                class="px-3 py-1.5 text-sm font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 rounded-lg border border-slate-200/50 dark:border-slate-700/50"
              >{{ tech }}</span>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex gap-4 pt-4">
            <a
              :href="project.liveUrl"
              target="_blank"
              class="inline-flex items-center px-6 py-3 bg-gradient-to-r from-yellow-500 to-amber-600 dark:from-teal-500 dark:to-teal-650 text-white dark:text-slate-950 font-bold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 no-underline font-heading"
            >
              <span>Live Demo</span>
              <svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
              </svg>
            </a>
            <a
              :href="project.githubUrl"
              target="_blank"
              class="inline-flex items-center px-6 py-3 border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold rounded-xl hover:border-yellow-500 dark:hover:border-teal-400 hover:text-yellow-600 dark:hover:text-teal-400 transition-all duration-300 no-underline font-heading"
            >
              <span>Source Code</span>
              <svg class="w-4 h-4 ml-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

      <!-- Features -->
      <div class="mb-16">
        <h2 class="font-heading text-3xl font-bold text-slate-900 dark:text-white mb-8">Key Features</h2>
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="(feature, index) in project.features"
            :key="feature"
            class="p-6 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 hover:border-yellow-500 dark:hover:border-teal-400/50 transition-all duration-300 hover:-translate-y-1"
          >
            <div class="w-10 h-10 bg-yellow-100 dark:bg-teal-950/30 rounded-xl flex items-center justify-center mb-4">
              <span class="text-yellow-600 dark:text-teal-400 font-heading font-bold text-lg">{{ index + 1 }}</span>
            </div>
            <p class="font-body text-slate-700 dark:text-slate-300 font-medium">{{ feature }}</p>
          </div>
        </div>
      </div>

      <!-- More Projects -->
      <div>
        <h2 class="font-heading text-3xl font-bold text-slate-900 dark:text-white mb-8">More Projects</h2>
        <div class="grid md:grid-cols-3 gap-6">
          <NuxtLink
            v-for="p in otherProjects"
            :key="p.id"
            :to="`/projects/${p.id}`"
            class="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-yellow-500 dark:hover:border-teal-400/50 transition-all duration-300 hover:-translate-y-1 overflow-hidden no-underline"
          >
            <div class="aspect-video relative overflow-hidden bg-slate-100 dark:bg-slate-800">
              <img 
                :src="p.image" 
                :alt="p.title"
                class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
            </div>
            <div class="p-5">
              <h3 class="font-heading font-bold text-slate-900 dark:text-white group-hover:text-yellow-600 dark:group-hover:text-teal-400 transition-colors">{{ p.title }}</h3>
              <p class="font-body text-sm text-slate-500 dark:text-slate-400 mt-1">{{ p.category }}</p>
            </div>
          </NuxtLink>
        </div>
      </div>
    </div>

    <!-- Not Found -->
    <div v-else class="container mx-auto px-6 text-center py-32">
      <h1 class="text-4xl font-black text-slate-900 dark:text-white mb-4">Project Not Found</h1>
      <p class="text-slate-600 dark:text-slate-400 mb-8">The project you're looking for doesn't exist.</p>
      <NuxtLink to="/projects" class="inline-flex items-center px-6 py-3 bg-yellow-500 dark:bg-teal-500 text-white dark:text-slate-950 font-bold rounded-xl no-underline">
        ← Back to Projects
      </NuxtLink>
    </div>
  </div>
</template>

<script setup>
const route = useRoute()
const { projects } = useProjects()

const project = computed(() => projects.find(p => p.id === route.params.slug))

const otherProjects = computed(() => {
  if (!project.value) return []
  return projects.filter(p => p.id !== project.value.id).slice(0, 3)
})

watchEffect(() => {
  if (project.value) {
    useSeoMeta({
      title: `${project.value.title} - Yonas Getaw`,
      description: project.value.description
    })
  }
})
</script>
