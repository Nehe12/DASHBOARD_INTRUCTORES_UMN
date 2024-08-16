<template>
  <div class="spacer" >
    
      <!-- Filtros -->
      <v-row>
        <v-col cols="12" sm="4" md="4">      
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
        <v-col cols="12" sm="4" md="4">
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
        <v-col cols="12" sm="4" md="4">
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
      </v-row>
      <v-row>
        
        <div class=" md-layout-item md-size-100 text-right">
            
        </div>
        
        <div class="md-layout-item md-size-100">
          <md-button @click="back" color="primary" class="md-raised md-success">Atras</md-button>
          <md-button @click="reset" color="primary" class="md-raised md-success">Quitar los Filtros</md-button>
          <md-button color="primary" class="md-raised md-success color-btn">Instructores: {{ total }}</md-button>
          <md-button @click="getInstructores" color="primary" class="md-raised md-success">Recargar</md-button>
          <md-button @click="createInstructor()" color="primary" class="md-raised md-success">Nuevo Instructor</md-button>
          <md-button @click="generate_report" color="primary" class="md-raised md-success  text-right">Generar Reporte</md-button>
        </div>
        
        <!-- <v-col cols="12" sm="4" md="3" lg="2" xl="2">
          <v-btn @click="reset" color="primary">Quitar los Filtros</v-btn>
        </v-col> -->
        <!-- <v-col cols="12" sm="4" md="4" lg="2" xl="2">
          <v-btn color="green">Instructores: {{ total }}</v-btn>
        </v-col> -->
        <!-- <v-col cols="12" sm="3" md="2" lg="2" xl="2">
          <v-btn @click="getInstructores" color="primary">Recargar <v-icon>mdi-refresh</v-icon>
          </v-btn>
        </v-col> -->
        <!-- <v-col cols="12" sm="3" md="2" lg="2" xl="2" >
          <v-btn @click="createInstructor()" color="primary">Nuevo Instructor <v-icon></v-icon>
          </v-btn>

        </v-col> -->
        <!-- <InstructoresBiblicos ref="instructoresBiblicos"></InstructoresBiblicos> -->
      </v-row>
      <!-- Tablas  -->
      
      <v-tabs v-model="tab" background-color="transparent" color="warning darken-1" rounded  class="divider">
        <v-tab class="margin-tap" key="activos">Instructores Activos</v-tab>
        <v-tab key="inactivos" >Instructores Inactivos</v-tab>
        <v-tab key="desactivados" >Instructores Desactivados</v-tab>
        <!-- <v-tab key="activos" style="margin-left: 20%;">Instructores Inactivos</v-tab> -->

        <v-tab-item key="activos">
          <div class="content">
            <div class="md-layout">
              <div class="md-layout-item md-medium-size-100 md-xsmall-size-100 md-size-100">
                <md-card>
                  <md-card-header data-background-color="green">
                                        
                    <v-row justify="end">
                      <v-col>
                        <h4 class="title">Instructores Activos</h4>  
                      </v-col>
                    <v-col cols="auto">
                      <v-text-field v-model="search" append-icon="mdi-magnify" label="Search" class="white"  rounded dense></v-text-field>
                    </v-col>
                  </v-row>  
                  </md-card-header>
                  <md-card-content>
                    <v-snackbar v-model="snackbar2" :timeout="timeout" color="warning"  centered right shaped>
                      {{ desactivarMessage2 }}
                      <v-btn @click="snackbar = false" icon> </v-btn>
                    </v-snackbar>
                    <v-data-table :headers="h_activos" :items="inst_activos" :loading="dataLoading" :dense="false" :search="search"
                      class="custom-datatable" sort-by="nombre" :items-per-page="25" >
                      <v-progress-circular indeterminate color="blue" size="32"></v-progress-circular>
                      
                      <template v-slot:[`item.apellido`]="{ item }">
                        {{ item.a_paterno }} {{ item.a_materno }}
                      </template>
                      <template v-slot:[`item.show`]="{ item }">
                        <v-btn icon @click="showInstructor(item)">
                          <v-icon color="green">mdi-eye-outline</v-icon>
                        </v-btn>
                      </template>
                      <template v-slot:[`item.desactivar`]="{ item }">
                        <v-switch class="color" v-model="item.status" :label="item.status ? 'Activo' : 'Inactivo'"
                          @change="desactivar(item)" />
                      </template>
                    </v-data-table>
                  </md-card-content>
                </md-card>
              </div>
            </div>
          </div>
        </v-tab-item>

        <v-tab-item key="inactivos">
          <div class="content">
            <div class="md-layout">
              <div class="md-layout-item md-medium-size-100 md-xsmall-size-100 md-size-100">
                <md-card>
                  <md-card-header data-background-color="green">             
                    <v-row justify="end">
                      <v-col>
                        <h4 class="title">Instructores Inactivos</h4>  
                      </v-col>
                    <v-col cols="auto">
                      <v-text-field v-model="search2" append-icon="mdi-magnify" label="Search" class="white"  rounded dense></v-text-field>
                    </v-col>
                  </v-row>  
                  </md-card-header>
                  <md-card-content>

                    <v-snackbar v-model="snackbar" :timeout="timeout" color="deep-purple accent-4"  centered right shaped>
                      {{ snackbarMessage }}
                      <v-btn @click="snackbar = false" icon> </v-btn>
                    </v-snackbar>
                    <v-snackbar v-model="snackbar3" :timeout="timeout" color="secondary accent-4"  centered right rounded="pill">
                      {{ deleteMessage }}
                      <v-btn @click="snackbar = false" icon> </v-btn>
                    </v-snackbar>

                    <v-data-table :headers="h_inactivos" :items="inst_inactivos" :loading="dataLoading" :search="search2"
                      class="custom-datatable" :items-per-page="25" sort-by="nombre">
                      
                      <v-progress-circular indeterminate color="blue" size="32"></v-progress-circular>
                      <template v-slot:[`item.apellido`]="{ item }">
                        {{ item.a_paterno }} {{ item.a_materno }}
                      </template>
                      <template v-slot:[`item.acciones`]="{ item }">
                        <v-col class="accions">
                          <v-switch class="color" v-model="item.status" :label="item.status ? 'Aceptado' : 'Denegado'"
                          @change="aceptar(item)" />
                        </v-col>
                      </template>
                      <template v-slot:[`item.eliminar`]="{ item }">
                        <v-col class="accions">
                          <v-btn  @click="delete_item(item.id_usuario) ">
                            <v-icon color="red">mdi-delete</v-icon>
                          </v-btn>
                        </v-col>
                      </template>
                    </v-data-table>
                  </md-card-content>
                </md-card>
              </div>
            </div>
          </div>
          <v-dialog v-model="deleteDialog" max-width="500px">
            <v-card>
              <v-card-title class="headline">Confirmación</v-card-title>
              <v-card-text>
                ¿Estás seguro de que deseas eliminar este instructor?
              </v-card-text>
              <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn color="green darken-1" text @click="delete_instructor">Aceptar</v-btn>
                <v-btn color="red darken-1" text @click="deleteDialog = false">Cancelar</v-btn>
              </v-card-actions>
            </v-card>
          </v-dialog>
        </v-tab-item>

        <v-tab-item key="desactivados">
          <div class="content">
            <div class="md-layout">
              <div class="md-layout-item md-medium-size-100 md-xsmall-size-100 md-size-100">
                <md-card>
                  <md-card-header data-background-color="green">             
                    <v-row justify="end">
                      <v-col>
                        <h4 class="title">Instructores Desactivados</h4>  
                      </v-col>
                    <v-col cols="auto">
                      <v-text-field v-model="search3" append-icon="mdi-magnify" label="Search" class="white"  rounded dense></v-text-field>
                    </v-col>
                  </v-row>  
                  </md-card-header>
                  <md-card-content>
                     <v-snackbar v-model="snackbar" :timeout="timeout" color="deep-purple accent-4"  centered right shaped>
                      {{ snackbarMessage }}
                      <v-btn @click="snackbar = false" icon> </v-btn>
                    </v-snackbar>
                    <!--<v-snackbar v-model="snackbar3" :timeout="timeout" color="primary accent-4"  centered right rounded="pill">
                      {{ deleteMessage }}
                      <v-btn @click="snackbar = false" icon> </v-btn>
                    </v-snackbar> -->
                    <v-data-table :headers="h_desactivados" :items="inst_desactivados" :loading="dataLoading" :search="search3"
                      class="custom-datatable" :items-per-page="25" sort-by="nombre">
                      <v-progress-circular indeterminate color="blue" size="32"></v-progress-circular>
                      
                      <template v-slot:[`item.apellido`]="{ item }">
                        {{ item.a_paterno }} {{ item.a_materno }}
                      </template>
                      <template v-slot:[`item.acciones`]="{ item }">
                        <v-col class="accions">
                          <v-switch class="color" v-model="item.status" :label="item.status ? 'Desactivado' : 'Activado'"
                          @change="activar(item)" />
                        </v-col>
                      </template>
                    </v-data-table> 
                  </md-card-content>
                </md-card>
              </div>
            </div>
          </div>
          
        </v-tab-item>
      </v-tabs>
   </div>
</template>


<script>
import axios from "axios";
import { getAuthToken } from "@/utils/auth";
import jsPDF from 'jspdf';
import 'jspdf-autotable';
// import DetallesInstructor from "@/views/views_instructores/DetallesInstructores.vue";
//  import InstructoresBiblicos from '@/components/InstructoresBiblicos';
export default {
  name: "InstructoresUnion",
  components: {
    // DetallesInstructor,
    //  InstructoresBiblicos,
    //  InstructorDetails
  },
  
  data() {
    return {
      tab: null,
      search: '',
      search2: '',
      search3:'',
      dialog: false,
      createModal: false,
      h_inactivos: [
        // { text: "ID", align: "start", sortable: false, value: "id_usuario" },
        { text: "Nombre", align: "start", sortable: false, value: "nombre" },
        { text: "Apellidos", value: "apellido" },
        { text: "Matricula", value: "i_matricula" },
        { text: "Acciones", value: "acciones", sortable: false },
        { text: "Eliminar", value: "eliminar", sortable: false },
      ],
      h_activos: [
        // { text: "ID", align: "start", sortable: false, value: "id_usuario" },
        { text: "Nombre", align: "start", sortable: false, value: "nombre" },
        { text: "Apellidos", value: "apellido" },
        { text: "Matricula", value: "i_matricula" },
        { text: "Accion", value: "show", sortable: false },
        { text: "Estado", value: "desactivar", sortable: false },
      ],

      h_desactivados: [
        // { text: "ID", align: "start", sortable: false, value: "id_usuario" },
        { text: "Nombre", align: "start", sortable: false, value: "nombre" },
        { text: "Apellidos", value: "apellido" },
        { text: "Matricula", value: "i_matricula" },
        { text: "Estatus", value: "status" },
        { text: "Acciones", value: "acciones", sortable: false },
        
      ],

      inst_activos: [],
      inst_inactivos: [],
      inst_desactivados: [],

      //Snackbars
      snackbar: false,
      snackbarMessage: '',
      timeout: -1,
      snackbar2: false,
      desactivarMessage2: '',
      snackbar3: false,
      deleteMessage: '',
    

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

      deleteDialog: false,
      instructor_to_delete: null,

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
      // nuevo_instructor
      // this.$router.push({ name: 'NuevoInstructor', params: { id: item.id_usuario } });
      this.$router.push({ name: 'NuevoInstructor' });
      //  this.$refs.instructoresBiblicos.instructoresModal=true;
        
    },

    get_status_label(status) {
      return status === 2 ? 'Desactivado' : 'Activado';
    },

    mostrarSnackbar(message) {
      this.snackbarMessage = message;
      this.snackbar = true;
      this.timeout = 2000;
    },
    mostrarSnackbar2(message) {
      this.desactivarMessage2 = message;
      this.snackbar2 = true;
      this.timeout = 2000;
    },
    deleteSnackbar(message) {
      this.deleteMessage = message;
      this.snackbar3 = true;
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
          this.inst_desactivados = Object.values(response.data.instructores_desactivados);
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
          var temp_inst_desactivados = Object.values(response.data.instructores_desactivados);
          var tempTotal = response.data.total;

          this.inst_activos = tempInstActivos;
          this.inst_inactivos = tempInstInactivos;
          this.inst_desactivados = temp_inst_desactivados;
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
          var temp_inst_desactivados = Object.values(response.data.instructores_desactivados);
          var tempTotal = response.data.total;

          this.inst_activos = tempInstActivos;
          this.inst_inactivos = tempInstInactivos;
          this.inst_desactivados = temp_inst_desactivados;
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
      axios.get(`https://ainstructores.adventistasumn.org/api/v1/instructorByIglesia?id_iglesia=${this.id_iglesia}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then((response) => {
          var tempInstActivos = Object.values(response.data.instructores_activos);
          var tempInstInactivos = Object.values(response.data.instructores_inactivos);
          var temp_inst_desactivados = Object.values(response.data.instructores_desactivados);
          var tempTotal = response.data.total;

          this.inst_activos = tempInstActivos;
          this.inst_inactivos = tempInstInactivos;
          this.inst_desactivados = temp_inst_desactivados;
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
          //this.getInstructores();
          break;
        // Agrega más casos para otros filtros si es necesario
      }
    },
    aceptar(item) {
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
    
    showInstructor(item) {
      console.log(item.id_usuario);
      /*console.log(item.id_usuario);
      console.log(item.i_matricula);
      console.log(item.a_paterno);
      console.log(item.a_materno);*/
      // this.instructorDetails = item;

     this.$router.push({ name: 'Details Instructor', params: { id: item.id_usuario } });
    },
    delete_item(id){
      this.instructor_to_delete = id;
      this.deleteDialog = true;
    },
    delete_instructor(){
      console.log("Id " + this.instructor_to_delete);
      this.deleteDialog = false;
      const token = getAuthToken();
      axios.delete(`https://ainstructores.adventistasumn.org/api/v1/instructores/${this.instructor_to_delete}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      })
        .then((response) => {
          const response_message = response.data.message;
         
          console.log(`${response_message}`);
          this.deleteSnackbar(response_message);
          this.getInstructores();
        })
        .catch((err) => {
          console.log(err);
        })
    },
    
    desactivar(item){
      const token = getAuthToken();
      const formdata = new FormData();
      formdata.append('status', item.status ? 1 : 2);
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
      console.log(`Desactivar ${item.id_usuario}`);
    },
    activar(item){
      const token = getAuthToken();
      const formdata = new FormData();
      formdata.append('status', item.status ? 2 : 1);
      // newStatus = item.status  ? 1 :0;
      axios.put(`https://ainstructores.adventistasumn.org/api/v1/changeStatus/${item.id_usuario}`, formdata, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      })
        .then((response) => {
          const res = response.data.message;
          console.log("sd " + res);
          this.mostrarSnackbar2(res);
          this.getInstructores();
        })
        .catch((err) => {
          console.log(err);
        })
      console.log(`Desactivar ${item.id_usuario}`);
    },
    back(){
      this.$router.push('/inicio');
    },
    generate_report(){
      console.log(`Campo ${this.id_campo}`);
      console.log(`Distrito ${this.id_distrito}`);
      console.log(`Iglesia ${this.id_iglesia}`);
      const token = getAuthToken();
      axios.get(`https://ainstructores.adventistasumn.org/api/v1/get_report_pdf`, {
        params: {
          id_campo: this.id_campo,
          id_distrito: this.id_distrito,
          id_iglesia: this.id_iglesia
        },
          headers: {
            Authorization: `Bearer ${token}`,
          },
          // responseType: 'blob'
        })
        .then((response) => {
          console.log(`Response ${response}`);
          const data = response.data.result;
          this.generate_PDF(data);
        })
        .catch((error) => {
          console.log(error);
        })
        .finally(() => {
          this.dataLoading = false;
        });
    },
    generate_PDF(data) {
      const doc = new jsPDF();

      // Iterar sobre los datos para agregarlos al PDF
      Object.keys(data).forEach(campo => {
        const distritos = data[campo];

        Object.keys(distritos).forEach(distrito => {
          const iglesias = distritos[distrito];

          Object.keys(iglesias).forEach(iglesia => {
            const usuarios = iglesias[iglesia];

            // Encabezados para cada sección de iglesia
            doc.setFontSize(14);
            doc.text(`INSTRUCTOR MULTIPLICADOR`, 10, 20);
            doc.text(`UNIÓN MEXICANA DEL NORTE`, 90, 20);
            doc.setFontSize(12);
            doc.text(`CAMPO: ${campo}`, 8, 35);
            doc.text(`DISTRITO: ${distrito}`, 68, 35);
            doc.text(`IGLESIA: ${iglesia}`, 128, 35);

            // Encabezados de la tabla
            doc.setFontSize(10);
            doc.setFillColor(0, 100, 211); 
            doc.rect(5, 40, 200, 10, 'F'); // Rectángulo encabezado
            doc.setTextColor(255); 
            doc.text('Nombre', 8, 45);
            doc.text('Apellido Paterno', 36, 45);
            doc.text('Apellido Materno', 67, 45);
            doc.text('Email', 120, 45);
            doc.text('Celular', 156, 45);
            doc.text('Matrícula', 188, 45);

            // Dibujar celdas y agregar datos de los usuarios
            doc.setTextColor(0); // Restaurar color de texto normal
            usuarios.forEach((usuario, index) => {
              const y = 55 + (index * 10); // Espacio entre filas

              // Dibujar celdas para cada fila
              doc.rect(5, y - 5, 30, 10); // Celda Nombre
              doc.rect(35, y - 5, 30, 10); // Celda Apellido Paterno
              doc.rect(65, y - 5, 30, 10); // Celda Apellido Materno
              doc.rect(95, y - 5, 60, 10); // Celda Email
              doc.rect(155, y - 5, 30, 10); // Celda Celular
              doc.rect(185, y - 5, 20, 10); // Celda Matrícula

              // Agregar datos dentro de las celdas
              doc.text(usuario.nombre, 8, y);
              doc.text(usuario.a_paterno, 36, y);
              doc.text(usuario.a_materno, 67, y);
              doc.text(usuario.email, 97, y);
              doc.text(usuario.celular, 156, y);
              doc.text(usuario.i_matricula, 188, y);

              // Agregar nueva página si es necesario
              if (index === usuarios.length - 1 && y > 250) {
                doc.addPage();
              }
            });

            // Agregar salto de página después de cada iglesia
            if (Object.keys(iglesias).indexOf(iglesia) < Object.keys(iglesias).length - 1) {
              doc.addPage();
            }
          });

          if (Object.keys(distritos).indexOf(distrito) < Object.keys(distritos).length - 1) {
            doc.addPage();
          }
        });

        if (Object.keys(data).indexOf(campo) < Object.keys(data).length - 1) {
          doc.addPage();
        }
      });

      doc.save('reporte_instructores.pdf');
    }

    


  },

};
</script>

<style>
.custom-datatable {
  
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

</style>
<style scoped>
/* .v-stepper {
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
} */

.accions{
  display: flex;
  flex-direction: row;
  gap: 2rem;
}

/* .margin-padding {
   margin: 1.5rem 2rem 0 2rem;
 
}  */
.divider{
   margin: 1.5rem 0 0 0;
 
} 
.spacer{
  padding-top: 3.5rem;
  /* padding: 3.5rem 0rem 0rem ; */
}
.md-button.md-success{
  background-color: #293696 !important;
  color: bisque !important;
  margin-left: .2rem !important;
}
.color-btn{
  background-color: rgb(173, 184, 19) !important;
}
.row {
    display: flex;
    flex-wrap: wrap;
    flex: 1 1 auto;
}
</style>