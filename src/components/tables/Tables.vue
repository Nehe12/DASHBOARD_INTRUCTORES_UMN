<template>
    <div>
      <md-table v-model="table_items" :table-header-color="tableHeaderColor">
        <md-table-row slot="md-table-row" slot-scope="{ item }">
        <md-table-cell md-label="Nombre">{{ item.d_nombre }}</md-table-cell>
        <md-table-cell md-label="Apellido Paterno">{{ item.d_apellidoPaterno }}</md-table-cell>
        <md-table-cell md-label="Dirección">{{ item.d_direccion }}</md-table-cell>
        <md-table-cell md-label="Matricula">{{ item.d_matricula }}</md-table-cell>
        <md-table-cell md-label="Created_at">{{ item.created_at }}</md-table-cell>
        </md-table-row>
      </md-table>
    </div>
  </template>
  
  <script>
  export default {
    name: "simple-table",
    props: {
      data: {
      type: Array,
      required: true,
    },
      tableHeaderColor: {
        type: String,
        default: "",
      },
    },
    data() {
      return {
        table_items: this.data.slice(),
      };
    },
    watch:{
      items(new_items) {
      this.table_items = new_items.slice(); 
    },
    }
  };
  </script>
  