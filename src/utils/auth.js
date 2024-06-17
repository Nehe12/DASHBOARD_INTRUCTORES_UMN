
//Guardar token y role
const TOKEN_KEY = 'auth_token';
const ROLE_KEY = 'user_role'
const ID_CAMPO_KEY = 'id_campo'
const ID_DISTRITO_KEY = 'id_distrito'

export function setAuthToken(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function getAuthToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function removeAuthToken() {
  localStorage.removeItem(TOKEN_KEY);
}

export function isAuthenticated() {
  return !!getAuthToken();
}

//Funcion de roles
export function setUserRole(role) {
  localStorage.setItem(ROLE_KEY, role);
}

export function getUserRole() {
  return localStorage.getItem(ROLE_KEY);
}

export function removeUserRole() {
  localStorage.removeItem(ROLE_KEY);
}

//Funcion de id_campo
export function setIdCampo(id_campo) {
  localStorage.setItem(ID_CAMPO_KEY, id_campo);
}

export function getIdCampo() {
  return localStorage.getItem(ID_CAMPO_KEY);
}

export function removeIdCampo() {
  localStorage.removeItem(ID_CAMPO_KEY);
}


//Funcion de id_distrito
export function setIdDistrito(id_distrito) {
  localStorage.setItem(ID_DISTRITO_KEY, id_distrito);
}

export function getIdDistrito() {
  return localStorage.getItem(ID_DISTRITO_KEY);
}

export function removeIdDistrito() {
  localStorage.removeItem(ID_DISTRITO_KEY);
}