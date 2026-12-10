
import { createRouter, createWebHistory } from 'vue-router'

import MainLayout from '@/layouts/MainLayout.vue'

const routes = [
  {
    path: '/',
    component: MainLayout,
    children: [
      {
        path: '',
        name: 'home',
        component: () => import('@/pages/HomePage.vue'),
      },
      // {
      //   path: 'tools/image-editor',
      //   name: 'image-editor',
      //   component: () => import('@/pages/tools/ImageEditorPage.vue'),
      // },
      // {
      //   path: 'tools/color-picker',
      //   name: 'color-picker',
      //   component: () => import('@/pages/tools/ColorPickerPage.vue'),
      // },
      // {
      //   path: 'tools/notepad',
      //   name: 'notepad',
      //   component: () => import('@/pages/tools/NotepadPage.vue'),
      // },
    ],
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/pages/NotFoundPage.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    return savedPosition || { top: 0 }
  },
})

export default router