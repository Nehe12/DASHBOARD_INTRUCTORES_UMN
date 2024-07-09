<template >
  <!-- <v-dialog v-model="instructoresModal" fullscreen class="form"> -->
      <!-- <v-container fill-height fluid class="d-flex justify-center align-center"> -->
      <!-- <v-card>
          <v-card-title class=" header-dialog header-background mb-5">
          <v-btn color="white" icon @click="closeModal()">
            <v-icon color="red"> mdi-close</v-icon>
          </v-btn>
          <span>Nuevo Instructor</span>
        </v-card-title>  -->
        <v-container fill-height fluid class="justify-center align-center"> 
          <v-stepper v-model="step" class="form-container">
            <!-- <div class="form-container"> -->
            <!-- Sidebar start -->
            <div class="form-sidebar active">
                    <div class="step">
                      <div class="circle"> 
                        <v-stepper-step  :complete="step > 1"  step="1"></v-stepper-step>
                      </div>
                      <div class="step-content">
                        <span>PASO 1</span> <b>PERSONAL</b>
                        <!-- <v-divider></v-divider> -->
                      </div>
                    </div>
                    <div class="step">
                      <div class="circle"> <v-stepper-step :complete="step > 2" step="2"></v-stepper-step></div>
                      <div class="step-content">
                        <span>PASO 2</span> <b>CONTACTO</b>
                        <!-- <v-divider></v-divider> -->
                      </div>
                    </div>
                    <div class="step">
                      <div class="circle"> <v-stepper-step :complete="step > 3" step="3"></v-stepper-step></div>
                      <div class="step-content">
                        <span>PASO 3</span> <b>DENOMINACIONALES</b>
                        <!-- <v-divider></v-divider> -->
                      </div>
                    </div>
                    <div class="step">
                      <div class="circle"> <v-stepper-step :complete="step > 4" step="4"></v-stepper-step></div>
                      <div class="step-content">
                        <span>PASO 4</span> <b>DISCIPULO</b>
                        
                      </div>
                    </div>
                    <div class="step">
                      <div class="circle"> <v-stepper-step :complete="step > 5" step="5"></v-stepper-step></div>
                      <div class="step-content">
                        <span>PASO 5</span> <b>FINALIZAR</b>
                        <!-- <v-divider></v-divider> -->
                      </div>
                    </div>
            </div>    
            <!-- Sidebar  end -->
            <!-- * Step 1 start -->

            <v-stepper-items>
              <div class="stp ">
              <v-stepper-content step="1" >
                <!-- <div class="stp step-1"> -->
                  <div class="header">
                    <h1 class="title">Personal</h1>
                    <p class="exp">Datos Personales</p>
                  </div>
                  <v-form @submit.prevent="nextStep">
                    <v-menu
                      ref="menu"
                        v-model="menu"
                          :close-on-content-click="false"
                          :return-value.sync="date"
                          transition="scale-transition"
                          offset-y
                          min-width="auto"
                          
                          outlined
                            >
                            <template v-slot:activator="{ on, attrs }">
                              <label>Fecha de Nacimiento</label>
                              <v-text-field
                                v-model="date"
                                prepend-icon="mdi-calendar"
                                readonly
                                v-bind="attrs"
                                v-on="on"
                              ></v-text-field>
                            </template>
                            <v-date-picker
                              v-model="date"
                              no-title
                              scrollable
                            >
                              <v-spacer></v-spacer>
                              <v-btn
                                text
                                color="primary"
                                @click="menu = false"
                              >
                                Cancel
                              </v-btn>
                              <v-btn
                                text
                                color="primary"
                                @click="$refs.menu.save(date)"
                              >
                                OK
                              </v-btn>
                            </v-date-picker>
                    </v-menu>
                  <v-select 
                  v-model="sexoSelect"
                  :items="sexo" 
                  item-text="nombre"
                  :rules="selectSexo"
                  label="Sexo" 
                  
                  ></v-select>
                  
                    <v-text-field 
                    v-model="nombre" :rules="nomRules" label="Nombre(s)" maxlength="30"></v-text-field>
                    <v-text-field 
                    v-model="apellidoP" :rules="apellPRules" label="Apellido Paterno" maxlength="30"></v-text-field>
                    <v-text-field 
                        v-model="apellidoM"  label="Apellido Materno" maxlength="30"></v-text-field>
                    <div class="">
                      <v-btn type="submit" :disabled="!isStep1Complete()" class="next-stp">Siguiente</v-btn>
                    </div>
                  </v-form>
              </v-stepper-content>
            </div>
              <!-- Step 1 end -->
              <!-- * Step 2 start -->
              <div class="stp ">
              <v-stepper-content step="2">
                <div class="header">
                    <h1 class="title">Contacto</h1>
                    <p class="exp">Ingresa tus datos de Contacto</p>
                  </div>
                <v-form @submit.prevent="nextStep">
                  <v-text-field 
                    
                    v-model="direccion" :rules="direccionRules" label="Direccion" maxlength="50"></v-text-field>
                  <v-text-field 
                    
                    v-model="email" type="email" label="Email" maxlength="50"></v-text-field>
                  <v-text-field 
                        
                        v-model="telefono" type="tel" :rules="telefRules" label="Telefono" maxlength="10"></v-text-field>
                  <v-text-field 
                        
                        v-model="colonia" type="text" :rules="coloRules" label="Colonia" maxlength="10"></v-text-field>
                  <v-text-field 
                        
                        v-model="cpostal" type="text" :rules="cpostalRules" label="Codigo Postal" maxlength="10"></v-text-field>
                  <div class="boton">
                    <v-btn @click="prevStep" class="prev-stp">Anterior</v-btn>
                    <v-btn type="submit" :disabled="!isStep2Complete()" class="next-stp">Siguiente</v-btn>
                  </div>
                </v-form>
              </v-stepper-content>
            </div>
              <!-- Step 2 end -->
              <!-- * Step 3 start -->
              <div class="stp " >
              <v-stepper-content step="3">
                <div class="header">
                    <h1 class="title">Denominacionales</h1>
                    <p class="exp">Elige tus datos Denominacionales</p>
                  </div>
                <v-form @submit.prevent="nextStep">
                  <label for="id_campo">Campo</label>
                  <v-select 
                  v-model="id_campo"
                  :items="campos" 
                  item-value="id_campo"
                  item-text="nombre"
                  :rules="selectC"
                  label="Seleccione un Campo" 
                  name:="campoID"
                  
                    
                  ></v-select>
                  <!--  -->
                  <label for="id_distrito">Distrito</label>
                  <v-select 
                  v-model="id_distrito" 
                  :items="distritos" 
                  item-text="nombre"
                  item-value="id_distrito"
                  :rules="selectD"
                  label="Seleccione un Distrito"
                  
                  
                  ></v-select>
                  <!--  -->
                  <label for="id_iglesia">Iglesia</label>
                  <v-select
                  v-model="selectOptionI" 
                  :items="iglesias"
                  item-value="id_iglesia"
                  item-text="nombre" 
                  :rules="selectI"
                  label="Seleccione un Iglesia"
                  
                  
                  ></v-select>
                  <!--  -->
                  <div class="boton">
                  <v-btn @click="prevStep" class="prev-stp">Anterior</v-btn>
                  <v-btn type="submit" :disabled="!isStep3Complete()"  class="next-stp">Siguiente</v-btn>
                  </div>
                </v-form>
              </v-stepper-content>
              </div>
              <!-- Step 3 end -->
              <!-- * Step 4 start -->
              <div class="stp ">
                <v-stepper-content step="4">
                <div class="header">
                    <h1 class="title">Discipulo</h1>
                    <p class="exp">Datos del Discipulo</p>
                  </div>
                <v-form @submit.prevent="nextStep">   
                  <v-menu
                      ref="menu2"
                        v-model="menu2"
                          :close-on-content-click="false"
                          :return-value.sync="d_fechaNacimiento"
                          transition="scale-transition"
                          offset-y
                            min-width="auto"
                            
                            
                            >
                            <template v-slot:activator="{ on, attrs }">
                              <v-text-field
                                v-model="d_fechaNacimiento"
                                prepend-icon="mdi-calendar"
                                readonly
                                label="Fecha de Nacimiento"
                                v-bind="attrs"
                                v-on="on"
                                
                              ></v-text-field>
                            </template>
                            <v-date-picker
                              v-model="d_fechaNacimiento"
                              no-title
                              scrollable
                            >
                              <v-spacer></v-spacer>
                              <v-btn
                                text
                                color="primary"
                                @click="menu2 = false"
                              >
                                Cancel
                              </v-btn>
                              <v-btn
                                text
                                color="primary"
                                @click="$refs.menu2.save(d_fechaNacimiento)"
                              >
                                OK
                              </v-btn>
                            </v-date-picker>
                  </v-menu>     
                  <v-text-field 
                        
                        v-model="d_phone" type="tel" :pattern="/[0-9]/" :rules="d_phoneRules" label="Telefono" maxlength="20"></v-text-field>
                  <v-text-field 
                        
                        v-model="d_nombre" :rules="d_nombreRules" label="Nombre" maxlength="30"></v-text-field>
                  <v-text-field 
                        
                        v-model="d_apellidoPaterno" :rules="d_apellidoPRules" label="Apellido Paterno" maxlength="30"></v-text-field>
                  <v-text-field 
                        
                        v-model="d_apellidoMaterno" label="Apellido Materno" maxlength="30"></v-text-field>
                  <v-text-field 
                        
                        v-model="d_direccion" :rules="d_direccionRules" label="Direccion" maxlength="50"></v-text-field>
                  <v-text-field 
                        
                        v-model="d_email" type="email"  label="Correo Electronico" maxlength="30"></v-text-field>
                  <v-select 
                  v-model="d_sexo"
                  :items="sexo_d" 
                  item-text="nombre"
                  :rules="d_sexoRules"
                  label="Sexo" 
                  

                  ></v-select>
                <div class="boton">
                  <v-btn @click="prevStep" class="prev-stp">Anterior</v-btn>
                  <v-btn type="submit" :disabled="!isStep4Complete()" @click="submitForm()" class="next-stp">Enviar</v-btn>
                </div>
                </v-form>
              </v-stepper-content>
              </div>
              <!-- Step 4 end -->
              <!-- Step 5 start -->
            
              <v-stepper-content step="5" class="stp step-5">
                  <img src="../assets/images/IWG-Spanish-blue.png" alt="" />
                  <div class="header">
                    <h1 class="title"> {{textRegistro}} <br>
                      {{msgmatricula}} {{matricula}}
                    </h1>Gracias por Registrarte
                    <p class="exp">
                      Tu usuario y contraseña es la matricula
                    </p>
                  </div>
                  <input
                    type="button"
                    class="next-stp"
                    @click="closeModal"
                    value="Cerrar"
                    name="boton"
                  />
                  
              </v-stepper-content>
            </v-stepper-items>
          </v-stepper>
        </v-container>
          <!-- </v-container> -->
      <!-- </v-card> -->
  <!-- </v-dialog> -->
</template>

<script>
import axios from 'axios';
export default {
name: "InstructoresBiblicos",

data() {
return {
  step: 1,
  matricula:'',
  textRegistro:'',
  msgmatricula:'',
  instructoresModal:false,
   //Variables Step 1
  date: (new Date(Date.now() - (new Date()).getTimezoneOffset() * 60000)).toISOString().substr(0, 10),
  menu: false,
  sexo:['Masculino','Femenino'],
  sexoSelect:null,
  nombre:'',
  apellidoP:'',
  apellidoM:'',
  edad:'',
  // Variables step 2
  colonia:'',
  direccion:'',
  cpostal:'',
  email:'',
  telefono:'',
  //Variables step3
  id_campo:null,
  id_distrito:null,
  selectOptionI:null,
  // Variables step4
  d_phone:'',
  d_matricula:'',
  d_nombre:'',
  d_apellidoPaterno:'',
  d_apellidoMaterno:'',
  d_colonia:'',
  d_direccion:'',
  d_cpostal:'',
  d_email:'',
  sexo_d:['Masculino', 'Femenino'],
  d_sexo:null,
  d_fechaNacimiento: (new Date(Date.now() - (new Date()).getTimezoneOffset() * 60000)).toISOString().substr(0, 10),
  menu2: false,
  d_edad:'',
  
  //Arreglos para los selects
  campos:[],
  distritos:[],
  iglesias:[],
  //validaciones Step 1
  selectSexo:[
   [v => !!v || 'Debes seleccionar un campo']
   ],
  nomRules: [
    v => !!v || 'El nombre es requerido',
    v => (v && v.length <= 30) || 'El nombre debe tener máximo 30 caracteres',
  ],
  apellPRules: [
    v => !!v || 'El apellido paterno es requerido',
    v => (v && v.length <= 30) || 'El sexo apellido tener máximo 30 caracteres',
  ],
 
  //Validaciones Step 2
 
  direccionRules: [
    v => !!v || 'La direccion es requerida',
    v => (v && v.length <= 40) || 'La direccion debe tener máximo 40 caracteres',
  ],
  // coloRules
  coloRules: [
    v => !!v || 'La colonia es requerida',
    v => (v && v.length <= 40) || 'La colonia debe tener máximo 40 caracteres',
  ],
  // cpostalRules
  cpostalRules: [
    v => !!v || 'El codigo postal es requerido',
    v => (v && v.length <= 40) || 'El codigo debe tener máximo 40 caracteres',
  ],
  emailRules: [
    // v => !!v || 'El correo electrónico es requerido',
    v => /.+@.+\..+/.test(v) || 'El correo electrónico debe ser válido',
  ],
  telefRules: [
    v => !!v || 'El número de telefono es requerido',
    v => (v && v.length <= 10) || 'El número de telefono debe tener máximo 20 caracteres',
  ],
  //Validacion step 3
   selectC:[
   [v => !!v || 'Debes seleccionar un campo']
   ],
   selectD:[
   [v => !!v || 'Debes seleccionar un distrito']
   ],
   selectI:[
   [v => !!v || 'Debes seleccionar un iglesia']
   ],
   //Validacion step 4
  
   d_phoneRules: [
    v => !!v || 'El telefono es requerido',
    v => (v && v.length <= 20) || 'El telefono debe tener máximo 10 caracteres',
  ],
  
  d_nombreRules: [
    v => !!v || 'El nombre es requerido',
    v => (v && v.length <= 30) || 'El nombre debe tener máximo 30 caracteres',
  ],
  d_apellidoPRules: [
    v => !!v || 'El apellido paterno es requerido',
    v => (v && v.length <= 30) || 'El apellido debe tener máximo 30 caracteres',
  ],

  d_direccionRules: [
    v => !!v || 'La dirección es requerida',
    v => (v && v.length <= 50) || 'La direccion  debe tener máximo 50 caracteres',
  ],
 
  d_emailRules: [
    // v => !!v || 'El correo electrónico es requerido',
    v => /.+@.+\..+/.test(v) || 'El correo electrónico debe ser válido',
  ],
  d_sexoRules:[
   [v => !!v || 'Debes seleccionar un campo']
   ],
  
};
},
mounted() {
 this.getAllCampos();
this.getDistritoByCampo();
this.getIglesiasByDistrito();
},
watch:{
id_campo(newVal) {
if (newVal !== null) {
  this.getDistritoByCampo();
}
},
id_distrito(newVal){
if(newVal!==null){
  this.getIglesiasByDistrito();
}
}
},
methods: {
nextStep() {
  this.step++;
},
prevStep() {
  this.step--;
},
isStep1Complete(){
  return this.sexoSelect && this.nombre && this.apellidoP && this.date ;
},
isStep2Complete(){
  return   this.direccion  && this.colonia && this.cpostal && this.telefono;
},
isStep3Complete(){
  return this.id_campo && this.id_distrito && this.selectOptionI;
},
isStep4Complete(){
  return this.d_phone && this.d_nombre && this.d_apellidoPaterno  
  && this.d_direccion  && this.d_sexo && this.d_fechaNacimiento;
},
submitForm() {
  // Aquí puedes enviar los datos del formulario a través de una solicitud a la API
  // console.log(this.formData);
  this.guardarInstructor();
},
guardarInstructor() {
  // Agrega aquí la lógica para enviar los datos al servidor utilizando Axios y FormData
   const formData = new FormData();
   //Tabla INstructores //Tabla Usuario
   formData.append('sexo', this.sexoSelect);
   formData.append('fechaNacimiento', this.date);
   formData.append('direccion', this.direccion);
   formData.append('id_campo', this.id_campo);
   formData.append('id_distrito', this.id_distrito);
   formData.append('id_iglesia', this.selectOptionI);
   formData.append('nombre', this.nombre);
   formData.append('a_paterno', this.apellidoP);
   formData.append('a_materno', this.apellidoM);
   formData.append('email', this.email);
   formData.append('celular', this.telefono);
   formData.append('colonia', this.colonia);
   formData.append('cpostal', this.cpostal);
   //tabla discipulos
   formData.append('d_phone',this.d_phone);
   formData.append('d_nombre',this.d_nombre);
   formData.append('d_apellidoPaterno',this.d_apellidoPaterno);
   formData.append('d_apellidoMaterno',this.d_apellidoMaterno);
   formData.append('d_direccion',this.d_direccion);
   formData.append('d_email',this.d_email);
   formData.append('d_sexo',this.d_sexo);
   formData.append('d_fechaNacimiento',this.d_fechaNacimiento);
  console.log(formData);
  axios.post('https://ainstructores.adventistasumn.org/api/v1/instructores',formData)
  .then(res => {
    this.matricula = res.data.matricula;
    this.textRegistro = res.data.msg;
    this.msgmatricula = res.data.msgmatricula;
    // this.$router.push({ name: 'Unión'});
    console.log(this.textRegistro);
  })
  .catch(err => {
    console.log(err);
  })
},
getAllCampos(){
    axios.get('https://ainstructores.adventistasumn.org/api/v1/campos')
    .then(response =>{
      this.campos = response.data.campos;
    })
    .catch(error => {
      console.log(error);
    })
},
getDistritoByCampo(){
  if(this.id_campo){
    const url=`https://ainstructores.adventistasumn.org/api/v1/instructores/create?id_campo=${this.id_campo}`
  axios.get(url)
  .then( response=>{
    this.distritos = response.data.distritos;
  })
  .catch(error =>{
    console.log(error);
  })
  }
},
getIglesiasByDistrito(){
  if(this.id_distrito){
    axios.get(`https://ainstructores.adventistasumn.org/api/v1/instructores/create?id_distrito=${this.id_distrito} `)
  .then( response=>{
    this.iglesias = response.data.iglesias;
  })
  .catch(error =>{
    console.log(error);
  })
  }
},
closeModal(){
  this.instructoresModal = false;
}

},


};
</script>

<style>
:root {
--Marine-blue: hsl(213, 96%, 18%);
--Purplish-blue: hsl(243, 100%, 62%);
--Pastel-blue: hsl(228, 100%, 84%);
--Light-blue: hsl(206, 94%, 87%);
--Strawberry-red: hsl(354, 84%, 57%);

--Cool-gray: hsl(231, 11%, 63%);
--Light-gray: hsl(229, 24%, 87%);
--Magnolia: hsl(217, 100%, 97%);
--Alabaster: hsl(231, 100%, 99%);
--White: hsl(0, 0%, 100%);
}
* {
box-sizing: border-box;
font-family: "Ubuntu", sans-serif;
padding: 0;
margin: 0;
}
.hidden {
display: none;
}
img {
max-width: 100%;
}
/* body {
background-color: var(--Magnolia); 
display: flex;
align-items: center;
justify-content: center;
min-height: 100vh;
} */

a{
text-align: center;
display: inline-block;
width: 100%;
font-family: "Ubuntu", sans-serif;
color:  var(--Cool-gray);
}
/* .form {
width: 900px;
background-color: var(--White);
border-radius: 1rem;
box-shadow: 0px 0px 2px black;
} */
.form-container {
display: flex;
padding: 1rem;
}
.form-sidebar {
background-image: url("../assets/images/imagenpral.png");
background-repeat: no-repeat;
border-radius: 1rem;
width: 400px;
height: 750px;
padding: 3rem 2rem;
display: flex;
flex-direction: column;
gap: 2rem;
}
.circle {
width: 40px;
height: 40px;
border: 2px solid var(--White);
border-radius: 50%;
display: flex !important;
align-items: center !important;
justify-content: center !important;
color: var(--White) !important;
font-weight: 700 !important;
}
.active .circle {
background-color: var(--Light-blue) !important;
color: var(--Marine-blue) !important;
}
.err {
border: 2px solid var(--Strawberry-red) !important;
}
.step {
display: flex;
align-items: center;
gap: 0.8rem;
}
.step-content {
display: flex;
flex-direction: column;
gap: 0.2rem;
}
.step-content span {
text-transform: uppercase;
color: var(--Light-gray);
font-size: 13px;
}
.step-content b {
text-transform: uppercase;
color: var(--White);
}
.stp {
display: flex;
flex-direction: column;
justify-content: center;
}
.stp .header {
margin-bottom: auto;
padding-top: 1 rem;
line-height: 2 rem;
}
.header .title {
color: var(--Marine-blue);
}
.header .exp {
color: var(--Cool-gray);
}
.next-stp {
margin-top: 2rem;
margin-bottom: 2rem;
margin-left: 1rem;
border: none;
padding: 1rem 2rem;
border-radius: 7px;
background-color: var(--Marine-blue) !important;
color: white !important;
cursor: pointer;
}
.prev-stp {
margin-top: 2rem;
margin-bottom: 2rem;
margin-left: 1rem;
border: none;
padding: 1rem 2rem;
border-radius: 7px;
background-color: var(--Marine-blue) !important;
color: white !important;
cursor: pointer;
}
/* STEP 1 */
.step-1 {
display: flex;


width: 90%;
}
/* revisar: 1; */
.step-1 form {
display: flex;
flex-direction: column;
flex: 1;
justify-content: center;
gap: 1rem;
}
.label {
color: var(--Marine-blue);
display: flex;
align-items: center;
justify-content: space-between;
}

.step-1 form input {
padding: 1rem;
border: 1px solid var(--Cool-gray);
border-radius: 7px;
font-weight: 500;
font-size: 1rem;
}

.step-1 form select {
padding: 1rem;
border: 1px solid var(--Cool-gray);
border-radius: 7px;
font-weight: 500;
font-size: 1rem;
}
.step-1 form input:focus {
outline-color: var(--Purplish-blue);
}

.step-1 form select:focus {
outline-color: var(--Purplish-blue);
}
form input::placeholder {
font-weight: 500;
font-size: 1rem;
font-family: inherit;
}
form select::placeholder {
font-weight: 500;
font-size: 1rem;
font-family: inherit;
}

form .error {
display: none;
color: var(--Strawberry-red);
font-size: 0.9rem;
font-weight: 700;
}

/* STEP 2 */
.step-2 {
display: none;

width: 90%;
}
/* revisar: 2; */
.step-2 form {
display: flex;
flex-direction: column;
flex: 1;
justify-content: center;
gap: 1rem;
}
.label {
color: var(--Marine-blue);
display: flex;
align-items: center;
justify-content: space-between;
}
.step-2 form input {
padding: 1rem;
border: 1px solid var(--Cool-gray);
border-radius: 7px;
font-weight: 500;
font-size: 1rem;
}
.step-2 form input:focus {
outline-color: var(--Purplish-blue);
}
form input::placeholder {
font-weight: 500;
font-size: 1rem;
font-family: inherit;
}
form select::placeholder {
font-weight: 500;
font-size: 1rem;
font-family: inherit;
}
form .error {
display: none;
color: var(--Strawberry-red);
font-size: 0.9rem;
font-weight: 700;
}
/* STEP 3 */
.step-3 {
display: none;
width: 90%;
}
.step-3 form {
display: flex;
flex-direction: column;
flex: 1;
justify-content: center;
gap: 1rem;
}
.label {
color: var(--Marine-blue);
display: flex;
align-items: center;
justify-content: space-between;
}

.step-3 form select {
padding: 1rem;
border: 1px solid var(--Cool-gray);
border-radius: 7px;
font-weight: 500;
font-size: 1rem;
}

.step-3 form select:focus {
outline-color: var(--Purplish-blue);
}

form select::placeholder {
font-weight: 500;
font-size: 1rem;
font-family: inherit;
}
form .error {
display: none;
color: var(--Strawberry-red);
font-size: 0.9rem;
font-weight: 700;
}
/* STEP 4 */
.step-4 {
display: none;


width: 90%;
}
/* revisar: 1; */
.step-4 form {
display: flex;
flex-direction: column;
flex: 1;
justify-content: center;
gap: 1rem;
}
.label {
color: var(--Marine-blue);
display: flex;
align-items: center;
justify-content: space-between;
}

.step-4 form input {
padding: 1rem;
border: 1px solid var(--Cool-gray);
border-radius: 7px;
font-weight: 500;
font-size: 1rem;
}

.step-4 form select {
padding: 1rem;
border: 1px solid var(--Cool-gray);
border-radius: 7px;
font-weight: 500;
font-size: 1rem;
}
.step-4 form input:focus {
outline-color: var(--Purplish-blue);
}

.step-4 form select:focus {
outline-color: var(--Purplish-blue);
}
form input::placeholder {
font-weight: 500;
font-size: 1rem;
font-family: inherit;
}
form select::placeholder {
font-weight: 500;
font-size: 1rem;
font-family: inherit;
}

form .error {
display: none;
color: var(--Strawberry-red);
font-size: 0.9rem;
font-weight: 700;
}

/* step 5 */
/* .step-5 {
display: none;
align-items: center;
width: 90%;
text-align: center;
justify-content: center;
margin: auto;
} */
.step-5{
display: flex;
flex-direction: column;
flex: 1;
justify-content: center;
gap: 1rem;
}
.step-5 button {
display: none;
}
/* SWITCH classes */
.switcher {
background-color: var(--Magnolia);
display: flex;
align-items: center;
gap: 0.5rem;
padding: 0.5rem;
margin-bottom: 5rem;
justify-content: center;
}
.switch {
position: relative;
display: inline-block;
width: 50px;
height: 24px;
}

/* Hide default HTML checkbox */
.switch input {
opacity: 0;
width: 0;
height: 0;
}

/* The slider */
.slider {
position: absolute;
cursor: pointer;
top: 0;
left: 0;
right: 0;
bottom: 0;
background-color: var(--Marine-blue);
-webkit-transition: 0.4s;
transition: 0.4s;
}

.slider:before {
position: absolute;
content: "";
height: 16px;
width: 16px;
left: 4px;
bottom: 4px;
background-color: white;
-webkit-transition: 0.4s;
transition: 0.4s;
}

input:checked + .slider:before {
-webkit-transform: translateX(26px);
-ms-transform: translateX(26px);
transform: translateX(26px);
}

/* Rounded sliders */
.slider.round {
border-radius: 34px;
}

.slider.round:before {
border-radius: 50%;
}

/* //esitar estilos de vuetify */
.v-application--is-ltr .v-stepper__step__step{
margin-right: 0px !important;
}
.v-sheet.v-stepper:not(.v-sheet--outlined) {
box-shadow: none !important;
border-radius:2rem;
}

.v-application--wrap {
flex: 1 1 auto;
backface-visibility: hidden;
display: flex;
flex-direction: column;
min-height: 100vh;
max-width: 100%;
position: relative;
/* margin-top: 10rem; */
margin-bottom: -30rem;
}
.theme--light.v-application {
background: #FFFFFF;
color: rgba(0, 0, 0, 0.87);
border-radius: 1rem !important;
padding-bottom: 25rem;
}

@media screen and (max-width: 800px) {
body {
  position: relative;
}
.a{
 text-align: center;
 display: inline-block;
 width: 100%;
 font-family: "Ubuntu", sans-serif;
 color:  var(--Cool-gray);
}
.next-stp,
.prev-stp {
  margin-top: 0.5rem; 
  margin-left: 0; 
  display:grid;
}
.form-sidebar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background-image: url("../assets/images/orando.jpg");
  flex-direction: row;
  height: 300px;
  background-size: cover;
  width: 100%;
  align-items: flex-start;
  justify-content: center;
  z-index: -1;
}
.step-content {
  display: none;
}
.form {
  position: absolute;
  top: 15%;
  max-width: 375px;
  background-color: white;
}
.form-container {
  padding: 2rem;
}
.btns {
  margin-bottom: 30 ;
  position: fixed;
  bottom: 0;
  background-color: white;
  right: 0;
  left: 0;
  height: 100px;
  padding-inline: 1rem;
}
.step-1 .btns button {
  margin: auto 0 auto auto;
}

.step-2 form {
  flex-direction: column;
  gap: 0.5rem;
}

.plan-card {
  width: 100%;
  height: 100px;
  flex-direction: row;
  justify-content: flex-start;
  gap: 1rem;
  align-items: center;
}
.stp {
  gap: 1rem;
  width: 100%;
}
.stp .header {
  padding-top: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  line-height: 1.5rem;
}
.switcher {
  margin: 2rem 0;
}
.v-btn:not(.v-btn--round).v-size--default {
margin: 8px;
height: 36px;
min-width: 64px;
padding: 0 16px;
}
.boton{
  padding-top:4rem;
  display:inline-flex !important;
}
}
.theme--ligth .v-btn.v.btn--hasbg{
background-color: var(--Marine-blue);
}
</style>