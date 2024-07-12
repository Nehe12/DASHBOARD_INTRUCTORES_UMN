<template>
  <form>
    <md-card>
      <md-card-header :data-background-color="dataBackgroundColor">
        <h4 class="title">Editar Perfil {{ instructor.nombre }}</h4>
        <p class="category">Completa tu Perfil</p>
      </md-card-header>

      <md-card-content>
        <v-snackbar v-model="snackbar_instructor" :timeout="timeout" color="blue darken-4" absolute centered right top
          shaped>
          {{ snackbarMessage }}
          <v-btn @click="snackbar = false" icon> </v-btn>
        </v-snackbar>
        <div class="md-layout">
          <!-- <div class="md-layout-item md-small-size-100 md-size-33">
            <md-field>
              <label>Company (disabled)</label>
              <md-input v-model="disabled" disabled></md-input>
            </md-field>
          </div> -->
          <div class="md-layout-item md-small-size-100 md-size-33">
            <md-field>
              <label>Usuario </label>
              <md-input v-model="instructor.usuario" disabled type="text"></md-input>
            </md-field>
          </div>
          <div class="md-layout-item md-small-size-100 md-size-33">
            <md-field>
              <label>Dirección de Correo </label>
              <md-input v-model="instructor.email" type="email"></md-input>
            </md-field>
          </div>
          <!-- <div class="md-layout-item md-small-size-100 md-size-50">
            <md-field>
              <label>First Name</label>
              <md-input v-model="firstname" type="text"></md-input>
            </md-field>
          </div> -->
          <!-- <div class="md-layout-item md-small-size-100 md-size-50">
            <md-field>
              <label>Last Name</label>
              <md-input v-model="lastname" type="text"></md-input>
            </md-field>
          </div> -->
          <div class="md-layout-item md-small-size-100 md-size-100">
            <md-field>
              <label>Dirección</label>
              <md-input v-model="instructor.direccion" type="text"></md-input>
            </md-field>
          </div>
          <div class="md-layout-item md-small-size-100 md-size-33">
            <md-field>
              <label>Colonia</label>
              <md-input v-model="instructor.colonia" type="text"></md-input>
            </md-field>
          </div>
          <!-- <div class="md-layout-item md-small-size-100 md-size-33">
            <md-field>
              <label>Country</label>
              <md-input v-model="country" type="text"></md-input>
            </md-field>
          </div> -->
          <div class="md-layout-item md-small-size-100 md-size-33">
            <md-field>
              <label>Codigo Postal</label>
              <md-input v-model="instructor.cpostal" type="number"></md-input>
            </md-field>
          </div>
          <div class="md-layout-item md-small-size-100 md-size-33">
            <md-field>
              <label>Numero de telefono</label>
              <md-input v-model="instructor.celular" type="number"></md-input>
            </md-field>
          </div>
          <!-- <div class="md-layout-item md-size-100">
            <md-field maxlength="5">
              <label>About Me</label>
              <md-textarea v-model="aboutme"></md-textarea>
            </md-field>
          </div> -->
          <div class="md-layout-item md-size-100 text-right">
            <md-button @click="back" class="md-raised md-success">Atras</md-button>
            <md-button @click="update_instructor" class="md-raised md-success">Actualizar Perfil</md-button>
          </div>
        </div>
      </md-card-content>
    </md-card>
  </form>
</template>
<script>
import { getAuthToken,getUserRole } from '@/utils/auth';
import { EventBus } from '@/main';
import axios from 'axios';
export default {
  name: "EditedProfileForm",
  props: {
    dataBackgroundColor: {
      type: String,
      default: "red",
    },
    id: {
      type: String,
      required: true
    }
  },
  data() {
    return {
      instructor: [],

      timeout: -1,
      snackbar: false,
      snackbarMessage: '',
      snackbar_instructor: false,

      username: null,
      disabled: null,
      emailadress: null,
      lastname: null,
      firstname: null,
      address: null,
      city: null,
      country: null,
      code: null,
      aboutme:
        "Soy instructor ",
    };
  },
  mounted() {
    this.get_instructor()
  },
  methods: {
    get_instructor() {
      const token = getAuthToken();
      const instructor_id = this.$route.params.id;
      axios.get(`https://ainstructores.adventistasumn.org/api/v1/instructores/${instructor_id}/edit`, {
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

    update_instructor() {
      const token = getAuthToken();
      const instructor_id = this.$route.params.id;

      const data = {

        // "nombre": "Joel ",
        // "a_paterno": "Cornelio",
        // "a_materno": "Cornelio",
        // "role": "1",
        // "usuario": "10093",
        email: this.instructor.email,
        celular: this.instructor.celular,
        // "es_administrador": null,
        // "es_departamental": null,
        // "sexo": "masculino",
        // "fechaNacimiento": "1976-08-21",
        direccion: this.instructor.direccion,
        colonia: this.instructor.colonia,
        cpostal: 64064,
        // "i_matricula": "",
        // "status": 1,
        // "created_at": null
      }
      console.log(`Direccion: ${data.colonia}`);
      axios.put(`https://ainstructores.adventistasumn.org/api/v1/instructores/${instructor_id}`, data, {
        headers: {
          Authorization: `Bearer ${token}`,
          //'Content-Type': 'multipart/form-data',
          //'Content-Type': 'application/json',
        },
      })
        .then((response) => {
          const texto_res = response.data.msg;
          this.mostrarSnackbar2(texto_res);
          this.get_instructor();
          EventBus.$emit('recargar-card');
        })
        .catch((err) => {
          const texto_res = err.response.data.msg;
          console.log(texto_res);
          const texto = 'Error al actualizar el Instructor'
          this.mostrarSnackbar2(texto);



        })

    },

    mostrarSnackbar(message) {
      this.snackbarMessage = message;
      this.snackbar = true;
      this.timeout = 2000;
    },
    mostrarSnackbar2(message) {
      this.snackbarMessage = message;
      this.snackbar_instructor = true;
      this.timeout = 2500;
    },
    back(){
      const role = getUserRole();
          switch(role){
                case "1":
                  this.$router.push('/inicio/discipulos');
                break;
                case "2":
                  this.$router.push('/inicio/instructores_distrito');
                break;
                case "3":
                  this.$router.push('/inicio/instructores_asociacion');
                break;
                case "4":
                  this.$router.push('/inicio/instructores_union');
                break;
            }
    }
    

  }
};
</script>
<style></style>