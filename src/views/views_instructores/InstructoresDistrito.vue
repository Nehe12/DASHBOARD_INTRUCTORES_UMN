<template>
  <v-app>
    
      <v-snackbar v-model="snackbar" :timeout="timeout" color="success" absolute centered right shaped>
        {{ snackbarMessage }}
        <v-btn @click="snackbar = false" icon> </v-btn>
      </v-snackbar>
      <!-- Filtros -->
      <v-row>

        <!-- <v-col cols="12" md="4"> -->
          
          <v-row>
            <v-col >
              <v-select v-model="id_iglesia" :items="iglesias" item-value="id_iglesia" item-text="nombre"
                label="Iglesia" dense outlined :color="id_iglesia ? 'primary' : 'error'"></v-select>
            </v-col>
            <v-col cols="3">
              <v-btn @click="quitarFiltro('id_iglesia')" icon>
                <v-icon :color="id_iglesia ? 'error' : 'success'">mdi-close</v-icon>
              </v-btn>
            </v-col>
          </v-row>
        <!-- </v-col> -->
        <v-col >
          <v-btn @click="reset" color="primary">Quitar los Filtros</v-btn>
        </v-col>
        <v-col >
          <v-btn color="green">Instructores: {{ total }}</v-btn>
        </v-col>
        <v-col >
          <v-btn @click="getInstructores" color="primary">Recargar <v-icon>mdi-refresh</v-icon>
          </v-btn>
        </v-col>
      </v-row>
      <!-- Tablas -->
      
        <v-tabs v-model="tab" background-color="transparent" color="blue" >
          <v-tab key="activos">Instructores Activos</v-tab>
          <v-tab key="inactivos">Instructores Inactivos</v-tab>

          <v-tab-item key="inactivos" >
            <v-data-table :headers="h_inactivos" :items="inst_inactivos" :loading="dataLoading" :search="search2"
              class="custom-datatable" :items-per-page="25">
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

          <v-tab-item key="activos">
            <v-data-table :headers="h_activos" :items="inst_activos" :loading="dataLoading" :search="search"
              class="custom-datatable" :items-per-page="25" >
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
                  <!-- <v-divider></v-divider> -->
                  <v-text-field v-model="search" append-icon="mdi-magnify" label="Search" filled rounded dense
                  ></v-text-field>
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
        </v-tabs>
      
      <DetallesInstructor :instructor="instructorDetails" ref="detallesInstructor"></DetallesInstructor>
    
  </v-app>
</template>

<script>
import axios from "axios";
import { getAuthToken, getIdDistrito } from "@/utils/auth";
import DetallesInstructor from "@/views/views_instructores/DetallesInstructores.vue";
export default {
  name: 'InstructoresAsociacion',
  components: {
    DetallesInstructor,
  },
  data() {
    return {
      tab: null,
      search: '',
      search2: '',
      dialog: false,
      h_inactivos: [
        // { text: "ID", align: "start", sortable: false, value: "id_usuario" },
        { text: "Nombre", value: "nombre" },
        { text: "Apellidos", value: "apellido" },
        { text: "Matricula", value: "i_matricula" },
        { text: "Estatus", value: "acciones", sortable: false },
      ],
      h_activos: [
        { text: "Nombre", align: "start", sortable: false, value: "nombre" },
        { text: "Apellidos", value: "apellido" },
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
      iglesias: [],
      id_distrito: null,
      id_iglesia: null,
      instructorDetails: null,
    };
  },

  mounted() {
    this.getInstructores();
    this.getAllIglesias();
    this.dataLoading = true;
  },
  watch: {

    /*id_distrito(newVal){
      if(newVal!==null){
        this.getIglesiasByDistrito();
        this.getInstrByDistrito();
        this.dataLoading = true;
      }
    },*/
    id_iglesia(newVal) {
      if (newVal !== null) {
        this.getInstrByIglesia();
        this.dataLoading = true;
      }
    }
  },
  methods: {
    mostrarSnackbar(message) {
      this.snackbarMessage = message;
      this.snackbar = true;
      this.timeout = 2000;
    },
    getInstructores() {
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
          /* console.log(this.inst_activos);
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

    getAllIglesias() {
      const token = getAuthToken();
      this.id_distrito = getIdDistrito();
      if (this.id_distrito) {
        axios.get(`https://ainstructores.adventistasumn.org/api/v1/filter?id_distrito=${this.id_distrito} `, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
          .then(response => {
            this.iglesias = response.data.iglesias;
          })
          .catch(error => {
            console.log(error);
          })
      }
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
      this.getInstructores();
      this.id_iglesia = null;
    },
    quitarFiltro(filtro) {
      // Función para quitar un filtro específico
      switch (filtro) {
        case 'id_iglesia':
          this.id_iglesia = null;
          this.getInstructores()
          break;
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

      this.instructorDetails = item;

      this.$refs.detallesInstructor.showModal = true;
    }*/
    showInstructor(item) {
     

     this.$router.push({ name: 'Details Instructor', params: { id: item.id_usuario } });
    }
  },
};
</script>

<style>
.col-3 {
  max-width: 25%;
  margin-left: -1.5rem !important;
}
</style>