import '@babel/polyfill'
import { login ,logout} from "./login1"
import { displayMap } from './mapbox1'

const mapbox=document.getElementById('map')
const loginform=document.querySelector('.form')
const logoutbtn=document.querySelector('.nav__el--logout')


if (mapbox){
const locations=JSON.parse(mapbox.dataset.locations)
displayMap(locations)
}
if(loginform){
loginform.addEventListener('submit',e=>{
    e.preventDefault()
    const email= document.getElementById('email').value 
    const password= document.getElementById('password').value 

    login(email,password)

 })
}
if(logoutbtn)logoutbtn.addEventListener('click',logout)