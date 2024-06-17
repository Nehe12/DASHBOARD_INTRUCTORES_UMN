<template>
  <!-- @before-leave="onModalClose" -->
  <!-- @click="handleClickOutside" -->
  <v-dialog v-model="showModal" fullscreen>
    <v-card>
      <v-card-title class=" header-dialog header-background mb-5">
        <v-btn color="white" icon @click="closeModal()">
          <v-icon color="red"> mdi-close</v-icon>
        </v-btn>
        <span>Detalles del Instructor</span>
      </v-card-title>
      <v-card-text v-if="instructor" class="text-center">
        <v-row>
          <v-row>
            <v-col cols="6" sm="6" md="4" class="mb-0">
              <label class="text_p">Nombre:</label>
              <p>{{ instructor.nombre }}</p>
            </v-col>
            <v-col cols="6" sm="6" md="4" class="mb-0">
              <label class="text_p">Apellido Paterno:</label>
              <p>{{ instructor.a_paterno }}</p>
            </v-col>
            <v-col cols="6" sm="6" md="4" class="my-0">
              <label class="text_p">Matrícula:</label>
              <p>{{ instructor.i_matricula }}</p>
            </v-col>
            <v-col cols="6" sm="6" md="4" class="my-0">
              <label class="text_p">Apellido Materno:</label>
              <p>{{ instructor.a_materno }}</p>
            </v-col>
            <v-col cols="6" sm="6" md="4" class="my-0">
              <label class="text_p">Email:</label>
              <p>{{ instructor.email }}</p>
            </v-col>
            <v-col cols="6" sm="6" md="4" class="my-0">
              <label class="text_p">Colonia:</label>
              <p>{{ instructor.colonia }}</p>
            </v-col>
            <v-col cols="6" sm="6" md="4" class="my-0">
              <label class="text_p">Dirección:</label>
              <p>{{ instructor.direccion }}</p>
            </v-col>
            <v-col cols="6" sm="6" md="4" class="my-0">
              <label class="text_p">Fecha de Nacimiento:</label>
              <p>{{ instructor.fechaNacimiento }}</p>
            </v-col>
          </v-row>


        </v-row>

        <v-row class="justify-end">
          <v-switch v-model="showDiscipulos" label="Mostrar Discípulos" color="green"></v-switch>
        </v-row>
      </v-card-text>

      <v-card v-if="showDiscipulos" class="datatable-card">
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
        </v-data-table> --><v-snackbar v-model="snackbar" :timeout="timeout" color="success" absolute centered right top shaped>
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
      <!-- <template v-slot:[`item.imagenes`]="{ item }">

        <v-icon v-if="item.imagen_1" color="success">mdi-check</v-icon>
        <v-icon v-if="item.imagen_2" color="success">mdi-check</v-icon>
        <v-icon v-if="item.imagen_3" color="success">mdi-check</v-icon>
        <v-icon v-if="item.imagen_1 && item.imagen_2 && item.imagen_3" color="error">mdi-flag</v-icon>
      </template> -->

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

      <v-card-actions class="justify-end">
        <v-btn color="green" @click="closeModal">Cerrar</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
import axios from "axios";
import { getAuthToken } from "@/utils/auth";
export default {
  name: 'DetallesInstructores',
  props: {
    instructor: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      headerDiscipulos: [
        // { text: 'ID', value: 'id_discipulo', sortable: false },
        { text: "Nombre", align: "start", sortable: false, value: 'd_nombre' },
        { text: "Apellido Paterno", value: 'd_apellidoPaterno' },
        { text: "Apellido Materno", value: 'd_apellidoMaterno' },
        { text: "Fecha de Nacimiento", value: 'd_fechaNacimiento' },
        { text: "Telefono", value: 'd_phone' },
        { text: 'Acciones', value: 'acciones', sortable: false },
      ],
      search: '',
      snackbar: false,
      snackbarMessage: '',
      timeout: -1,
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
    };
  },
  // created(){
  //   // this.datos();
  // },
  computed: {
    formTitle() {
      return this.editedIndex === -1 ? 'Nuevo Discipulo' : 'Editar Discipulo'
    },
    
  },
  methods: {
    mostrarSnackbar(message) {
      this.snackbarMessage = message;
      this.snackbar = true;
      this.timeout = 2000;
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
        this.id = this.instructor.id_usuario;
        axios.get(`https://ainstructores.adventistasumn.org/api/v1/discipulos/${this.id}`, {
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
    /*cambiarEstado() {
      //  console.log(status);
      // this.instructor.id_usuario;
      this.id = this.instructor.id_usuario;
      const token = getAuthToken();
      const formdata = new FormData();
      formdata.append('status', this.status ? 1 : 0);
      axios.put(`https://ainstructores.adventistasumn.org/apiinstructoresumn/public/api/v1/changeStatus/${this.id}`, formdata, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      })
        .then((response) => {
          // let res = response.data.message;
          this.closeModal();
          // this.datos();
          // this.status = '';
          // this.getInstructores();
          // this.mostrarSnackbar(res);
          console.log(response);

        })
        .catch((error) => {
          console.log(error);
        })
    },*/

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
  },
  watch: {
    showDiscipulos: 'toggleDiscipulos',

  },
};
</script>
<style>
/* .custom-datatable {
  font-size: 14px; 
  line-height: 1.5;
  padding: 10px; 
} */
.header-dialog {
  position: sticky;
  top: 0;
  z-index: 1;

}

.header-background {
  background: rgb(0, 0, 0, 0.3) url('@/assets/images/orando.jpg');
  background-size: cover;
  color: white;
}

.datatable-card {
  max-width: 95%;
  margin: 0 auto;
}

.text_p {
  color: black;
}
</style>