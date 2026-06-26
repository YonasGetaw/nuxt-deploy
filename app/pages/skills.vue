<template>
  <div class="pt-20">
    <!-- Hero Section -->
    <section class="py-20 bg-gradient-to-br from-green-50 to-blue-100 dark:from-slate-900 dark:to-slate-800">
      <div class="container mx-auto px-6">
        <div class="text-center max-w-3xl mx-auto animate-fade-in">
          <h1 class="text-5xl md:text-6xl font-bold text-slate-800 dark:text-white mb-6">
            My <span class="gradient-text">Skills</span>
          </h1>
          <p class="text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
            A comprehensive overview of my technical expertise and the technologies I use to bring ideas to life.
          </p>
        </div>
      </div>
    </section>

    <!-- Technical Skills -->
    <section class="py-20 bg-white dark:bg-slate-900">
      <div class="container mx-auto px-6">
        <div class="text-center mb-16 animate-fade-in">
          <h2 class="text-4xl font-bold text-slate-800 dark:text-white mb-4">Technical Skills</h2>
          <p class="text-xl text-slate-600 dark:text-slate-400">
            Programming languages, frameworks, and tools I work with
          </p>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div 
            v-for="(skill, index) in technicalSkills" 
            :key="skill.name"
            class="bg-slate-50 dark:bg-slate-800 rounded-2xl p-6 hover-lift group animate-scale-up"
            :style="`animation-delay: ${index * 0.1}s`"
          >
            <div class="flex items-center justify-between mb-4">
              <div class="flex items-center space-x-3">
                <div class="w-12 h-12 rounded-xl bg-white dark:bg-slate-700 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <span class="text-2xl">{{ skill.icon }}</span>
                </div>
                <h3 class="text-lg font-semibold text-slate-800 dark:text-white">{{ skill.name }}</h3>
              </div>
              <span class="text-sm font-bold text-blue-600 dark:text-blue-400">{{ skill.level }}%</span>
            </div>
            
            <div class="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 mb-2">
              <div 
                class="h-2 rounded-full transition-all duration-1000 ease-out"
                :class="skill.color"
                :style="{ width: '0%' }"
                ref="progressBars"
              ></div>
            </div>
            
            <p class="text-sm text-slate-600 dark:text-slate-400 mt-3">{{ skill.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Tools & Technologies -->
    <section class="py-20 bg-slate-50 dark:bg-slate-800">
      <div class="container mx-auto px-6">
        <div class="text-center mb-16 animate-fade-in">
          <h2 class="text-4xl font-bold text-slate-800 dark:text-white mb-4">Tools & Technologies</h2>
          <p class="text-xl text-slate-600 dark:text-slate-400">
            Development tools, platforms, and services I use daily
          </p>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          <div 
            v-for="(tool, index) in tools" 
            :key="tool.name"
            class="bg-white dark:bg-slate-900 rounded-xl p-6 text-center hover-lift group animate-fade-in"
            :style="`animation-delay: ${index * 0.05}s`"
          >
            <div class="w-12 h-12 mx-auto mb-3 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <span class="text-2xl">{{ tool.icon }}</span>
            </div>
            <div class="text-sm font-medium text-slate-700 dark:text-slate-300">{{ tool.name }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Soft Skills -->
    <section class="py-20 bg-white dark:bg-slate-900">
      <div class="container mx-auto px-6">
        <div class="text-center mb-16 animate-fade-in">
          <h2 class="text-4xl font-bold text-slate-800 dark:text-white mb-4">Soft Skills</h2>
          <p class="text-xl text-slate-600 dark:text-slate-400">
            Beyond technical expertise - the interpersonal skills that make collaboration effective
          </p>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div 
            v-for="(skill, index) in softSkills" 
            :key="skill.name"
            class="text-center p-6 animate-slide-up"
            :style="`animation-delay: ${index * 0.1}s`"
          >
            <div class="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center shadow-lg">
              <span class="text-2xl text-white">{{ skill.icon }}</span>
            </div>
            <h3 class="text-lg font-semibold text-slate-800 dark:text-white mb-2">{{ skill.name }}</h3>
            <p class="text-slate-600 dark:text-slate-400 text-sm">{{ skill.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Certifications -->
    <section class="py-20 bg-slate-50 dark:bg-slate-800">
      <div class="container mx-auto px-6">
        <div class="text-center mb-16 animate-fade-in">
          <h2 class="text-4xl font-bold text-slate-800 dark:text-white mb-4">Certifications</h2>
          <p class="text-xl text-slate-600 dark:text-slate-400">
            Official recognition of my skills and expertise
          </p>
        </div>

        <div class="max-w-4xl mx-auto space-y-6">
          <div 
            v-for="(cert, index) in certifications" 
            :key="cert.name"
            class="bg-white dark:bg-slate-900 rounded-2xl p-6 hover-lift animate-slide-up"
            :style="`animation-delay: ${index * 0.1}s`"
          >
            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-4">
                <div class="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                  <span class="text-xl">🏆</span>
                </div>
                <div>
                  <h3 class="text-lg font-semibold text-slate-800 dark:text-white">{{ cert.name }}</h3>
                  <p class="text-slate-600 dark:text-slate-400">{{ cert.issuer }} • {{ cert.year }}</p>
                </div>
              </div>
              <a :href="cert.link" class="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-semibold">
                View
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
useSeoMeta({
  title: 'Skills - Yonas Getaw',
  description: 'Explore the technical skills, tools, and expertise of Yonas Getaw, full-stack developer.'
})

const technicalSkills = [
  {
    name: 'Vue.js / Nuxt.js',
    icon: '⚡',
    level: 90,
    color: 'bg-gradient-to-r from-green-500 to-blue-500',
    description: 'Modern reactive frameworks for building web applications'
  },
  {
    name: 'React / Next.js',
    icon: '🔷', 
    level: 85,
    color: 'bg-gradient-to-r from-blue-500 to-cyan-500',
    description: 'Popular library for building user interfaces'
  },
  {
    name: 'TypeScript',
    icon: '📘',
    level: 80,
    color: 'bg-gradient-to-r from-blue-600 to-blue-400',
    description: 'Typed superset of JavaScript for better development'
  },
  {
    name: 'Tailwind CSS',
    icon: '🎨',
    level: 95,
    color: 'bg-gradient-to-r from-cyan-500 to-blue-500',
    description: 'Utility-first CSS framework for rapid UI development'
  },
  {
    name: 'Node.js',
    icon: '🟢',
    level: 75,
    color: 'bg-gradient-to-r from-green-600 to-green-400',
    description: 'JavaScript runtime for server-side development'
  },
  {
    name: 'Python',
    icon: '🐍',
    level: 70,
    color: 'bg-gradient-to-r from-yellow-500 to-blue-500',
    description: 'Versatile programming language for various applications'
  }
]

const tools = [
  { name: 'VS Code', icon: '📝' },
  { name: 'Git', icon: '🐙' },
  { name: 'GitHub', icon: '💻' },
  { name: 'Figma', icon: '🎨' },
  { name: 'Docker', icon: '🐳' },
  { name: 'Vercel', icon: '▲' },
  { name: 'Netlify', icon: '🌐' },
  { name: 'MongoDB', icon: '🍃' },
  { name: 'PostgreSQL', icon: '🐘' },
  { name: 'AWS', icon: '☁️' },
  { name: 'Firebase', icon: '🔥' },
  { name: 'Jest', icon: '🃏' }
]

const softSkills = [
  {
    name: 'Communication',
    icon: '💬',
    description: 'Clear and effective communication with teams and clients'
  },
  {
    name: 'Problem Solving',
    icon: '🔍',
    description: 'Analytical approach to finding creative solutions'
  },
  {
    name: 'Team Collaboration',
    icon: '👥',
    description: 'Working effectively in team environments'
  },
  {
    name: 'Time Management',
    icon: '⏰',
    description: 'Efficiently managing projects and deadlines'
  }
]

const certifications = [
  {
    name: 'AWS Certified Developer',
    issuer: 'Amazon Web Services',
    year: '2023',
    link: '#'
  },
  {
    name: 'Vue.js Developer Certification',
    issuer: 'Vue School',
    year: '2022', 
    link: '#'
  },
  {
    name: 'Full Stack Web Development',
    issuer: 'freeCodeCamp',
    year: '2021',
    link: '#'
  }
]

const progressBars = ref([])

onMounted(() => {
  // Animate progress bars
  setTimeout(() => {
    progressBars.value.forEach((bar, index) => {
      if (bar) {
        bar.style.width = `${technicalSkills[index].level}%`
      }
    })
  }, 500)
})
</script>

<style scoped>
.gradient-text {
  background: linear-gradient(135deg, #10b981, #3b82f6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
</style>