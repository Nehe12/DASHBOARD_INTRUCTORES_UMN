<template>
    <div class="spacer">
      <div class="md-layout">
        <div class="md-layout-item md-medium-size-100 md-size-66 ">
          <EditProfileForm data-background-color="green" :id="id_usuario"> </EditProfileForm>
        </div>
        <div class="md-layout-item md-medium-size-100 md-size-33 ">
          <UserCard :id="id_usuario"> </UserCard>
        </div>
      </div>
    </div>
  </template>
  
<script>
import   UserCard  from './UserProfile/UserCard.vue';
import  EditProfileForm  from './UserProfile/EditedProfileForm.vue';
//   import { EditProfileForm, UserCard } from '@views';
  
  export default {
    components: {
      EditProfileForm,
      UserCard,
    },
    data(){
      return {
        id_usuario: this.$route.params.id,
      }
    }
  };
  </script>
<style>
  .spacer{
    padding-top: 4.5rem;
  }
</style>