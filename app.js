const app = Vue.createApp({
  data() {
    return {
      search: "",
      selectedRegion: "All",
      places: [
        { name: "Paris", region: "Europe", description: "City of lights and romance." },
        { name: "Tokyo", region: "Asia", description: "Modern city with traditional culture." },
        { name: "New York", region: "America", description: "The city that never sleeps." },
        { name: "Rome", region: "Europe", description: "Historic city with ancient ruins." },
        { name: "Bangkok", region: "Asia", description: "Vibrant street life and temples." }
      ]
    }
  },
  computed: {
    filteredPlaces() {
      return this.places.filter(place => {
        const matchesSearch = place.name.toLowerCase().includes(this.search.toLowerCase())
        const matchesRegion = this.selectedRegion === "All" || place.region === this.selectedRegion
        return matchesSearch && matchesRegion
      })
    }
  }
})

app.mount('#app')
