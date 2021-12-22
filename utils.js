let token = ''
let curip = ''
// url = 'dcmLogin/login',
// userName = 'app',
// password = 'App123321'
export const getLoginFetch = async ({ url = '', userName = '', password = '', ip = '' }) => {
  curip = ip
  const baseUrl = `http://${curip}:8080/` + url
  console.log('userName', userName)
  console.log('baseUrl', baseUrl)
  let formdata = new FormData();
  formdata.append("userName", userName);
  formdata.append("password", password);

  return fetch(baseUrl, {
    method: 'POST',
    headers: {
      // 'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: formdata
  })
    .then((response) => {
      console.log('response', response)
      return response.json()
    })
    .then((responseJson) => {
      console.log('responseJson', responseJson)
      if (responseJson?.resultCode === 0) {
        token = responseJson.data['X-Auth-Token']
        console.log('token', token)
      }
      return responseJson;
    })
    .catch((error) => {
      console.error(error);
    });
}

export const getFetch = (url = '', navigation) => {
  const baseUrl = `http://${curip}:8080/` + url
  return fetch(baseUrl, {
    headers: {
      'X-Auth-Token': token
    }
  })
    .then((response) => response.json())
    .then((responseJson) => {
      if (responseJson?.resultCode === 401) {
        navigation.navigate('Login')
      }
      return responseJson;
    })
    .catch((error) => {
      console.error(error);
    });
}

export const postFetch = (url = '', formdata, navigation) => {
  const baseUrl = `http://${curip}:8080/` + url
  return fetch(baseUrl, {
    method: 'POST',
    headers: {
      'X-Auth-Token': token
    },
    body: formdata
  })
    .then((response) => response.json())
    .then((responseJson) => {
      if (responseJson?.resultCode === 401) {
        navigation.navigate('Login')
      }
      return responseJson;
    })
    .catch((error) => {
      console.error(error);
    });
}