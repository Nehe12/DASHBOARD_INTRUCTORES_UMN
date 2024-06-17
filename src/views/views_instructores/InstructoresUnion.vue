<template>
  <v-app>
    
      <v-snackbar v-model="snackbar" :timeout="timeout" color="success" absolute centered right shaped>
        {{ snackbarMessage }}
        <v-btn @click="snackbar = false" icon> </v-btn>
      </v-snackbar>
      <!-- Filtros -->
      <v-row>
        <v-col cols="12" md="4">
          <!-- Contenido para dispositivos medianos y grandes -->
          <v-row>
            <v-col cols="9">
              <v-select v-model="id_campo" :items="campos" item-value="id_campo" item-text="nombre" label="Campo" dense
                outlined :color="id_campo ? 'primary' : 'error'"></v-select>
            </v-col>
            <v-col cols="3">
              <v-btn @click="quitarFiltro('id_campo')" icon>
                <v-icon :color="id_campo ? 'error' : 'success'">mdi-close</v-icon>
              </v-btn>
            </v-col>
          </v-row>
        </v-col>
        <v-col cols="12" md="4">
          <!-- Contenido para dispositivos medianos y grandes -->
          <v-row>
            <v-col cols="9">
              <v-select v-model="id_distrito" :items="distritos" item-text="nombre" item-value="id_distrito"
                label="Distrito" dense outlined :color="id_distrito ? 'primary' : 'error'"></v-select>
            </v-col>
            <v-col cols="3">
              <v-btn @click="quitarFiltro('id_distrito')" icon>
                <v-icon :color="id_distrito ? 'error' : 'success'">mdi-close</v-icon>
              </v-btn>
            </v-col>
          </v-row>
        </v-col>
        <v-col cols="12" md="4">
          <!-- Contenido para dispositivos medianos y grandes -->
          <v-row>
            <v-col cols="9">
              <v-select v-model="id_iglesia" :items="iglesias" item-value="id_iglesia" item-text="nombre"
                label="Iglesia" dense outlined :color="id_iglesia ? 'primary' : 'error'"></v-select>
            </v-col>
            <v-col cols="3">
              <v-btn @click="quitarFiltro('id_iglesia')" icon>
                <v-icon :color="id_iglesia ? 'error' : 'success'">mdi-close</v-icon>
              </v-btn>
            </v-col>
          </v-row>
        </v-col>
        <v-col cols="12" md="3" lg="2">
          <v-btn @click="reset" color="primary">Quitar los Filtros</v-btn>
        </v-col>
        <v-col cols="12" sm="4" md="4" lg="3" xl="2">
          <v-btn color="green">Instructores: {{ total }}</v-btn>
        </v-col>
        <v-col cols="12" sm="2" md="2" lg="1" xl="1">
          <v-btn @click="getInstructores" color="primary">Recargar <v-icon>mdi-refresh</v-icon>
          </v-btn>
        </v-col>
        <v-col cols="12" >
          <v-btn @click="createInstructor()" color="primary">New Instructor <v-icon></v-icon>
          </v-btn>

        </v-col>
        <InstructoresBiblicos ref="instructoresBiblicos"></InstructoresBiblicos>
      </v-row>

      <!-- Tablas  -->
      <!-- <v-container> -->
        <v-tabs v-model="tab" background-color="transparent" color="blue">
          <v-tab key="inactivos">Instructores Activos</v-tab>
          <v-tab key="activos" style="margin-left: 20%;">Instructores Inactivos</v-tab>

          <v-tab-item key="activos">
            <v-data-table :headers="h_activos" :items="inst_activos" :loading="dataLoading" :dense="false" :search="search"
              class="custom-datatable" sort-by="nombre" :items-per-page="25" >
              <v-progress-circular indeterminate color="blue" size="32"></v-progress-circular>
              <template v-slot:top>
                <v-toolbar flat>
                  <v-toolbar-title>Instructores Activos</v-toolbar-title>
                  <v-divider
                    class="mx-2"
                    inset
                    vertical
                  ></v-divider>
                  <v-spacer></v-spacer>
                  <v-text-field v-model="search" append-icon="mdi-magnify" label="Search" filled rounded dense
                    :cols="9"></v-text-field>
                </v-toolbar>
              </template>
              <template v-slot:[`item.apellido`]="{ item }">
                {{ item.a_paterno }} {{ item.a_materno }}
              </template>
              <template v-slot:[`item.show`]="{ item }">
                <v-btn icon @click="showInstructor(item)">
                  <v-icon color="green">mdi-eye-outline</v-icon>
                </v-btn>
              </template>
            </v-data-table>
          </v-tab-item>

          <v-tab-item key="inactivos">
            <v-data-table :headers="h_inactivos" :items="inst_inactivos" :loading="dataLoading" :search="search2"
              class="custom-datatable" :items-per-page="25" sort-by="nombre">
              <v-progress-circular indeterminate color="blue" size="32"></v-progress-circular>
              <template v-slot:top>
                <v-toolbar flat>
                  <v-toolbar-title>Instructores Inactivos</v-toolbar-title>
                  <v-divider
                    class="mx-2"
                    inset
                    vertical
                  ></v-divider>
                  <v-spacer></v-spacer>
                  <!-- <v-divider></v-divider> -->
                  <v-text-field v-model="search2" append-icon="mdi-magnify" label="Search" filled rounded dense
                  ></v-text-field>
                </v-toolbar>
              </template>
              <template v-slot:[`item.apellido`]="{ item }">
                {{ item.a_paterno }} {{ item.a_materno }}
              </template>
              <template v-slot:[`item.acciones`]="{ item }">
                <v-switch class="color" v-model="item.status" :label="item.status ? 'Activo' : 'Inactivo'"
                  @change="cambiarEstado(item)" />
              </template>
            </v-data-table>
          </v-tab-item>

          
        </v-tabs>
      
      <!-- <DetallesInstructor :instructor="instructorDetails" ref="detallesInstructor"></DetallesInstructor> -->
    
  </v-app>
</template>


<script>
import axios from "axios";
import { getAuthToken } from "@/utils/auth";
// import DetallesInstructor from "@/views/views_instructores/DetallesInstructores.vue";
 import InstructoresBiblicos from '@/components/InstructoresBiblicos';
export default {
  name: "InstructoresUnion",
  components: {
    // DetallesInstructor,
     InstructoresBiblicos,
    //  InstructorDetails
  },
  data() {
    return {
      tab: null,
      search: '',
      search2: '',
      dialog: false,
      createModal: false,
      h_inactivos: [
        // { text: "ID", align: "start", sortable: false, value: "id_usuario" },
        { text: "Nombre", align: "start", sortable: false, value: "nombre" },
        { text: "Apellidos", value: "apellido" },
        { text: "Matricula", value: "i_matricula" },
        { text: "Estatus", value: "acciones", sortable: false },
      ],
      h_activos: [
        // { text: "ID", align: "start", sortable: false, value: "id_usuario" },
        { text: "Nombre", align: "start", sortable: false, value: "nombre" },
        { text: "Apellidos", value: "apellido" },
        { text: "Matricula", value: "i_matricula" },
        { text: "Accion", value: "show", sortable: false },
      ],
      inst_activos: [],
      inst_inactivos: [],

      snackbar: false,
      snackbarMessage: '',
      timeout: -1,

      total: '',
      dataLoading: false,
      //Arreglos para los selects
      campos: [],
      distritos: [],
      iglesias: [],
      id_campo: null,
      id_distrito: null,
      id_iglesia: null,
      instructorDetails: {},
    };
  },

  mounted() {
    //
    this.getAllCampos();
    this.getInstructores();
    this.dataLoading = true;
  },
  watch: {
    id_campo(newVal) {
      if (newVal !== null) {
        this.getDistritoByCampo();
        this.getInstrByCampo()
        this.dataLoading = true;
      }
    },
    id_distrito(newVal) {
      if (newVal !== null) {
        this.getIglesiasByDistrito();
        this.getInstrByDistrito();
        this.dataLoading = true;
      }
    },
    id_iglesia(newVal) {
      if (newVal !== null) {
        this.getInstrByIglesia();
        this.dataLoading = true;
      }
    }
  },
  methods: {


     createInstructor() {
       this.$refs.instructoresBiblicos.instructoresModal=true;
        
     },


    mostrarSnackbar(message) {
      this.snackbarMessage = message;
      this.snackbar = true;
      this.timeout = 2000;
    },
    getInstructores() {
      this.id_campo = null;
      this.id_distrito = null;
      this.id_iglesia = null;
      const token = getAuthToken();
      axios
        .get("https://ainstructores.adventistasumn.org/api/v1/instructores", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then((response) => {
          this.inst_activos = Object.values(response.data.instructoresActivos);
          this.inst_inactivos = Object.values(response.data.instructoresInactivos);
          this.total = response.data.totalInstructores;
          /*console.log(this.inst_activos);
          console.log(this.inst_inactivos);
          console.log(this.total);*/
        })
        .catch((error) => {
          console.log(error);
        })
        .finally(() => {
          this.dataLoading = false;
        })
    },
    getAllCampos() {
      axios.get('https://ainstructores.adventistasumn.org/api/v1/campos')
        .then(response => {
          this.campos = response.data.campos;
          // this.getIglesiasByDistrito()
          // this.getDistritoByCampo();
        })
        .catch(error => {
          console.log(error);
        })
    },
    getDistritoByCampo() {
      if (this.id_campo) {
        // const url=`https://ainstructores.adventistasumn.org/apiinstructoresumn/public/api/v1/instructores/create/?id_campo=${this.id_campo}`
        axios.get(`https://ainstructores.adventistasumn.org/api/v1/instructores/create?id_campo=${this.id_campo}`, {
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*'
          }
        })
          .then(response => {
            this.distritos = response.data.distritos;
            this.id_distrito = null;
            this.id_iglesia = null;
            //this.getIglesiasByDistrito();
          })
          .catch(error => {
            console.log(error);
          })
      }
    },
    getIglesiasByDistrito() {
      if (this.id_distrito) {
        axios.get(`https://ainstructores.adventistasumn.org/api/v1/instructores/create?id_distrito=${this.id_distrito} `)
          .then(response => {
            this.iglesias = response.data.iglesias;
            this.id_iglesia = null;
          })
          .catch(error => {
            console.log(error);
          })
      }
    },

    getInstrByCampo() {
      const token = getAuthToken();
      axios
        .get(`https://ainstructores.adventistasumn.org/api/v1/instructorByCampos?id_campo=${this.id_campo}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then((response) => {
          console.log(response);
          var tempInstActivos = Object.values(response.data.instructores_activos);
          var tempInstInactivos = Object.values(response.data.instructores_inactivos);
          var tempTotal = response.data.total;

          this.inst_activos = tempInstActivos;
          this.inst_inactivos = tempInstInactivos;
          this.total = tempTotal;
          /*console.log(this.inst_activos);
          console.log(this.inst_inactivos);
          console.log(this.total);*/
        })
        .catch((error) => {
          console.log(error);
        })
        .finally(() => {
          this.dataLoading = false;
        });
    },
    getInstrByDistrito() {
      const token = getAuthToken();
      axios
        .get(`https://ainstructores.adventistasumn.org/api/v1/instructorByDistrito?id_distrito=${this.id_distrito}`, {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        })
        .then((response) => {
          var tempInstActivos = Object.values(response.data.instructores_activos);
          var tempInstInactivos = Object.values(response.data.instructores_inactivos);
          var tempTotal = response.data.total;

          this.inst_activos = tempInstActivos;
          this.inst_inactivos = tempInstInactivos;
          this.total = tempTotal;

        })
        .catch((error) => {
          console.log(error);
        })
        .finally(() => {
          this.dataLoading = false;
        });
    },
    getInstrByIglesia() {
      const token = getAuthToken();
      axios
        .get(`https://ainstructores.adventistasumn.org/api/v1/instructorByIglesia?id_iglesia=${this.id_iglesia}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then((response) => {
          var tempInstActivos = Object.values(response.data.instructores_activos);
          var tempInstInactivos = Object.values(response.data.instructores_inactivos);
          var tempTotal = response.data.total;

          this.inst_activos = tempInstActivos;
          this.inst_inactivos = tempInstInactivos;
          this.total = tempTotal;
          /* console.log(this.inst_activos);
           console.log(this.inst_inactivos);
           console.log(this.total);*/
        })
        .catch((error) => {
          console.log(error);
        })
        .finally(() => {
          this.dataLoading = false;
        });
    },
    reset() {

      // this.dataLoading = true;
      this.id_campo = null;
      this.id_distrito = null;
      this.id_iglesia = null;
      this.distritos = null;
      this.iglesias = null;
      this.getInstructores();
      // this.getAllCampos();

    },
    quitarFiltro(filtro) {
      // Función para quitar un filtro específico
      switch (filtro) {
        case 'id_campo':
          this.id_campo = null;
          this.id_distrito = null;
          this.id_iglesia = null;
          this.distritos = null;
          this.iglesias = null;
          this.getInstructores()
          break;
        case 'id_distrito':
          this.id_distrito = null;
          this.id_iglesia = null;
          this.iglesias = null;
          this.getInstrByCampo();
          break;
        case 'id_iglesia':
          this.id_iglesia = null;
          this.getInstrByDistrito();
          break;
        // Agrega más casos para otros filtros si es necesario
      }
    },
    cambiarEstado(item) {
      const token = getAuthToken();
      const formdata = new FormData();
      formdata.append('status', item.status ? 1 : 0);
      // newStatus = item.status  ? 1 :0;
      axios.put(`https://ainstructores.adventistasumn.org/api/v1/changeStatus/${item.id_usuario}`, formdata, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      })
        .then((response) => {
          const res = response.data.message;
          this.mostrarSnackbar(res);
          this.getInstructores();
        })
        .catch((err) => {
          console.log(err);
        })

    },
    /*showInstructor(item) {
      console.log(item);
      /*console.log(item.id_usuario);
      console.log(item.i_matricula);
      console.log(item.a_paterno);
      console.log(item.a_materno);
      // this.instructorDetails = item;

      this.instructorDetails = { ...item };
      this.$refs.detallesInstructor.showModal = true;
    }*/
    showInstructor(item) {
      console.log(item.id_usuario);
      /*console.log(item.id_usuario);
      console.log(item.i_matricula);
      console.log(item.a_paterno);
      console.log(item.a_materno);*/
      // this.instructorDetails = item;

     this.$router.push({ name: 'Details Instructor', params: { id: item.id_usuario } });
    }

  },

};
</script>

<style>
.custom-datatable {
  /* Cambia el color de las líneas divisorias horizontales (entre filas) */
  border-bottom: 2px solid blue;
}

.color {
  color: rgb(164, 7, 7) !important;
}

.v-input--selection-controls {
  margin-top: 1px !important;
  padding-top: 4px;
}

.v-input__control {
  margin-bottom: -1rem !important;
}

.theme--light.v-data-table>.v-data-table__wrapper>table>thead>tr:last-child>th {
  border-bottom: thin solid rgba(5, 37, 143, 0.84);
}

.col-3 {
  max-width: 25%;
  margin-left: -1.5rem !important;
}

/* .table-container {
  max-height: 600px;
  /* Altura máxima para mostrar el scroll *
  overflow-y: auto;
  /* Scroll vertical si es necesario *
} */
</style>
<style scoped>
.v-stepper {
  box-shadow: none;
}

.v-stepper__header {
  padding: 0;
}

.v-stepper__step--complete {
  color: #4caf50;
}

.v-stepper__step--incomplete {
  color: #ccc;
}

.v-stepper__step:hover {
  background-color: #f5f5f5;
}

.v-stepper__step:not(:first-child) {
  padding-left: 16px;
}

.v-stepper__step--complete:hover,
.v-stepper__step--incomplete:hover {
  background-color: #e0e0e0;
}

.v-stepper__step:first-child .v-stepper__step__step {
  display: none;
}

.v-stepper__step__label {
  padding: 16px 0;
}

.v-stepper__step__label,
.v-stepper__step__step {
  display: inline-block;
  vertical-align: middle;
}

.v-stepper__step__label {
  cursor: pointer;
}

.v-stepper__step--complete .v-stepper__step__label,
.v-stepper__step--incomplete .v-stepper__step__label {
  color: #444;
}

.v-stepper__step--complete .v-stepper__step__step,
.v-stepper__step--incomplete .v-stepper__step__step {
  color: #4caf50;
}

.v-stepper__step:hover .v-stepper__step__step,
.v-stepper__step--complete .v-stepper__step__step,
.v-stepper__step--incomplete .v-stepper__step__step {
  color: #4caf50;
}

.v-stepper__step--complete .v-stepper__step__step::before,
.v-stepper__step--incomplete .v-stepper__step__step::before {
  background-color: #4caf50;
}

.v-stepper__step--complete .v-stepper__step__step::before,
.v-stepper__step--incomplete .v-stepper__step__step::before {
  transition: background-color 0.3s;
}

.v-stepper__step--complete .v-stepper__step__step:hover::before,
.v-stepper__step--incomplete .v-stepper__step__step:hover::before {
  background-color: #4caf50;
}

.v-stepper__step--complete .v-stepper__step__step::after,
.v-stepper__step--incomplete .v-stepper__step__step::after {
  color: #4caf50;
}

.v-stepper__step--complete .v-stepper__step__step:hover::after,
.v-stepper__step--incomplete .v-stepper__step__step:hover::after {
  color: #4caf50;
}
</style>