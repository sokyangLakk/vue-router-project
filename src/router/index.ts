import { createRouter, createWebHistory} from "vue-router"

import Home from "../views/Home.vue"
import About from "../views/About.vue"
import Projects from "../views/Projects.vue"
import ProjectDetail from "../views/ProjectDetail.vue"
import Notfound from "../views/Notfound.vue"


const routes =[
    {
        path: "/",
        name: "Home",
        component: Home

    },

    {
        path: "/about",
        name: "About",
        component: About
    },
    
    {
        path: "/projects",
        name: "Projects",
        component: Projects
    },

    {
        path: "/projects/:id",
        name: "ProjectDetail",
        component: ProjectDetail
    },

    {
        path: "/:pathMatch(.*)*",
        name: "NotFound",
        component: Notfound
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router