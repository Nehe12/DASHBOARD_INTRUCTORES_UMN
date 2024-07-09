
    import { isAuthenticated,getUserRole } from '@/utils/auth';
    const routes = [
        {
            path: '/',
            name: 'Login',
            component: () => import('./../views/LoginView'),
            beforeEnter:(to,from,next)=>{
                if (!isAuthenticated()) {
                    next();
                } else {
                    next('/inicio');
                }
            }
        },
        {
            path: '/inicio',
            name: 'Inicio',
            component: () => import('@/components/ComponentPrincipal'), 
            meta:{
                roles:[1,4],
            },
            children: [
                /*{
                    path :'/inicio/Dashboard',
                    name:'Home',
                    icon:'mdi-home-city-outline',
                    component:()=>import('./../views/DashboardVistas/WelcomeUser'),
                    beforeEnter:(to,from,next)=>{
                        if(isAuthenticated() ){
                            next()
                        }else {
                        next('/')
                        }
                    }
                },
            
                {
                    path:'/inicio/discipulos',
                    name:'Discipulos',
                    icon:"mdi-account-group",
                    component:()=>import('./../views/Discipulos/DiscipulosView'),
                    meta:{
                        roles:[1],
                    },
                    beforeEnter:(to,from,next)=>{
                        var userRole = getUserRole();
                        if(isAuthenticated() && userRole == 1){
                        
                            next()
                        }else {
                        next('/inicio')
                        }
                    }
                },
                {
                    path:'/inicio/instructores_distrito',
                    name:'Distrito',
                    icon:"mdi-church",
                    component:()=>import('@/views/views_instructores/InstructoresDistrito'),
                    meta:{
                        roles:[],
                    },
                    beforeEnter:(to,from,next)=>{
                        var userRole = getUserRole();
                        if(isAuthenticated() && userRole == 2){
                        
                            next()
                        }else {
                        next('/inicio')
                        }
                    }
                },
                {
                    path:'/inicio/instructores_asociacion',
                    name:'Asociación',
                    icon:"mdi-home-silo",
                    component:()=>import('@/views/views_instructores/InstructoresAsociacion'),
                    meta:{
                        roles:[],
                    },
                    beforeEnter:(to,from,next)=>{
                        var userRole = getUserRole();
                        if(isAuthenticated() && userRole == 3){
                        
                            next()
                        }else {
                        next('/inicio')
                        }
                    }
                },
                
                {
                    path:'/inicio/instructores_union',
                    name:'Unión',
                    icon:"mdi-home-silo",
                    component:()=>import('@/views/views_instructores/InstructoresUnion'),
                    beforeEnter:(to,from,next)=>{
                        var userRole = getUserRole();
                        if(isAuthenticated() && userRole == 4){
                        
                        next();
                        }else {
                        next('/inicio')
                        }
                    }
                }*/
                {
                    path :'',
                    name:'',
                    icon:'mdi-home-city-outline',
                    component:()=>import('./../views/DashboardVistas/WelcomeUser'),
                    beforeEnter:(to,from,next)=>{
                        if(isAuthenticated() ){
                            next()
                        }else {
                        next('/')
                        }
                    }
                },
                {
                    path :'nuevo_instructor',
                    name:'NuevoInstructor',
                    icon:'mdi-home-city-outline',
                    component:()=>import('@/components/InstructoresBiblicos.vue'),
                    beforeEnter:(to,from,next)=>{
                        if(isAuthenticated() ){
                            next()
                        }else {
                        next('/')
                        }
                    }
                },
            
                {
                    path:'discipulos',
                    name:'Discipulos',
                    icon:"mdi-account-group",
                    component:()=>import('./../views/Discipulos/DiscipulosView'),
                    meta:{
                        roles:[1],
                    },
                    beforeEnter:(to,from,next)=>{
                        var userRole = getUserRole();
                        if(isAuthenticated() && userRole == 1){
                        
                            next()
                        }else {
                        next('/inicio')
                        }
                    }
                },
                {
                    path:'instructores_distrito',
                    name:'Distrito',
                    icon:"mdi-church",
                    component:()=>import('@/views/views_instructores/InstructoresDistrito'),
                    meta:{
                        roles:[],
                    },
                    beforeEnter:(to,from,next)=>{
                        var userRole = getUserRole();
                        if(isAuthenticated() && userRole == 2){
                        
                            next()
                        }else {
                        next('/inicio')
                        }
                    }
                },
                {
                    path:'instructores_asociacion',
                    name:'Asociación',
                    icon:"mdi-home-silo",
                    component:()=>import('@/views/views_instructores/InstructoresAsociacion'),
                    meta:{
                        roles:[],
                    },
                    beforeEnter:(to,from,next)=>{
                        var userRole = getUserRole();
                        if(isAuthenticated() && userRole == 3){
                        
                            next()
                        }else {
                        next('/inicio')
                        }
                    }
                },
            
                {
                    path:'instructores_union',
                    name:'Unión',
                    icon:"mdi-home-silo",
                    component:()=>import('@/views/views_instructores/InstructoresUnion'),
                    beforeEnter:(to,from,next)=>{
                        var userRole = getUserRole();
                        if(isAuthenticated() && userRole == 4){
                        
                        next();
                        }else {
                        next('/inicio')
                        }
                    }
                },

                {
                    path:'user_profile/:id',
                    name:'User_profile',
                    //icon:"mdi-home-silo",
                    component:()=>import('@/views/UserProfile.vue'),
                    beforeEnter:(to,from,next)=>{
                        //var userRole = getUserRole();
                        if(isAuthenticated() ){
                        
                        next();
                        }else {
                        next('/inicio')
                        }
                    }
                },
                {
                    path:'details_instructor/:id',
                    name:'Details Instructor',
                    //icon:"mdi-home-silo",
                    component:()=>import('@/views/views_instructores/InstructorDetails'),
                    beforeEnter:(to,from,next)=>{
                        //var userRole = getUserRole();
                        if(isAuthenticated() ){
                        
                        next();
                        }else {
                        next('/inicio')
                        }
                    }
                }

            ],
            beforeEnter:(to,from, next) =>{
                var userRole = getUserRole();
                if (isAuthenticated()) {
                    switch (userRole) {
                        case 1:
                            next('/inicio/discipulos');
                        break;
                        case 2:
                            next('/inicio/instructores_distrito');
                        break;
                        case 3:
                            next('/inicio/instructores_asociacion');
                        break;
                        case 4:
                            next('/inicio/instructores_union');
                        break;
                        default:
                            next();
                        break;
                    }
                    
                } else {
                    next('/');
                }
            }
        
        },
        

    ];


    export default routes;