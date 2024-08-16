<template>
    <div class="spacer">
      <form>
        <md-card>
          <md-card-header :data-background-color="dataBackgroundColor">
            <h4 class="title">Editar Perfil del Instructor {{ instructor.nombre }}</h4>
            <p class="category">Complete los datos del perfil</p>
          </md-card-header>
    
          <md-card-content>
            <v-snackbar v-model="snackbar_instructor" :timeout="timeout" color="blue darken-4" absolute centered right top shaped>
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
                  <label>Nombre de usuario</label>
                  <md-input v-model="instructor.nombre" disabled type="text"></md-input>
                </md-field>
              </div>
              <div class="md-layout-item md-small-size-100 md-size-33">
                <md-field>
                  <label>Dirección de correo</label>
                  <md-input v-model="instructor.email" type="email"></md-input>
                </md-field>
              </div>
              <div class="md-layout-item md-small-size-100 md-size-50">
                <md-field>
                  <label>Apellido Paterno</label>
                  <md-input v-model="instructor.a_paterno" disabled type="text"></md-input>
                </md-field>
              </div>
              <div class="md-layout-item md-small-size-100 md-size-50">
                <md-field>
                  <label>Apellido Materno</label>
                  <md-input v-model="instructor.a_materno"  type="text"></md-input>
                </md-field>
              </div>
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
              <div class="md-layout-item md-small-size-100 md-size-33">
                <md-field>
                  <label>Celular</label>
                  <md-input v-model="instructor.celular" type="tel"></md-input>
                </md-field>
              </div>
              <div class="md-layout-item md-small-size-100 md-size-33">
                <md-field>
                  <label>Codigo Postal</label>
                  <md-input v-model="instructor.cpostal" type="number"></md-input>
                </md-field>
              </div>
              <!-- <div class="md-layout-item md-size-100">
                <md-field maxlength="5">
                  <label>About Me</label>
                  <md-textarea v-model="aboutme"></md-textarea>
                </md-field>
              </div> -->
              <div class="md-layout-item md-size-100 text-right">
                <md-button @click="back()" class="md-raised md-success">Atras</md-button>
                <md-button @click="update_instructor()" class="md-raised md-success">Actualizar Perfil</md-button>
              </div>
              <div class="md-layout-item md-size-100 text-right">
                
              </div>
            </div>
            <v-row class="justify-end">
            <v-switch v-model="showDiscipulos" label="Mostrar Discípulos" color="green"></v-switch>
          </v-row>
          </md-card-content>
        </md-card>
      </form>
      <v-card v-if="showDiscipulos" >
          <!-- <v-text-field v-model="search" append-icon="mdi-magnify" label="Search" filled rounded dense
            :cols="9"></v-text-field>
          <v-data-table :headers="headerDiscipulos" :items="discipulos" :search="search" :dense="false" :elevation="0"
            hide-default-footer>
            <template v-slot:[`item.acciones`]="{ item }">
              <v-icon small color="blue" class="mr-2" @click="editItem(item)">
                mdi-pencil
              </v-icon>
              <v-icon small color="red" @click="deleteItem(item)">
                mdi-delete
              </v-icon>
              <p>{{ item.id_discipulo }}</p>
            </template>
          </v-data-table> -->
          <v-snackbar v-model="snackbar" :timeout="timeout" color="success" absolute centered right top shaped>
        {{ snackbarMessage }}
        <v-btn @click="snackbar = false" icon> </v-btn>
      </v-snackbar>
          <v-data-table :headers="headerDiscipulos" :items="discipulos" :search="search" sort-by="d_nombre" class="elevation-1"
        :loading="dataLoading">
        <v-progress-circular indeterminate color="primary" size="32"></v-progress-circular>
        <template v-slot:top>
          <v-col cols="10" sm="8" md="4">
            <v-text-field v-model="search" append-icon="mdi-magnify" label="Search" filled rounded dense
              :cols="9"></v-text-field>
          </v-col>

          <v-toolbar flat>
            <v-toolbar-title>Discipulos</v-toolbar-title>
            <v-divider class="mx-4" inset vertical></v-divider>
            <v-spacer></v-spacer>
            <v-dialog v-model="dialog" fullscreen>
              <template v-slot:activator="{ on, attrs }">
                <v-btn dark class="mb-2 btn" v-bind="attrs" v-on="on">
                  Nuevo Discipulo
                </v-btn>
              </template>
              <v-card>
                <v-card-title class="dialog-header header-background">
                  <v-btn color="white" icon @click="dialog = false">
                    <v-icon color="red"> mdi-close</v-icon>
                  </v-btn>
                  <span class="text-h5">{{ formTitle }}</span>
                </v-card-title>

                <v-card-text>
                  <v-container>
                    <v-row>
                      <v-col cols="12" sm="6" md="4">
                        <v-text-field v-model="editedDiscipulo.d_nombre" label="Nombre" dense outlined class="mr-2"
                          :rules="d_nombreRules" maxlength="30"></v-text-field>
                      </v-col>
                      <v-col cols="12" sm="6" md="4">
                        <v-text-field v-model="editedDiscipulo.d_apellidoPaterno" label="Apellido Paterno" dense outlined
                          class="mr-2" :rules="d_apellidoPRules" maxlength="30"></v-text-field>
                      </v-col>
                      <v-col cols="12" sm="6" md="4">
                        <v-text-field v-model="editedDiscipulo.d_apellidoMaterno" label="Apellido Materno" dense outlined
                          class="mr-2" maxlength="30"></v-text-field>
                      </v-col>
                      <v-col cols="12" sm="6" md="4">
                        <v-text-field v-model="editedDiscipulo.d_email" label="Email" dense outlined class="mr-2"
                          :rules="d_emailRules" maxlength="30"></v-text-field>
                      </v-col>
                      <v-col cols="12" sm="6" md="4">
                        <v-text-field v-model="editedDiscipulo.d_phone" label="Telefono" dense outlined class="mr-2"
                          :rules="d_phoneRules" maxlength="20"></v-text-field>
                      </v-col>
                      <v-col cols="12" sm="6" md="4">
                        <v-select v-model="editedDiscipulo.d_sexo" :items="editedDiscipulo.sexo_d" label="Sexo" dense
                          outlined class="mr-2"></v-select>
                        <div>
                          Sexo Seleccionado: {{ editedDiscipulo.d_sexo }}
                        </div>
                      </v-col>
                      <v-col cols="12" sm="6" md="4">
                        <v-text-field v-model="editedDiscipulo.d_direccion" label="Direccion" dense outlined class="mr-2"
                          :rules="d_direccionRules" maxlength="50"></v-text-field>
                      </v-col>

                      <v-col cols="12" sm="6" md="4">
                        <v-menu ref="menu2" v-model="menu2" :close-on-content-click="false"
                          :return-value.sync="editedDiscipulo.d_fechaNacimiento" transition="scale-transition" offset-y
                          min-width="auto" dense outlined class="mr-2">
                          <template v-slot:activator="{ on, attrs }">
                            <label>Fecha de Nacimiento</label>
                            <v-text-field v-model="editedDiscipulo.d_fechaNacimiento" prepend-icon="mdi-calendar" readonly
                              v-bind="attrs" v-on="on"></v-text-field>
                          </template>
                          <v-date-picker v-model="editedDiscipulo.d_fechaNacimiento" no-title scrollable>
                            <v-spacer></v-spacer>
                            <v-btn text color="primary" @click="menu2 = false">
                              Cancel
                            </v-btn>
                            <v-btn text color="primary" @click="$refs.menu2.save(editedDiscipulo.d_fechaNacimiento)">
                              OK
                            </v-btn>
                          </v-date-picker>
                        </v-menu>
                      </v-col>

                      <v-col cols="12" sm="6" md="4">
                        <v-switch v-model="editedDiscipulo.status" label="Estatus"></v-switch>
                      </v-col>

                      <v-col cols="12" sm="6" md="4">
                        <v-file-input v-model="editedDiscipulo.imagen_1" label="Evidencia 1" name="imagen_1"
                          accept="image/*" dense outlined class="mr-2"></v-file-input>

                      </v-col>
                      <v-col cols="12" sm="6" md="4">
                        <v-file-input v-model="editedDiscipulo.imagen_2" label="Evidencia 2" name="imagen_2"
                          accept="image/*" dense outlined class="mr-2"></v-file-input>

                      </v-col>
                      <v-col cols="12" sm="6" md="4">
                        <v-file-input v-model="editedDiscipulo.imagen_3" label="Evidencia 3" name="imagen_3"
                          accept="image/*" dense outlined class="mr-2"></v-file-input>
                      </v-col>
                      <v-row>
                        <v-col xs="3" lg="3" xl="3">
                          <p>Evidencia 1</p>
                          <v-img :src="imagen_1Url" width="150px" height="150px"></v-img>
                        </v-col>
                        <v-col xs="3" lg="3" xl="3">
                          <p>Evidencia 2</p>
                          <v-img :src="imagen_2Url" width="150px" height="150px"></v-img>
                        </v-col>
                        <v-col xs="3" lg="3" xl="3">
                          <p>Evidencia 3</p>
                          <v-img :src="imagen_3Url" width="150px" height="150px"></v-img>
                        </v-col>
                      </v-row>
                    </v-row>
                  </v-container>
                </v-card-text>

                <v-card-actions>
                  <v-spacer></v-spacer>
                  <v-btn class="btn" text @click="close">
                    Cancel
                  </v-btn>
                  <v-btn class="btn" @click="save" type="submit" :disabled="!formCompletet()">
                    Guardar
                  </v-btn>
                </v-card-actions>
              </v-card>
            </v-dialog>
            <v-dialog v-model="dialogDelete" max-width="500px">
              <v-card>
                <v-card-title class="text-h5">Are you sure you want to delete this item?</v-card-title>
                <v-card-actions>
                  <v-spacer></v-spacer>
                  <v-btn class="btn" text @click="closeDelete">Cancel</v-btn>
                  <v-btn class="btn" text @click="deleteItemConfirm">OK</v-btn>
                  <v-spacer></v-spacer>
                </v-card-actions>
              </v-card>
            </v-dialog>
          </v-toolbar>
        </template>
        <template v-slot:[`item.imagenes`]="{ item }">

          <v-icon v-if="item.imagen_1" color="success">mdi-check</v-icon>
          <v-icon v-if="item.imagen_2" color="success">mdi-check</v-icon>
          <v-icon v-if="item.imagen_3" color="success">mdi-check</v-icon>
          <v-icon v-if="item.imagen_1 && item.imagen_2 && item.imagen_3" color="error">mdi-flag</v-icon>
        </template>

        <template v-slot:[`item.acciones`]="{ item }">
          <v-icon small color="blue" class="mr-2" @click="editItem(item)">
            mdi-pencil
          </v-icon>
          <v-icon small color="red" @click="deleteItem(item)">
            mdi-delete
          </v-icon>
        </template>
        
      </v-data-table>
          
      </v-card>
    </div>
  </template>
  <script>
  import { getAuthToken,getUserRole } from "@/utils/auth";
  import axios from 'axios';
  export default {
    
    name: "InstructorDetails",
    props: {
      dataBackgroundColor: {
        type: String,
        default: "green",
      },
    },
    data() {
      return {
        instructor:[],
        headerDiscipulos: [
        // { text: 'ID', value: 'id_discipulo', sortable: false },
        { text: "Nombre", align: "start", sortable: false, value: 'd_nombre' },
        { text: "Apellido Paterno", value: 'd_apellidoPaterno' },
        { text: "Apellido Materno", value: 'd_apellidoMaterno' },
        { text: "Fecha de Nacimiento", value: 'd_fechaNacimiento' },
        { text: "Telefono", value: 'd_phone' },
        { text: 'Acciones', value: 'acciones', sortable: false },
        { text: 'Evidencias', value: 'evidencias', sortable: false },
        ],
        search: '',

        snackbar: false,
        snackbarMessage: '',
        timeout: -1,
        snackbar_instructor:false,
        
        dialog: false,
        dialogDelete: false,
        maxLength: 20,
        dataLoading: false,
        menu2: false,
        editModalOpen: false,
        showModal: false,
        showDiscipulos: false,
        discipulos: [],
        

        editedIndex: -1,
        editedDiscipulo: {
        id_discipulo: '',
        d_nombre: '',
        d_apellidoPaterno: '',
        d_apellidoMaterno: '',
        d_email: '',
        d_phone: '',
        d_matricula: '',
        d_direccion: '',
        d_edad: '',
        sexo_d: ['Masculino', 'Femenino'],
        d_sexo: null,
        d_fechaNacimiento: (new Date(Date.now() - (new Date()).getTimezoneOffset() * 60000)).toISOString().substr(0, 10),
        id_instructor: '',
        imagen_1: '',
        imagen_2: '',
        imagen_3: '',
        status: false,

        },
        defaultDiscipulo: {
        id_discipulo: '',
        d_nombre: '',
        d_apellidoPaterno: '',
        d_apellidoMaterno: '',
        d_email: '',
        d_phone: '',
        d_matricula: '',
        d_direccion: '',
        d_edad: '',
        sexo_d: ['Masculino', 'Femenino'],
        d_sexo: null,
        d_fechaNacimiento: (new Date(Date.now() - (new Date()).getTimezoneOffset() * 60000)).toISOString().substr(0, 10),
        id_instructor: '',
        imagen_1: '',
        imagen_2: '',
        imagen_3: '',
        status: false,
        },
        d_phoneRules: [
        v => !!v || 'El telefono es requerido',
        v => (v && v.length <= 20) || 'El telefono debe tener máximo 10 caracteres',
        ],

        d_nombreRules: [
        v => !!v || 'El nombre es requerido',
        v => (v && v.length <= 30) || 'El nombre debe tener máximo 30 caracteres',
        ],
        d_apellidoPRules: [
        v => !!v || 'El apellido paterno es requerido',
        v => (v && v.length <= 30) || 'El apellido debe tener máximo 30 caracteres',
        ],

        d_direccionRules: [
        v => !!v || 'La dirección es requerida',
        v => (v && v.length <= 50) || 'La direccion  debe tener máximo 50 caracteres',
        ],

        d_emailRules: [
        v => !!v || 'El correo electrónico es requerido',
        v => /.+@.+\..+/.test(v) || 'El correo electrónico debe ser válido',
        ],
        d_sexoRules: [
        [v => !!v || 'Debes seleccionar un campo']
        ],


        disabled: null,
        /*username: null,
        emailadress: null,
        lastname: null,
        firstname: null,
        address: null,
        city: null,
        country: null,
        code: null,
        showDiscipulos: false,
        aboutme:
          "Lamborghini Mercy, Your chick she so thirsty, I'm in that two seat Lambo.",*/
      };
      
    },
    mounted(){
        this.get_instructor();
    },
    watch: {
        showDiscipulos: 'toggleDiscipulos',

    },
    computed: {
        formTitle() {
        return this.editedIndex === -1 ? 'Nuevo Discipulo' : 'Editar Discipulo'
        },
        imagen_1Url() {
          return this.editedDiscipulo.imagen_1 ? `data:image/png;base64, ${this.editedDiscipulo.imagen_1}` : '';
        },
        imagen_2Url() {
          return this.editedDiscipulo.imagen_2 ? `data:image/png;base64, ${this.editedDiscipulo.imagen_2}` : '';
        },
        imagen_3Url() {
          return this.editedDiscipulo.imagen_3 ? `data:image/png;base64, ${this.editedDiscipulo.imagen_3}` : '';
        }
        
    },
    methods:{
        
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
        formCompletet() {
          return this.editedDiscipulo.d_phone && this.editedDiscipulo.d_nombre && this.editedDiscipulo.d_apellidoPaterno
              && this.editedDiscipulo.d_direccion && this.editedDiscipulo.d_fechaNacimiento;
          },
        
        
        closeModal() {
        this.showModal = false;
        this.showDiscipulos = false;
        this.id = null;
        this.discipulos = [];
        },

        toggleDiscipulos() {
            const token = getAuthToken();
            if (this.showDiscipulos) {
                const instructor_id = this.$route.params.id;
                axios.get(`https://ainstructores.adventistasumn.org/api/v1/discipulos/${instructor_id}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                })
                .then((response) => {
                    console.log(response.data);
                    this.discipulos = response.data.discipulo;
                })
                .catch((error) => {
                    console.log(error);
                })

            } else {
                this.discipulos = [];
            }
        },

        altaDiscipulo(data) {
          console.log(data);
          const token = getAuthToken();
          axios.post('https://ainstructores.adventistasumn.org/api/v1/discipulos', data, {
              headers: {
              Authorization: `Bearer ${token}`,
              'Content-Type': 'multipart/form-data',
              },
          })
              .then((response) => {
              // this.getDiscipulos();
              this.toggleDiscipulos()
              const res = response.data.msg;
              this.mostrarSnackbar(res);
              })
              .catch((err) => {
              const error = err;
              console.log(error);
              })
          },
        updateDiscipulo(data) {
          console.log(data);
          const token = getAuthToken();
          axios.put(`https://ainstructores.adventistasumn.org/api/v1/discipulos/${this.editedDiscipulo.id_discipulo}`, data, {
              headers: {
              Authorization: `Bearer ${token}`,
              //'Content-Type': 'multipart/form-data',
              'Content-Type': 'application/json',
              },
          })
              .then((response) => {
              this.toggleDiscipulos();
              const texto = response.data.msg;
              this.mostrarSnackbar(texto);
              })
              .catch((err) => {
              console.log(err);
              })
          },
        deleteDiscipulo(datoDelete) {
          const token = getAuthToken();
          axios.delete(`https://ainstructores.adventistasumn.org/api/v1/discipulos/${this.editedDiscipulo.id_discipulo}`, {
              headers: {
              Authorization: `Bearer ${token}`,
              },
          }, datoDelete)
              .then((response) => {
              this.toggleDiscipulos();
              let res = response.data.msg;
              this.mostrarSnackbar(res);
              })
              .catch((err) => {
              this.getDiscipulos();
              console.log(err);
              })
          },
        editItem(item) {
          this.editedIndex = this.discipulos.indexOf(item)
          this.editedDiscipulo = Object.assign({}, item)
          this.dialog = true
          },

        deleteItem(item) {
          this.editedIndex = this.discipulos.indexOf(item)
          this.editedDiscipulo = Object.assign({}, item)
          this.dialogDelete = true
          },

        deleteItemConfirm() {
        const delet = this.discipulos.splice(this.editedIndex, 1)
        this.deleteDiscipulo(delet);
        this.closeDelete()
        },

        close() {
        this.dialog = false
        this.$nextTick(() => {
            this.editedDiscipulo = Object.assign({}, this.defaultDiscipulo)
            this.editedIndex = -1
        })
        },

        closeDelete() {
        this.dialogDelete = false
        this.$nextTick(() => {
            this.editedDiscipulo = Object.assign({}, this.defaultDiscipulo)
            this.editedIndex = -1
        })
        },
        save() {
        if (this.editedIndex > -1) {
            const data = Object.assign(this.discipulos[this.editedIndex], this.editedDiscipulo)
            
            
            this.updateDiscipulo(data);
        } else {
            const formData = new FormData();
            formData.append('d_nombre', this.editedDiscipulo.d_nombre);
            formData.append('d_apellidoPaterno', this.editedDiscipulo.d_apellidoPaterno);
            formData.append('d_apellidoMaterno', this.editedDiscipulo.d_apellidoMaterno);
            formData.append('d_email', this.editedDiscipulo.d_email);
            formData.append('d_phone', this.editedDiscipulo.d_phone);
            formData.append('d_colonia', this.editedDiscipulo.d_colonia);
            formData.append('d_cpostal', this.editedDiscipulo.d_cpostal);
            formData.append('d_direccion', this.editedDiscipulo.d_direccion);
            formData.append('d_sexo', this.editedDiscipulo.d_sexo);
            formData.append('d_fechaNacimiento', this.editedDiscipulo.d_fechaNacimiento);
            formData.append('d_edad', this.editedDiscipulo.d_edad);
            formData.append('status', this.editedDiscipulo.status ? 1 : 0);
            formData.append('id_instructor',this.id = this.instructor.id_usuario);
            /*formData.append('imagen_1', this.editedDiscipulo.imagen_1);
            formData.append('imagen_2', this.editedDiscipulo.imagen_2);
            formData.append('imagen_3', this.editedDiscipulo.imagen_3);*/
            this.altaDiscipulo(formData);
        }
        this.close()
        },

        update_instructor(){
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
              console.log(this.texto_res);
              this.mostrarSnackbar2(texto_res);
              this.get_instructor();
              })
              .catch((err) => {
              console.log(err);
              })
          // const texto = "response.data.msg";
          //     this.mostrarSnackbar(texto);
          //     console.log(texto);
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
<style>
  .spacer{
    /* padding: 3.5rem 0rem 0rem ; */
      padding-top: 3.5rem;
    }
    .header-background {
      background-image: url('@/assets/images/orando.jpg');
      
      background-size: cover;
      color: white;
    }
</style>
  