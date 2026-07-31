const places = [
  {
    name: "한국교원대",
    category: "대학",
    emoji: "🎓",
    lat: 36.6098,
    lng: 127.3599,
    description: "나의 대학교. 교육을 배우고 성장한 소중한 공간."
  },
  {
    name: "미호강",
    category: "자연 · 휴식",
    emoji: "🌊",
    lat: 36.6232,
    lng: 127.3511,
    description: "산책과 힐링을 즐기던 강변. 바람 맞으며 쉬어가던 곳."
  },
  {
    name: "오송 PC Tag",
    category: "PC방 · 취미",
    emoji: "🎮",
    lat: 36.6245,
    lng: 127.3310,
    description: "친구들과 함께 시간을 보내던 추억의 게임 공간."
  },
  {
    name: "목천중학교",
    category: "직장",
    emoji: "🏫",
    lat: 36.7850,
    lng: 127.2950,
    description: "지금 일하고 있는 직장. 매일 오가며 가르치고 배우는 공간."
  },
  {
    name: "조치원역",
    category: "교통 · 역",
    emoji: "🚉",
    lat: 36.6016,
    lng: 127.2989,
    description: "자주 오가던 기차역. 여행과 일상의 출발점."
  },
  {
    name: "오송역",
    category: "교통 · KTX",
    emoji: "🚄",
    lat: 36.6203,
    lng: 127.3275,
    description: "빠르게 이동하던 오송역. 새로운 시작과 만남의 장소."
  }
];

const map = L.map("map").setView([36.640, 127.310], 11);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

places.forEach((place) => {
  const icon = L.divIcon({
    html: place.emoji,
    className: "emoji-marker",
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    popupAnchor: [0, -16]
  });

  const marker = L.marker([place.lat, place.lng], { icon }).addTo(map);

  marker.bindPopup(`
    <div class="popup-title">${place.emoji} ${place.name}</div>
    <span class="popup-category">${place.category}</span>
    <p class="popup-desc">${place.description}</p>
  `);
});
