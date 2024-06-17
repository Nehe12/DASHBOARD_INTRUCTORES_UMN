import Vue from 'vue';
import Vuetify from 'vuetify/lib/framework';
import { VueMaterial } from 'vue-material';
import 'vue-material/dist/vue-material.min.css'

Vue.use(Vuetify,Vue,VueMaterial);

export default new Vuetify({
    icons: {
        iconfont: 'mdi',
      },
});
