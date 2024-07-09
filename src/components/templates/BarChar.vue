<template>
    <Bar :data="chartData" :chart-options="chartOptions"  :key="componentKey" data-background-color="green"
    :width="width"
    :height="height"
    />
</template>

  <script >
  import { Bar } from 'vue-chartjs';
//   import * as chartConfig from '../../utils/graph_bar.js';
  import {
    Chart as ChartJS,
    Title,
    Tooltip,
    Legend,
    BarElement,
    CategoryScale,
    LinearScale
  } from 'chart.js'

  ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

  export default {
    name: 'BarChar',
    components: {
      Bar
    },
    props: {
        status_assigned: {
        type: Array,
        default: () => []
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
    watch: {
        status_assigned: {
        deep: true,
        handler() {
            if (this.status_assigned.length > 0) {
            this.chartData.labels = this.status_assigned.map(item => item.status_name);
            this.chartData.datasets[0].data = this.status_assigned.map(item => item.total);
            this.componentKey += 1;
            }
        }
        }
    },
    data() {
        const chartData = {
            // labels: this.status_assigned.map(item => item.d_sexo),
            labels:[],
            datasets: [
            {
                
                backgroundColor: ['#06AFAD','#5B058C','#BE4006'],
                // data: this.report.map(item => item.cantidad),
                data:[],
                label: 'Cantidad',
            }
            ]
        };

        console.log('chartData:', chartData); // Añade esta línea

        return {
            componentKey: 0,
            chartData,
            chartOptions: {
            responsive: true,
            maintainAspectRatio: true
            }
        }
    }
    //   return chartConfig
  }
  </script>