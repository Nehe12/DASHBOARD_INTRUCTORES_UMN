<template>
  <div class="spacer">
   <!-- Filtros -->
      <v-row>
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
        <div class="md-layout-item md-size-100">
          <md-button @click="back" color="primary" class="md-raised md-success">Atras</md-button>
          <md-button @click="reset" color="primary" class="md-raised md-success">Quitar los Filtros</md-button>
          <md-button color="primary" class="md-raised md-success">Instructores: {{ total }}</md-button>
          <md-button @click="getInstructores" color="primary" class="md-raised md-success">Recargar</md-button>
          <md-button @click="generate_report" color="primary" class="md-raised md-success  text-right">Generar Reporte</md-button>
        </div>
        <!-- <v-col cols="12" sm="4" md="3" lg="2">
          <v-btn @click="reset" color="primary">Quitar los Filtros</v-btn>
        </v-col>
        <v-col cols="12" sm="4" md="4" lg="3" xl="2">
          <v-btn color="green">Instructores: {{ total }}</v-btn>
        </v-col>
        <v-col cols="12" sm="2" md="2" lg="1" xl="2">
          <v-btn @click="getInstructores" color="primary">Recargar <v-icon>mdi-refresh</v-icon>
          </v-btn>
        </v-col> -->
      </v-row>
      <!-- Tablas -->
        <v-tabs v-model="tab"  background-color="transparent" color="warning darken-1" >
          <v-tab key="activos">Instructores Activos</v-tab>
          <v-tab key="inactivos">Instructores Inactivos</v-tab>
          <v-tab key="desactivados">Instructores Desactivados</v-tab>

          <v-tab-item key="activos" class="mb-4">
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
                    <v-data-table :headers="h_activos" :items="inst_activos" :loading="dataLoading" :search="search"
                      class="custom-datatable" sort-by="nombre" :items-per-page="25">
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

          <v-tab-item key="inactivos" >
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
                        <v-snackbar v-model="snackbar" :timeout="timeout" color="deep-purple accent-4" centered right shaped>
                          {{ snackbarMessage }}
                          <v-btn @click="snackbar = false" icon> </v-btn>
                        </v-snackbar>
                        <v-snackbar v-model="snackbar3" :timeout="timeout" color="secondary accent-4"  centered right shaped>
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
                          <v-switch class="color" v-model="item.status" :label="item.status ? 'Activo' : 'Inactivo'"
                            @change="cambiarEstado(item)" />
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
// import DetallesInstructor from "@/views/views_instructores/DetallesInstructores.vue";
import { getAuthToken, getIdCampo } from "@/utils/auth";
import jsPDF from 'jspdf';
import 'jspdf-autotable';
export default {
  name: 'InstructoresAsociacion',
  components: {
    // DetallesInstructor,
  },
  data() {
    return {
      tab: null,
      search: '',
      search2: '',
      search3:'',
      dialog: false,
      h_inactivos: [
        // { text: "ID", align: "start", sortable: false, value: "id_usuario" },
        { text: "Nombre", value: "nombre" },
        { text: "Apellidos", value: "apellido" },
        { text: "Matricula", value: "i_matricula" },
        { text: "Acciones", value: "acciones", sortable: false },
        { text: "Eliminar", value: "eliminar", sortable: false },
      ],
      h_activos: [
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
      distritos: [],
      iglesias: [],
      id_campo: null,
      id_distrito: null,
      id_iglesia: null,
      instructorDetails: null,

      deleteDialog: false,
      instructor_to_delete: null,
    };
  },

  mounted() {
    this.getInstructores();
    this.getAllDistritos();
    this.dataLoading = true;
  },
  watch: {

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
          // console.log(this.inst_activos);
          // console.log(this.inst_inactivos);
          // console.log(this.total);
        })
        .catch((error) => {
          console.log(error);
        })
        .finally(() => {
          this.dataLoading = false;
        })
    },
    getAllDistritos() {
      this.id_campo = getIdCampo();
      const token = getAuthToken();
      if (this.id_campo) {
        axios.get(`https://ainstructores.adventistasumn.org/api/v1/filter?id_campo=${this.id_campo}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
          .then(response => {
            this.distritos = response.data.distritos;

            console.log(this.distritos);
          })
          .catch(error => {
            console.log(error);
          })
      }
    },
    getIglesiasByDistrito() {
      const token = getAuthToken();
      if (this.id_distrito) {
        axios.get(`https://ainstructores.adventistasumn.org/api/v1/filter?id_distrito=${this.id_distrito} `, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
          .then(response => {
            this.iglesias = response.data.iglesias;
            this.id_iglesia = null;
          })
          .catch(error => {
            console.log(error);
          })
      }
    },
    getInstrByDistrito() {
      const token = getAuthToken();
      axios
        .get(`https://ainstructores.adventistasumn.org/api/v1/instructorByDistrito?id_distrito=${this.id_distrito}`, {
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
      this.id_iglesia = null;
      this.id_distrito = null;
      this.iglesias = null;
      this.getInstructores();
    },
    quitarFiltro(filtro) {
      switch (filtro) {
        case 'id_distrito':
          this.id_distrito = null;
          this.iglesias = null;
          this.getInstructores()
          break;
        case 'id_iglesia':
          this.id_iglesia = null;
          this.getInstrByDistrito();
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
      /*console.log(item.id_usuario);
      console.log(item.i_matricula);
      console.log(item.a_paterno);
      console.log(item.a_materno);
      this.instructorDetails = item;

      this.$refs.detallesInstructor.showModal = true;
    }*/
    showInstructor(item) {
      console.log(item.id_usuario);
     
     this.$router.push({ name: 'Details Instructor', params: { id: item.id_usuario } });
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
          this.mostrarSnackbar2(res);
          this.getInstructores();
        })
        .catch((err) => {
          console.log(err);
        })
      console.log(`Desactivar ${item.id_usuario}`);
    },
    delete_item(id){
      this.instructor_to_delete = id;
      this.deleteDialog = true;
    },
    delete_instructor(){
      this.deleteDialog = false;
      console.log(`Borrar ${this.instructor_to_delete}`);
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
.col-3 {
  max-width: 25%;
  margin-left: -1.5rem !important;
}
.spacer{
  padding-top: 3.5rem;
}
.md-button.md-success{
  background-color: #293696 !important;
  color: bisque !important;
  margin-left: .2rem !important;
}
</style>