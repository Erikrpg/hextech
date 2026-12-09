import compactStation from "../assets/station-compact.webp";
import standardStation from "../assets/station-standard.webp";
import businessStation from "../assets/station-business.webp";

export const stations = [
  {
    id: 1,
    name: "კაფე მელოუნი",
    area: "ვაკე",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 2,
    name: "City Mall",
    area: "საბურთალო",
    image: "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 3,
    name: "Rooms Hotel",
    area: "ვერა",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 4,
    name: "ფაბრიკა",
    area: "ჩუღურეთი",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 5,
    name: "Terminal",
    area: "ვაკე",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 6,
    name: "სასტუმრო ტერასა",
    area: "ძველი თბილისი",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1000&q=85",
  },
];

export const stationModels = [
  { name: "Compact", description: "კომპაქტური სადგური მცირე სივრცეებისთვის", image: compactStation },
  { name: "Standard", description: "უნივერსალური გადაწყვეტა ყოველდღიური დატვირთვისთვის", image: standardStation },
  { name: "Business", description: "მაღალი ტევადობის სადგური ხალხმრავალი ობიექტებისთვის", image: businessStation },
];
