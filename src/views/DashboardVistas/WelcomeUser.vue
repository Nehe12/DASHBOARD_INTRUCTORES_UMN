<template>  
<div class="spacer">
    <div v-if="userRol == 1">
      <div class="content">
        <v-row >
          
          <v-col cols="12" sm="8" md="3" lg="4">
            <v-card class="instructor-card" elevation="6">
              
              <template>
              <LineChartGenerator
                v-if="chartData"
                :chart-options="chartOptions"
                :data="chartData"
                :chart-id="chartId"
                :dataset-id-key="datasetIdKey"
                :plugins="plugins"
                :css-classes="cssClasses"
                :styles="styles"
                :width="width"
                :height="height"
              />
            </template>
            <v-card-text>
                <div class="text-center">
                  <p class="subheading">Cantidad de Discipulos por sexo</p>
                </div>
              </v-card-text>
          </v-card>
          </v-col>
         
          
          
          <v-col cols="12" sm="8" md="3" lg="4">
            <v-card class="instructor-card" elevation="6">
              <v-card-text>
                <div class="text-center">
                  <p class="subheading">¡Cantidad de dicipulos inactivos y activos!</p>
                  
                </div>
              </v-card-text>
                <BarChart :status_assigned="status_assigned"/>
            
          </v-card>
          </v-col>
          <v-col cols="12" sm="8" md="3" lg="4">
            <v-card class="instructor-card" elevation="6">
              <v-row justify="center">
                <v-col cols="12" sm="6" md="6">
                  <v-img src="../../assets/images/IWG-Spanish-blue.png" class="instructor-image" max-width="200"
                    max-height="200" contain aspect-ratio="1.5"></v-img>
                </v-col>
              </v-row>
              <v-card-text>
                <div class="text-center">
                  <h1 class="headline">¡Bienvenido, Instructor!</h1>
                  <p class="subheading">Explora y disfruta de todas nuestras herramientas educativas.</p>
                </div>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </div>  
        
      <v-card class="mt-5" elevation="12">
          <div class="content">
            <div class="md-layout">
              <div class="md-layout-item md-medium-size-100 md-xsmall-size-100 md-size-100">
                <md-card>
                  <md-card-header data-background-color="green">
                    <v-row justify="end">
                      <v-col>
                        <h4 class="title">¡Discipulos agregados recientemente!</h4>
                      </v-col>
                      <v-col cols="auto">
                        <v-btn  @click="navigateTo"  class="btn">
                          Ver Discipulos
                        </v-btn>
                      </v-col>
                    </v-row>  
                  </md-card-header>
                  <md-card-content>
                    <md-table v-model="disciple_latest" :table-header-color="tableHeaderColor"  >
                      <md-table-row slot="md-table-row" slot-scope="{ item }">
                        <md-table-cell md-label="Nombre">{{ item.d_nombre }}</md-table-cell>
                        <md-table-cell md-label="Apellido Paterno">{{ item.d_apellidoPaterno }}</md-table-cell>
                        <md-table-cell md-label="Dirección">{{ item.d_direccion }}</md-table-cell>
                        <md-table-cell md-label="Matricula">{{ item.d_matricula }}</md-table-cell>
                        <md-table-cell md-label="Created_at">{{ item.created_at }}</md-table-cell>
                      </md-table-row>
                    </md-table>
                  </md-card-content>
                </md-card>
              </div>
            </div>
          </div>
        </v-card>
        
      
    </div>

    <!-- Contenido específico para el rol de Pastor -->
    <div v-else-if="userRol == 2">
      
        <v-row justify="center" align="center" class="instructor-background">
          <v-col cols="12" sm="8" md="3" lg="4">
            <v-card class="instructor-card" elevation="6">
              <v-row justify="center">
                <v-col cols="12" sm="6" md="6">
                  <v-img src="../../assets/images/IWG-Spanish-blue.png" class="instructor-image" max-width="200"
                    max-height="200" contain aspect-ratio="1.5"></v-img>
                </v-col>
              </v-row>
              <v-card-text>
                <div class="text-center">
                  <h1 class="headline">¡Bienvenido, Pastor!</h1>
                  <p class="subheading">Explora y disfruta de todas nuestras herramientas educativas.</p>
                </div>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="12" sm="8" md="3" lg="4">
            <v-card class="instructor-card" elevation="6">
              <v-card-text>
                <div class="text-center">
                  <p class="subheading">¡Cantidad de dicipulos inactivos y activos!</p>
                  <!-- <p class="subheading">Explora y disfruta de todas nuestras herramientas educativas.</p> -->
                </div>
              </v-card-text>
                <BarChart :status_assigned="status_assigned"/>
            
          </v-card>
          </v-col>
          <v-col cols="12" sm="8" md="3" lg="4">
            <v-card class="instructor-card" elevation="6">
              <v-card-text>
                <div class="text-center">
                  <p class="subheading">¡Instructores por iglesia!</p>
                  <!-- <p class="subheading">Explora y disfruta de todas nuestras herramientas educativas.</p> -->
                </div>
              </v-card-text>
                <LineChart :instructores_by_zona="instructores_by_zona"/>
            
          </v-card>
          </v-col>
        </v-row>
        <v-card class="mt-5" elevation="12">
          
            <div class="content">
            <div class="md-layout">
              <div class="md-layout-item md-medium-size-100 md-xsmall-size-100 md-size-100">
                <md-card>
                  <md-card-header data-background-color="green">
                    <v-row justify="end">
                      <v-col>
                        <h4 class="title">¡Instructores agregados recientemente!</h4>
                      </v-col>
                      <v-col cols="auto">
                        <v-btn @click="navigateTo" class="btn">
                          Ver Instructores
                        </v-btn>
                      </v-col>
                    </v-row>  
                  </md-card-header>
                  <md-card-content>
                    <SimpleTable :items="instructor_latest" />
                  </md-card-content>
                </md-card>
              </div>
            </div>
          </div>
            
        </v-card>
    </div>

    <!-- Contenido específico para el rol de Asociación -->
    <div v-else-if="userRol == 3">
      
        <v-row justify="center" align="center" class="instructor-background">
          <v-col cols="12" sm="8" md="3" lg="4">
            <v-card class="instructor-card" elevation="6">
              <v-row justify="center">
                <v-col cols="12" sm="6" md="6">
                  <v-img src="../../assets/images/IWG-Spanish-blue.png" class="instructor-image" max-width="200"
                    max-height="200" contain aspect-ratio="1.5"></v-img>
                </v-col>
              </v-row>
              <v-card-text>
                <div class="text-center">
                  <h1 class="headline">¡Bienvenido, Departamental!</h1>
                  <p class="subheading">Explora y disfruta de todas nuestras herramientas educativas.</p>
                </div>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="12" sm="8" md="3" lg="4">
            <v-card class="instructor-card" elevation="12">
              <v-card-text>
                <div class="text-center">
                  <p class="subheading">¡Cantidad de instructores por distrito!</p>
                  <!-- <p class="subheading">Explora y disfruta de todas nuestras herramientas educativas.</p> -->
                </div>
              </v-card-text>
              <LineChart :instructores_by_zona="instructores_by_zona"/>
            
          </v-card>
          </v-col>
          
          <v-col cols="12" sm="8" md="3" lg="4">
            <v-card class="instructor-card" elevation="12">
              <v-card-text>
                <div class="text-center">
                  <p>Cantidad de instructores Activos e Inactivos</p>
                  
                </div>
              </v-card-text>
              <BarChart :status_assigned="status_assigned"/>
            </v-card>
          </v-col>
        </v-row>

        <v-card class="mt-5" elevation="12">
          
            <div class="content">
            <div class="md-layout">
              <div class="md-layout-item md-medium-size-100 md-xsmall-size-100 md-size-100">
                <md-card>
                  <md-card-header data-background-color="green">
                    <v-row justify="end">
                      <v-col>
                        <h4 class="title">¡Instructores agregados recientemente!</h4>
                      </v-col>
                      <v-col cols="auto">
                        <v-btn @click="navigateTo" class="btn">
                          Ver Instructores
                        </v-btn>
                      </v-col>
                    </v-row>  
                  </md-card-header>
                  <md-card-content>
                    <SimpleTable :items="instructor_latest" />
                  </md-card-content>
                </md-card>
              </div>
            </div>
          </div>

        </v-card>
     
    </div>

    <div v-else-if="userRol == 4">
      <!-- <v-container fluid > -->

        <v-row justify="center" align="center" class="instructor-background">
          <v-col cols="12" sm="8" md="3" lg="4">
            <v-card class="instructor-card" elevation="12">
              <v-card-text>
                <div class="text-center">
                  <p class="subheading">¡Cantidad de instructores por campo!</p>
                </div>
              </v-card-text>
                <LineChart :instructores_by_zona="instructores_by_zona"/>
            
          </v-card>
          </v-col>
          <v-col cols="12" sm="8" md="3" lg="4">
            <v-card class="instructor-card" elevation="12">
              <v-card-text>
                <div class="text-center">
                  <p class="subheading">¡Cantidad de dicipulos inactivos y activos!</p>
                </div>
              </v-card-text>
                <BarChart :status_assigned="status_assigned"/>
            
          </v-card>
          </v-col>
          <v-col cols="12" sm="7" md="3" lg="4">
            <!-- <BubbleChart/> -->
            <v-card class="instructor-card" elevation="12">
              <v-row justify="center">
                <v-col cols="12" sm="6" md="6">
                  <v-img src="../../assets/images/IWG-Spanish-blue.png" class="instructor-image" max-width="200"
                    max-height="200" contain aspect-ratio="1.5"></v-img>
                </v-col>
              </v-row>
              <v-card-text>
                <div class="text-center">
                  <h1 class="headline">¡Bienvenido, Administrador!</h1>
                  <p class="subheading">Explora y disfruta de todas nuestras herramientas educativas.</p>
                </div>
              </v-card-text>
            </v-card>
            <!-- <p>Instructores por iglesia</p> -->
          </v-col>
        </v-row>
       
        <v-card class="mt-5" elevation="12">
                      
          <div class="content">
            <div class="md-layout">
              <div class="md-layout-item md-medium-size-100 md-xsmall-size-100 md-size-100">
                <md-card>
                  <md-card-header data-background-color="green">
                    <v-row justify="end">
                      <v-col>
                        <h4 class="title">¡Instructores agregados recientemente!</h4>
                      </v-col>
                      <v-col cols="auto">
                        <v-btn @click="navigateTo" class="btn">
                          Ver Instructores
                        </v-btn>
                      </v-col>
                    </v-row>  
                  </md-card-header>
                  <md-card-content>
                    <SimpleTable :items="instructor_latest" />
                  </md-card-content>
                </md-card>
              </div>
            </div>
          </div>
        </v-card>
        
      <!-- </v-container> -->
    </div>
    <!-- d -->
    <!-- Contenido específico para otros roles -->
    <div v-else-if="userRol == ''">
      <p>No tienes un rol específico o tu rol no coincide con los roles conocidos.</p>
    </div>
  <!-- </div> -->
</div>
</template>
<script>
import BarChart from '../../components/templates/BarChar.vue'
//import BubbleChart from '../../components/templates/BubbleChart.vue'
import SimpleTable from '@/components/templates/SimpleTable.vue'
import LineChart from '../../components/templates/LineChart.vue'
// import Tables from '../../components/tables/Tables.vue'
// import ChartCard from '../../components/templates/ChartCard.vue'
import { Line as LineChartGenerator } from 'vue-chartjs';
// import OrderedTable from '@/components/tables/Tables.vue'


import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  LineElement,
  LinearScale,
  CategoryScale,
  PointElement
} from 'chart.js'

ChartJS.register(
  Title,
  Tooltip,
  Legend,
  LineElement,
  LinearScale,
  CategoryScale,
  PointElement,
  
)
import {getAuthToken, getUserRole } from '@/utils/auth';
import axios from 'axios';

export default {
    // name: 'LineChart',
    components: {
      LineChartGenerator,
      BarChart,
      //BubbleChart,
      SimpleTable,
      LineChart ,
      // Tables
      // ChartCard
      // OrderedTable
    },
    props: {
      dataBackgroundColor: {
        type: String,
        default: "",
      },
      tableHeaderColor: {
        type: String,
        default: "green",
      },
      chartId: {
        type: String,
        default: 'line-chart'
      },
      datasetIdKey: {
        type: String,
        default: 'label'
      },
      width: {
        type: Number,
        default: 300
      },
      height: {
        type: Number,
        default: 150
      },
      cssClasses: {
        default: '',
        type: String
      },
      styles: {
        type: Object,
        default: () => {}
      },
      plugins: {
        type: Array,
        default: () => []
      }
    },
  data: () => ({
    userRol: null,

    headers: [
          { text: 'Nombre', value: 'd_nombre' },
          { text: 'Apellido', value: 'd_apellidoPaterno' },
          { text: 'Dirección', value: 'd_direccion' },
          { text: 'Matricula', value: 'd_matricula' },
          { text: 'Fecha de Registro', value: 'created_at' },
        ],
    headers_instructores: [
          { text: 'Nombre', value: 'nombre' },
          { text: 'Apellido', value: 'srgb' },
          { text: 'Dirección', value: 'direccion' },
          { text: 'Matricula', value: 'i_matricula' },
          { text: 'Fecha de Registro', value: 'created_at' },
        ],
       
    disciple_latest :[],
    instructor_latest:[],
    instructores_by_zona:[],

      report:[],
      status_assigned:[],
      chartData:'',
      chartOptions:'',      
  }),

  mounted() {
    this.userRol = getUserRole();
    this.get_latest_register();
    this.get_report();
  },

  methods: {
    navigateTo() {
            switch(this.userRol){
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
  },
  get_latest_register(){
    const token = getAuthToken();
    
    const role = getUserRole()
    // let url = ''
    if (role == '1') {
      axios.get('https://ainstructores.adventistasumn.org/api/v1/latest_disciple',{
            headers: {
                  Authorization: `Bearer ${token}`,
                },
          })
          .then((response)=>{
            this.disciple_latest = response.data.discipulos_latest;
            console.log(response.data);
          })
          .catch((error)=>{
            console.log(error);
          })
          .finally(()=>{
            console.log("Finally");
          })
    }else{
      axios.get('https://ainstructores.adventistasumn.org/api/v1/report_graphs_instructor',{
                headers: {
                      Authorization: `Bearer ${token}`,
                    },
              })
              .then((response)=>{
                this.instructor_latest = response.data.instructor_latest;
                this.status_assigned = response.data.status_assigned;
                this.instructores_by_zona = response.data.totalInstructores;
                console.log(`Instructores por zona: ${JSON.stringify(this.instructores_by_zona)}`);
              })
              .catch((error)=>{
                console.log(error);
              })
              .finally(()=>{
                console.log("Finally");
              })
    }
    
      
  },
  get_report(){
    const token = getAuthToken();
    const role = getUserRole();
    if (role == '1') {
      axios.get('https://ainstructores.adventistasumn.org/api/v1/report_graphs_disciple', {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          })
          .then((response) => {
              this.report = response.data.report;
              this.status_assigned = response.data.status_assigned
              this.updateChartLine(this.report)
              
            })

            .catch((error) => {
              console.log(error);
            })
            .finally(() => {
              
            })
    }
   
     
  },
  updateChartLine(report){
    this.chartData= {
        labels: report.map(item => item.d_sexo),
        datasets: [
          {
            label: "Cantidad",
            backgroundColor: "#f87920",
            data: report.map(item => item.cantidad),
          },
          
        ],
      },
      this.chartOptions= {
        responsive: true,
        maintainAspectRatio: false,
      },
    console.log(report);
  },
  
  },
}
</script>
<style>
.btn {
  margin-top: 2rem !important;
  /* margin-bottom: 2rem !important; */
  margin-left: 1rem !important;
  border: none !important;
  /* padding: 1rem 2rem !important; */
  border-radius: 7px !important;
  background-color: #02295a !important;
  color: white !important;
  cursor: pointer !important;
}
.margin-padding{
  /* padding: 1rem 2rem 1rem 2rem; /* Arriba, Derecha, Abajo, Izquierda */
  /*margin: 1rem 2rem 1rem 2rem;  */
  /* padding: 0 5rem 0 5rem ;  */
  margin: 1rem 2rem 0 2rem ; 
  /* margin-bottom: auto */
}
.div_table{
    padding: 1rem 0 1rem 0;
    margin: -2rem 2rem 0 2rem ; /* Arriba, Derecha, Abajo, Izquierda */
}
.div_title_card{
  padding: 1rem 2rem 2rem 2rem;
  margin: 0 2rem 0 2rem
}
.spacer{
  padding: 4rem 0rem 1rem ;
}
</style>