if (!Array.isArray(coordinates) || coordinates.length !== 2) {
  const mapEl = document.getElementById("map");
  if (mapEl) {
    mapEl.textContent = "Map location unavailable for this listing.";
  }
} else {
  mapboxgl.accessToken = mapToken;
  const map = new mapboxgl.Map({
    container: "map", // container ID
    center: coordinates, // starting position [lng, lat]. Note that lat must be set between -90 and 90
    zoom: 9, // starting zoom
  });
  map.addControl(new mapboxgl.NavigationControl());
  map.scrollZoom.disable();
  map.on("style.load", () => {
    map.setFog({}); // Set the default atmosphere style
  });

  const marker1 = new mapboxgl.Marker({color:"red"})
    .setLngLat(coordinates)
    .addTo(map);
}