<template>
    <ChartLine
      :chart-options="chartOptions"
      :data="chartData"
      :chart-id="chartId"
      
      :plugins="plugins"
      :css-classes="cssClasses"
      :styles="styles"
      :width="width"
      :height="height"
      :key="componentKey"
    />
    <!-- <ChartLine
      :chart-options="chartOptions"
      :data="chartData"
      :chart-id="chartId"
      :dataset-id-key="datasetIdKey"
      :plugins="plugins"
      :css-classes="cssClasses"
      :styles="styles"
      :width="width"
      :height="height"
      :key="componentKey"
    /> -->
  </template>
  
  <script>
  import { Line as ChartLine } from 'vue-chartjs';
  import {
    Chart as ChartJS,
    Title,
    Tooltip,
    Legend,
    LineElement,
    LinearScale,
    CategoryScale,
    PointElement
  } from 'chart.js';
  
  ChartJS.register(
    Title,
    Tooltip,
    Legend,
    LineElement,
    LinearScale,
    CategoryScale,
    PointElement,
  );
  
  export default {
    name: 'LineChart',
    components: {
      ChartLine
    },
    props: {
      instructores_by_zona: {
        type: Array,
        default: () => []
      },
      chartId: {
        type: String,
        default: 'line-chart'
      },
      /*datasetIdKey: {
        type: String,
        default: 'label'
      },*/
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
    data() {
      return {
        componentKey: 0,
        chartData: {
          labels: [],
          datasets: [
            {
              backgroundColor: ['#05409A','#03AD96','#65AD03','#420590','#03AD60','#05409A','#03AD96','#65AD03','#420590','#03AD60'],
              data: [],
               label:[]
            }
          ]
        },
        chartOptions: {
          responsive: true,
          maintainAspectRatio: true
        }
      };
    },
    watch: {
      instructores_by_zona: {
        immediate: true,
        deep: true,
        handler(instructores_by_zona) {
          if (instructores_by_zona.length > 0) {
            this.chartData.labels = instructores_by_zona.map(item => item.nombre);
            this.chartData.datasets[0].data = instructores_by_zona.map(item => item.cantidad);
            //this.chartData.datasets[0].label = instructores_by_zona.map(item => item.nombre);
            this.componentKey += 1;
          }
        }
      }
    }
  };
  </script>
  