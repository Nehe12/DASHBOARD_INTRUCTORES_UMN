<template>
  
    <v-app>
      <v-progress-linear
        v-if="isLoggingIn"
        color="accent"
        indeterminate
      ></v-progress-linear>
      <v-snackbar v-model="snackbar" :timeout="timeout" :color="snackbarColor" absolute centered right shaped top>
        {{ snackbarMessage }}
        <v-btn @click="snackbar = false" icon> </v-btn>
      </v-snackbar>
      <v-content class="logins">
       
          <v-row aling="center" justify="center" class="logins">
            <v-col cols="10" sm="6" md="6">
              <v-card class="elevation-10">
                <v-window>
                  <v-window-item>
                    <v-row>
                      <v-col cols="10" md="8">
                        <v-card-text class="mt-12">
                          <h1 class="text-center display-2 text--acent-3 h1">
                            Iniciar Sesión
                          </h1>
                          
                          <h4 class="text-center mlt-4">
                            Ingrese su usuario y Contraseña
                          </h4>
                          <v-form v-on:submit.prevent>
                            <v-text-field
                              label="Usuario"
                              type="text"
                              v-model="usuario"
                              name="usuario"
                              color=" accent-3"
                              :rules="usuarioRules"
                            />
                           
                            <v-text-field 
                              id="password"
                              label="Contraseña"
                              name="password"
                              v-model="password"
                              prepend-icon=""
                              type="password"
                              color=" accent-3"
                              :rules="passRules"
                            />
                            <div class="text-center mt-3">
                              <v-btn
                              class="next-stp"
                                type="submit"
                                :disabled="!isStep1Complete()"
                                color=" accent-3 btn-color"
                                dark
                                @click="submitForm()" 
                                >INICIAR SESIÓN</v-btn
                              >
                            </div>
                          </v-form>
                          
                        </v-card-text>
                      </v-col>
                      <v-col cols="12" md="4" class="accent-3 sidebar">
                        <v-card-text class="white--text mt-12">
                        </v-card-text>
                      </v-col>
                    </v-row>
                  </v-window-item>
                  <!-- <v-window-item> </v-window-item> -->
                </v-window>
              </v-card>
            </v-col>
          </v-row>
          
      </v-content>
      <template>
    
        <div class="text-center">
            <!-- <v-btn
              color="indigo"
              @click="snackbar1 = true"
            >
              Open Snackbar
            </v-btn> -->

            <v-snackbar
              v-model="snackbar1"
              :timeout="timeout1"
              vertical
            >
              <div class="text-subtitle-1 pb-2">!IMPORTANTE¡</div>

              <p>Si no puedes iniciar sesión comunicate con tu pastor </p>

              <template v-slot:actions>
                <v-btn
                  color="red"
                  variant="text"
                  @click="snackbar1 = false"
                >
                  Close
                </v-btn>
              </template>
            </v-snackbar>
        </div>
      </template>
    </v-app>
  </template>
  
  <script>
  import axios from "axios";
  import {setAuthToken,setUserRole,setIdCampo,setIdDistrito} from '@/utils/auth';
  export default {
    name: "LoginView",
    data() {
      return {
        message:'',

        snackbar: false,
        snackbarMessage: '',
        snackbarColor: 'error',
        timeout: '',

        snackbar1:false,
        timeout1:'',

        usuario: "",
        password: "",
        role:'',
        token:'',
        id_campo:'',
        id_distrito:'',
        isLoggingIn: false,
        passRules: [
          (v) => !!v || "La contraseña es requerida",
          (v) =>
            (v && v.length <= 30) ||
            "La contraseña debe tener máximo 30 caracteres",
        ],
        usuarioRules: [
          (v) => !!v || "El usuario es requerida",
          (v) =>
            (v && v.length <= 30) ||
            "El nombre debe tener máximo 30 caracteres",
        ]
      };
    },
    mounted() {},
    methods: {
      mostrarSnackbar(message) {
        this.snackbarMessage = message;
        this.snackbar = true; 
        this.timeout=4600;
      },

      mostrarSnackbar2() {
        this.snackbar1 = true; 
        this.timeout1=5600;
      },

      isStep1Complete() {
        return this.usuario && this.password ;
      },
      // Enviar datos al formulario
      submitForm() {
        this.isLoggingIn=true;
        this.login();
      },
      // Obtener datos del formulario
       login() {
        const formData = new FormData();
        formData.append("usuario",this.usuario);
        formData.append("password", this.password);
        axios.post("https://ainstructores.adventistasumn.org/api/login", formData)
          .then((res) => {
            this.token = res.data.token;
            this.message = res.data.message;
            this.role = res.data.role;
            this.id_campo = res.data.id_campo;
            this.id_distrito = res.data.id_distrito;
            setAuthToken(this.token);
            setUserRole(this.role);
            setIdCampo(this.id_campo);
            setIdDistrito(this.id_distrito)
            this.$router.push('/inicio');
            /*switch(this.role){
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
            }*/
            
          })
        
          .catch((error) => {
            if (error.response && error.response.data && error.response.data.message) {
                const errorMessage = error.response.data.message;
                
                // Aquí puedes mostrar el mensaje de error en un Snackbar o cualquier otro componente de notificación
                this.mostrarSnackbar(errorMessage);
                this.mostrarSnackbar2();
              } else {
                console.error("Error desconocido:", error);
              }
          })
          .finally(()=>{
            this.isLoggingIn=false;
          })
      },
    },
  };
  </script>
  <style>
  :root {
    --Marine-blue: hsl(213, 96%, 18%);
    --Purplish-blue: hsl(243, 100%, 62%);
    --Pastel-blue: hsl(228, 100%, 84%);
    --Light-blue: hsl(206, 94%, 87%);
    --Strawberry-red: hsl(354, 84%, 57%);
  
    --Cool-gray: hsl(231, 11%, 63%);
    --Light-gray: hsl(229, 24%, 87%);
    --Magnolia: hsl(217, 100%, 97%);
    --Alabaster: hsl(231, 100%, 99%);
    --White: hsl(0, 0%, 100%);
  }
  * {
    box-sizing: border-box;
    font-family: "Ubuntu", sans-serif;
    padding: 0;
    margin: 0;
  }
  .row {
    display: flex;
    flex-wrap: wrap;
    flex: 1 1 auto;
    margin: 5px;
  }
  .col-12 {
    border-radius: 1rem;
  }
  h4 {
    padding-top: 1rem;
  }
  @media (max-width: 960px){
    .sidebar{
      display:none;
      /* flex-direction: row;
      position: fixed;
      padding:-5rem;
      margin : 0 auto; */
    }
  }
  .sidebar {
    background-image: url("../assets/images/imagenpral.png");
    background-repeat: no-repeat;
  }
  .v-application .teal--text {
    color: #02295a !important;
    caret-color: #02295a !important;
    background-color: #02295a !important;
    border-color: #02295a !important;
  }
  /*.btn-color {
    background-color: #02295a !important;
  }*/
  .next-stp {
    margin-top: 2rem !important;
    margin-bottom: 2rem !important;
    margin-left: 1rem !important;
    border: none !important;
    padding: 1rem 2rem !important;
    border-radius: 7px !important;
    background-color: #02295a !important;
    color: white !important;
    cursor: pointer !important;
  }
  .logins {
    margin-top: 2rem;
}
  </style>