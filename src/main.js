import Vue from 'vue'
import App from './App.vue'
import vuetify from './plugins/vuetify'
import routes from './router/router'
import VueRouter from 'vue-router';
// import 'vue-material/dist/vue-material.min.css';
// import 'vue-material/dist/theme/default.css';
import VueMaterial from 'vue-material';
//import './assets/scss/material-dashboard.scss';
import '@/assets/scss/material-dashboard.scss';
export const EventBus = new Vue();
Vue.config.productionTip = false

Vue.use(VueRouter);
Vue.use(VueMaterial);
const router = new VueRouter({
  routes,
  mode:'history'
})

new Vue({
  vuetify,
  render: h => h(App),
  router
}).$mount('#app')
