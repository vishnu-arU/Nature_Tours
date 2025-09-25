

export const displayMap=locations=>{

mapboxgl.accessToken = 'pk.eyJ1IjoiYWxwaGEtZm9yZXZlciIsImEiOiJjbWZ3bmlmNzMwMHhuMnFzZnN0YjE4YzdsIn0.Mt5V4FCvZTBmmJz-wTuAFA';

const map = new mapboxgl.Map({
  container: 'map',
  style: 'mapbox://styles/alpha-forever/cmfwoeo3v00dh01r06xci553e',
//   center: [77.5946, 12.9716], 
  // zoom: 9
  scrollZoom:false
});
const bounds=new mapboxgl.LngLatBounds()
locations.forEach(loc=> {
  const el=document.createElement('div')
  el.className='marker'

  new mapboxgl.Marker({
    element:el,
    anchor:'bottom'
  }).setLngLat(loc.coordinates).addTo(map)

  new mapboxgl.Popup({
    offset:30
  }).setLngLat(loc.coordinates).setHTML(`<p>Day${loc.day}:${loc.description}</p>`).addTo(map)

  bounds.extend(loc.coordinates)
  
});

map.fitBounds(bounds,{
  padding:{
    top:200,
    bottom:150,
    left:100,
    right:100
  }
})

}
