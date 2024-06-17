<!-- <template>
    <div>
      <v-data-table
        :headers="headers"
        :items="items"
        :items-per-page="5"
        class="elevation-2"
        :header-props="tableHeaderColor"
      >
       
      </v-data-table>
    </div>
  </template>
  
  <script>
  export default {
    name: "SimpleTable",
    props: {
      tableHeaderColor: {
        type: String,
        default: "green", 
      },
      items: {
      type: Array,
      required: true,
    },
    },
    data() {
      return {
        headers: [
        { text: 'Nombre', value: 'nombre' },
          { text: 'Apellido', value: 'a_paterno' },
          { text: 'Dirección', value: 'direccion' },
          { text: 'Matricula', value: 'i_matricula' },
          { text: 'Fecha de Registro', value: 'created_at' },
        ],
        
      };
    },
    computed: {
      headerProps() {
        return {
          color: this.tableHeaderColor,
        };
      },
    },
  };
  </script>
  
  <style scoped>
  .text-left {
    text-align: left;
  }
  .font-weight-bold {
    font-weight: bold;
  }
  </style>
   -->

   <template>
    <div class="div_table">
      <md-table v-model="table_items" :table-header-color="tableHeaderColor" >
        <md-table-row slot="md-table-row" slot-scope="{ item }">
          <md-table-cell md-label="Nombre">{{ item.nombre }}</md-table-cell>
          <md-table-cell md-label="Apellido Paterno">{{ item.a_paterno }}</md-table-cell>
          <md-table-cell md-label="Dirección">{{ item.direccion }}</md-table-cell>
          <md-table-cell md-label="Matricula">{{ item.i_matricula }}</md-table-cell>
          <md-table-cell md-label="Fecha de Registro">{{ item.created_at }}</md-table-cell>
        </md-table-row>
      </md-table>
    </div>
  </template>
  
  <script>
  export default {
    name: "SimpleTable",
    props: {
      tableHeaderColor: {
        type: String,
        default: "green",
      },
      items: {
      type: Array,
      required: true,
    },
    },
    data() {
      return {
        table_items: this.items.slice(),
      };
    },
    watch:{
      items(new_items) {
      this.table_items = new_items.slice(); // Update tableItems whenever items prop changes
    },
    }
  };
  </script>
  <style>
  .div_table{
    padding: 1rem 0 1rem 0;
    margin: -2rem 2rem 0 2rem ; /* Arriba, Derecha, Abajo, Izquierda */
  }
</style>
  