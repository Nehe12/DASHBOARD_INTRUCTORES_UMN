<template>
    <md-card class="md-card-profile">
      <div class="md-card-avatar">
        <img class="img" :src="cardUserImage" />
      </div>
  
      <md-card-content>
        <h6 class="category text-gray">{{instructor.nombre}} / Matricula: {{instructor.i_matricula}}</h6>
        <h4 class="card-title">{{instructor.nombre}} {{ instructor.a_paterno }} {{ instructor.a_materno }}</h4>
        <p class="card-description text-justify">
         Fecha de Nacimiento : {{instructor.fechaNacimiento }}<br>
         Su direccion es {{ instructor.direccion }} con domicilio en la colonia {{ instructor.colonia }}<br>
         Codigo Postal : {{ instructor.cpostal }}<br>
         Su edad es de : {{ new Date().getFullYear() - new Date(instructor.fechaNacimiento).getFullYear() }}<br>
         Dirección de correo electronico : {{ instructor.email }}
          <!-- Don't be scared of the truth because we need to restart the human
          foundation in truth And I love you like Kanye loves Kanye I love Rick
          Owens’ bed design but the back is... -->
        </p>
        <!-- <md-button class="md-round md-success">Follow</md-button> -->
      </md-card-content>
      <!-- <h1>{{ id }}</h1> -->
    </md-card>
  </template>
  <script>
  import { getAuthToken } from '@/utils/auth';
  import axios from 'axios';
  // import { EventBus } from '@/utils/events';
  import { EventBus } from '@/main';
  export default {
    name: "UserCard",
    props: {
      cardUserImage: {
        type: String,
         default: require('@/assets/images/IWG-Spanish-blue.png'),
      },
      id: {
        type: String,
        required: true
      }
    },
    data() {
      return {
        instructor:[],
      };
    },
    mounted(){
      this.get_instructor()
    },
    methods:{
      get_instructor() {
        const token = getAuthToken();
        // const instructor_id = this.$route.params.id;
        axios.get(`https://ainstructores.adventistasumn.org/api/v1/instructores/${this.id}/edit`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
          .then(response => {
            this.instructor = response.data;
          })
          .catch(error => {
            console.error(error);
          });
      },
    },
    created() {
       // Escuchar el evento global para actualizar la información del instructor
        EventBus.$on('recargar-card', () => {
          // Actualizar la información del instructor
          this.get_instructor();
        });
    }
  };
  </script>
  <style></style>
  