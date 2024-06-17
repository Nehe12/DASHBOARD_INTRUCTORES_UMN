<template>
    
      <v-card color="white"> <!-- Cambia "primary" por el color que desees -->
        <v-card-title class="headline white--text">
          Cambiar contraseña
        </v-card-title>
        <v-card-text>
          <v-form @submit.prevent="changePassword">
            <v-text-field
              v-model="current_password"
              name="current_password"
              label="Contraseña actual"
              type="text"
              required
            ></v-text-field>
            <label :style="{ color: 'red' }">{{ responseData }}</label>
            <v-text-field
              v-model="new_password"
              label="Nueva contraseña"
              :type="showPasswordNu ? 'text' : 'password'"
              name="new_password"
              required
              append-icon="mdi-eye"
  @click:append="showPasswordNu = !showPasswordNu"
            ></v-text-field>
            <v-text-field
              v-model="confirmPassword"
              label="Confirmar nueva contraseña"
              :type="showconfirmPassword ? 'text' : 'password'"
              required
              append-icon="mdi-eye"
  @click:append="showconfirmPassword = !showconfirmPassword"
            ></v-text-field>
            <v-alert
                v-if="passNoCoincide"
                color="error"
                outlined
              >
                Las contraseñas no coinciden
              </v-alert>
          </v-form>
        </v-card-text>
        <v-card-actions>
          <!-- <v-btn color="primary" @click="dialogOpen = false">Cancelar</v-btn> -->
          <v-btn color="primary" :disabled="!current_password.trim() || !new_password.trim() || !confirmPassword.trim()" @click="changePassword">Cambiar contraseña</v-btn>
        </v-card-actions>
      </v-card>
 
</template>

<script>
import axios from 'axios';
import {getAuthToken} from '@/utils/auth';
export default {
    name: 'ChangePassword',

    data() {
        return {
          // dialogOpen: false,
          responseData:'',
          responseError:'',
          current_password: '',
          new_password: '',
          confirmPassword: '',
          passNoCoincide:false,
          showPasswordAn: false,
          showPasswordNu: false,
          showconfirmPassword: false,
        };
    },

    mounted() {
    },

    methods: {
        
        changePassword(){
          if(this.new_password !== this.confirmPassword){
            this.passNoCoincide=true;
             setTimeout(() => {
             this.passNoCoincide = false;
             }, 2000);
            return;
          }
        
          const requestData ={
            current_password: this.current_password,
            new_password: this.new_password,
          };
          const token = getAuthToken();
          axios.put('https://ainstructores.adventistasumn.org/api/v1/changePassword',requestData,{
            headers:{
              Authorization: `Bearer ${token}`,
            },
          })
          .then((response)=>{
            this.responseData = response.data.message;
            // this.dat = response.data.message;
            alert(this.responseData);
            // alert(this.responseData);
            if (this.responseData === 'Contraseña Actualizada Correctamente' ) {
              this.$emit("close");
            }
            // console.log(response);
            // this.$emit("close");
          })
          .catch((err)=>{
            this.responseError = err.data.message;
            // console.log(error);
            console.log(this.responseError);
          });
          this.antiguaPassword='';
          //  this.nuevaPassword='';
          //  this.confirmPassword='';
        }
    },
};
</script>

<style scoped>

</style>