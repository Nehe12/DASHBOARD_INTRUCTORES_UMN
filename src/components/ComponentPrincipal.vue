<template>

  <v-app>
    <v-progress-linear
        v-if="isLogout"
        color="accent"
        indeterminate
      ></v-progress-linear>
    <v-app-bar app
        class="custom-app-bar"
        color="grey lighten-2"
        elevate-on-scroll
        elevation="4"
        src="../assets/images/orando.jpg"
      >

      <v-chip   >
      <v-btn text @click="navigateTo">
        <v-icon color="black"  >
          mdi-home-city-outline
        </v-icon>
        <!-- <span class="black--text">
          Home
        </span> -->
      </v-btn>
      </v-chip>
      <!-- <v-app-bar-nav-icon @click="drawer = true" color="white"></v-app-bar-nav-icon> -->
      
        <v-spacer/>
        <v-spacer/>
        <v-menu offset-y >
          <template v-slot:activator="{on, attrs}">
            <span  style="cursor:pointer" class="mx-5 mr-10">
              <v-chip-group class="d-flex flex-wrap">
                <v-chip
                  link
                  color="white"
                  class="mr-2 mb-2"
                >
                  {{area}} {{campo}}
                </v-chip>

                <v-chip
                  link
                  color="white"
                  class="mb-2"
                >
                  <v-badge dot bottom offset-y="10" offset-x="10" color="green">
                    <v-avatar>
                      <v-img
                        src=""
                        class="w-50"
                      />
                    </v-avatar>
                  </v-badge>
                  <span>{{nombre}} {{apellido}}</span>
                  <v-icon
                    v-bind="attrs"
                    v-on="on"
                  >
                    mdi-chevron-down
                  </v-icon>
                </v-chip>
              </v-chip-group>

              
            </span>
          </template>
          <v-list width="250" class="py-0">
            <v-list-item two-line>
              <v-list-item-avatar>
                <v-img src="../../src/assets/images/IWG-Spanish-blue.png" class="w-50"></v-img>
              </v-list-item-avatar>
              <v-list-item-content>
                <v-list-item-title>
                  {{nombre}} {{apellido}}
                </v-list-item-title>
                <v-list-item-subtitle>
                  Logged In
                </v-list-item-subtitle>
              </v-list-item-content>
            </v-list-item>
            <v-list-item v-for="(menu,index) in filteredMenus" :key="index" link @click="handleMenuClick(menu)">
              <v-list-item-icon>
                <v-icon>{{menu.icon}}</v-icon>
              </v-list-item-icon>
              <v-list-item-content>
                <v-list-item-title>{{menu.title}}</v-list-item-title>
              </v-list-item-content>
            </v-list-item>
          </v-list>

        </v-menu>
        <v-dialog v-model="showChangePasswordDialog" max-width="500">
          <change-password v-if="showChangePasswordDialog" @close="closeChangePasswordDialog"></change-password>
      </v-dialog>
    </v-app-bar>
     <v-navigation-drawer v-model="drawer" fixed temporary>

       <v-list nav dense>
        <v-list-item-group>
          <v-list-item
            v-for="ruta in flattenedRoutes"
            :key="ruta.name"
            :to="{name:ruta.name} "
            link
          >
          <v-list-item-icon>
              <v-icon>{{ ruta.icon }}</v-icon>
            </v-list-item-icon>

            <v-list-item-content color="white">
              <v-list-item-title>
                {{ ruta.name }}
              </v-list-item-title>
            </v-list-item-content>
          </v-list-item>
        </v-list-item-group>
      </v-list>
    </v-navigation-drawer> 
    <!-- <div class="container">
      <v-container fluid>
        <v-fade-transition mode="out-in">
         
        </v-fade-transition>
      </v-container>
    </div>  -->
   
    
      <router-view class="margin-padding"></router-view>
    
  </v-app>

</template>
<script>

import ChangePassword from './ChangePassword';
import {getAuthToken,getUserRole} from '@/utils/auth';//,getUserRole
import axios from 'axios';
import { removeAuthToken ,removeUserRole } from '@/utils/auth';
import routes from "@/router/router";
export default {
  name:'ComponentPrincipal',
  components:{
    ChangePassword,
   
  },
  data()  {
    return {
      userRol:'',
      menus:[
        {title:'Profile',icon:'mdi-account', },
        {title:'Change Password',icon:'mdi-key'},
        // {title:'Settings',icon:'mdi-cog'},
        {title:'Logout',icon:'mdi-logout'},
      ],
      
      id_usuario:'',
      nombre:'',
      apellido:'',
      campo:'',
      area:'',
      isLogout:false,
      // selectedItem:0,
      drawer:false,
      showChangePasswordDialog :false,
      resLogout:'',

      // filteredMenus: [],
    }

  },
  computed: {
       flattenedRoutes() {
       return this.flattenRoutes(routes);

     },

     filteredMenus() {
      // Filtrar los menús según el rol del usuario
      return this.menus.filter(menu => {
        // Ocultar 'Profile' si userRol es 4
        return !(menu.title === 'Profile' && this.userRol === '4');
      });
    }
     
  },
 
  mounted(){
    this.fetchUserRole();
    this.getUser();
  },
  // watch: {
  //   userRol() {
  //     // Actualizar los menús filtrados cuando cambie userRol
  //     this.FilteredMenus();
  //   }
  // },
  methods:{

    
    async fetchUserRole() {
          try {
            this.userRol = await getUserRole();
            console.log(`User Role ${this.userRol}`);
          } catch (error) {
            console.error('Error al obtener el rol del usuario:', error);
          }
        },
        navigateTo() {
        if (this.$route.path !== '/inicio') {
          this.$router.push('/inicio');
        }
      },
    async handleMenuClick(menu) {
      switch (menu.title) {
        case 'Profile':
            if (this.$route.name !== 'User_profile') {
              // this.$route.path !== '/inicio/user_profile'
              this.$router.push({ name: 'User_profile', params: { id: this.id_usuario } });
            }
              break;
            case 'Logout':
              try {
                const token = getAuthToken();
                await this.logout(token);
                // Redirige al usuario a la página de inicio de sesión u otra página
                // this.$router.push({name:'Login'});
              } catch (error) {
                console.error('Error al cerrar sesión:', error);
              }
          break;
        case 'Change Password':
              if (menu.title === 'Change Password') {
                  this.showChangePasswordDialog= true;
              }else {

                this.showChangePasswordDialog= false;
              }
          break;
      
        default:
          break;
      }
      /*if (menu.title === 'Profile') {
        const role = getUserRole();
            this.$router.push({ name: 'User_profile', params: { id: item.id_usuario } });
            // this.$router.push('/inicio/user_profile');
        
      } else if (menu.title === 'Logout') {
        try {
                const token = getAuthToken();
                await this.logout(token);
                // Redirige al usuario a la página de inicio de sesión u otra página
                // this.$router.push({name:'Login'});
              } catch (error) {
                console.error('Error al cerrar sesión:', error);
              }
      } else if(menu.title === 'Change Password'){
        if (menu.title === 'Change Password') {
                  this.showChangePasswordDialog= true;
              }else {

                this.showChangePasswordDialog= false;
              }
      }*/
      /*if (menu.title === 'Logout') {
        try {
          const token = getAuthToken();
           await this.logout(token);
          // Redirige al usuario a la página de inicio de sesión u otra página
          // this.$router.push({name:'Login'});
        } catch (error) {
          console.error('Error al cerrar sesión:', error);
        }
      } else
      {
        if (menu.title === 'Change Password') {
            this.showChangePasswordDialog= true;
        }else {

          this.showChangePasswordDialog= false;
        }
        }*/
    },
    closeChangePasswordDialog(){
      this.showChangePasswordDialog= false;
    },

    async logout(token) {
      // console.log(token);
      this.isLogout = true;
      try {
        const response = await axios.post('https://ainstructores.adventistasumn.org/api/logout',{},
        {headers:{
          Authorization: `Bearer ${token}`,
        }});
         // Elimina la cookie de autenticación del navegador
        removeAuthToken();
        removeUserRole();
        this.$router.push({name:'Login'});
         this.resLogout = response.data.message;

      } catch (error) {
        console.error('Error al cerrar sesión:', error);
      }finally{
          this.isLogout = false;
        }
    },
    getUser(){
      const token = getAuthToken();
      axios.get('https://ainstructores.adventistasumn.org/api/v1/getUserLogueado',
        {headers:{
          Authorization: `Bearer ${token}`,
        }})
        .then((response)=>{
          this.nombre = response.data.nombre;
          this.apellido = response.data.apellido_p;
          this.campo = response.data.campo.campo;
          this.id_usuario = response.data.campo.id_usuario;
          this.area = response.data.area;
          //console.log(this.campo);
          // console.log(this.nombre);
          // console.log(this.apellido);
        })
        .catch((error)=>{
          console.log(error);
        })
    },
   flattenRoutes(routes) {
      const flattened = [];

      routes.forEach(route => {
        if(route.path!=='/'){
        if (route.children) {
          const children = this.flattenRoutes(route.children);
          flattened.push(...children);
        } else {
          flattened.push(route);
        }
      }
      });

      return flattened;
    },
   
  
    

  },
};
</script>
<style>
.custom-app-bar {
  background-color: rgba(255, 255, 255, 0.2); 
}
.margin-padding{
  /* padding: 1rem 2rem 1rem 2rem; /* Arriba, Derecha, Abajo, Izquierda */
  /*margin: 1rem 2rem 1rem 2rem;  */
  /* padding: 0 5rem 0 5rem ;  */
  margin: 1rem 2rem 0 2rem ; 
  /* margin-bottom: auto */
}
</style>