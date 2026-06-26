<template>
  <!-- Projects Section -->
  <section id="projects" class="py-24 relative overflow-hidden bg-white dark:bg-slate-950 border-b border-slate-200/60 dark:border-slate-800/60">
    <!-- Subtle background decoration -->
    <div class="absolute inset-0 pointer-events-none">
      <div class="absolute top-20 left-10 w-72 h-72 bg-yellow-400/5 dark:bg-teal-400/[0.015] rounded-full blur-3xl"></div>
      <div class="absolute bottom-20 right-10 w-80 h-80 bg-amber-500/5 dark:bg-teal-500/[0.015] rounded-full blur-3xl"></div>
    </div>

    <div class="container mx-auto px-6 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <h2 class="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-900 dark:text-white leading-[1.05] tracking-tight mb-6">
          FEATURED <span class="text-yellow-500 dark:text-teal-400">Projects</span>
        </h2>
        <p class="font-body text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto leading-relaxed">
          A showcase of recent professional work, products, and open-source applications
        </p>
      </div>

      <!-- Projects Grid (show only first 3) -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <NuxtLink
          v-for="(project, index) in featuredProjects"
          :key="project.id"
          :to="`/projects/${project.id}`"
          class="project-card group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden cursor-pointer no-underline flex flex-col h-full"
        >
          <!-- Project Screenshot Image -->
          <div class="relative overflow-hidden bg-slate-100 dark:bg-slate-800">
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

      <!-- See All Projects Button -->
      <div class="text-center mt-14">
        <NuxtLink
          to="/projects"
          class="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-yellow-500 to-amber-600 dark:from-teal-500 dark:to-teal-600 text-white font-heading font-bold rounded-2xl shadow-lg shadow-yellow-500/20 dark:shadow-teal-500/20 hover:shadow-xl hover:shadow-yellow-500/30 dark:hover:shadow-teal-500/30 transform hover:scale-105 transition-all duration-300 no-underline text-base"
        >
          <span>See All Projects</span>
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
          </svg>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup>
const { projects } = useProjects()
const featuredProjects = computed(() => projects.slice(0, 3))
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

:deep(.dark) .project-card {
  border-color: rgba(255, 255, 255, 0.06);
}
</style>
