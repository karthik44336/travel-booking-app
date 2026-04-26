const popularDestinations = [
    "Paris, France", "London, UK", "New York City, USA", "Tokyo, Japan", "Rome, Italy", 
    "Barcelona, Spain", "Dubai, UAE", "Singapore", "Istanbul, Turkey", "Bangkok, Thailand", 
    "Amsterdam, Netherlands", "Seoul, South Korea", "Osaka, Japan", "Milan, Italy", "Taipei, Taiwan",
    "Prague, Czech Republic", "Vienna, Austria", "Shanghai, China", "Los Angeles, USA", "Madrid, Spain",
    "Munich, Germany", "Berlin, Germany", "Sydney, Australia", "Toronto, Canada", "Venice, Italy",
    "Dublin, Ireland", "Florence, Italy", "Lisbon, Portugal", "Athens, Greece", "Kyoto, Japan",
    "Hong Kong", "Macau", "Cancun, Mexico", "Phuket, Thailand", "Pattaya, Thailand",
    "Miami, USA", "Las Vegas, USA", "San Francisco, USA", "Honolulu, USA", "Chicago, USA",
    "Orlando, USA", "Washington DC, USA", "Boston, USA", "Seattle, USA", "San Diego, USA",
    "Rio de Janeiro, Brazil", "Buenos Aires, Argentina", "Lima, Peru", "Cusco, Peru", "Bogota, Colombia",
    "Santiago, Chile", "Quito, Ecuador", "Cartagena, Colombia", "Havana, Cuba", "San Juan, Puerto Rico",
    "Punta Cana, Dominican Republic", "Nassau, Bahamas", "Montego Bay, Jamaica", "San Jose, Costa Rica", "Panama City, Panama",
    "Mexico City, Mexico", "Playa del Carmen, Mexico", "Tulum, Mexico", "Puerto Vallarta, Mexico", "Cabo San Lucas, Mexico",
    "Vancouver, Canada", "Montreal, Canada", "Quebec City, Canada", "Calgary, Canada", "Banff, Canada",
    "Edinburgh, UK", "Manchester, UK", "Glasgow, UK", "Bath, UK", "Oxford, UK",
    "Belfast, UK", "Reykjavik, Iceland", "Copenhagen, Denmark", "Stockholm, Sweden", "Oslo, Norway",
    "Helsinki, Finland", "Tallinn, Estonia", "Riga, Latvia", "Vilnius, Lithuania", "Warsaw, Poland",
    "Krakow, Poland", "Budapest, Hungary", "Bucharest, Romania", "Sofia, Bulgaria", "Belgrade, Serbia",
    "Zagreb, Croatia", "Dubrovnik, Croatia", "Split, Croatia", "Ljubljana, Slovenia", "Bratislava, Slovakia",
    "Zurich, Switzerland", "Geneva, Switzerland", "Lucerne, Switzerland", "Interlaken, Switzerland", "Zermatt, Switzerland",
    "Brussels, Belgium", "Bruges, Belgium", "Antwerp, Belgium", "Ghent, Belgium", "Luxembourg City, Luxembourg",
    "Monaco", "Nice, France", "Cannes, France", "Lyon, France", "Marseille, France",
    "Bordeaux, France", "Strasbourg, France", "Toulouse, France", "Porto, Portugal", "Sintra, Portugal",
    "Faro, Portugal", "Seville, Spain", "Valencia, Spain", "Granada, Spain", "Malaga, Spain",
    "Ibiza, Spain", "Mallorca, Spain", "Tenerife, Spain", "Naples, Italy", "Verona, Italy",
    "Pisa, Italy", "Siena, Italy", "Cinque Terre, Italy", "Amalfi Coast, Italy", "Palermo, Italy",
    "Valletta, Malta", "Santorini, Greece", "Mykonos, Greece", "Crete, Greece", "Rhodes, Greece",
    "Istanbul, Turkey", "Antalya, Turkey", "Cappadocia, Turkey", "Bodrum, Turkey", "Fethiye, Turkey",
    "Cairo, Egypt", "Luxor, Egypt", "Aswan, Egypt", "Sharm El-Sheikh, Egypt", "Hurghada, Egypt",
    "Marrakech, Morocco", "Fes, Morocco", "Casablanca, Morocco", "Chefchaouen, Morocco", "Essaouira, Morocco",
    "Cape Town, South Africa", "Johannesburg, South Africa", "Durban, South Africa", "Kruger National Park, South Africa", "Nairobi, Kenya",
    "Mombasa, Kenya", "Maasai Mara, Kenya", "Zanzibar, Tanzania", "Serengeti, Tanzania", "Kilimanjaro, Tanzania",
    "Victoria Falls, Zimbabwe", "Chobe, Botswana", "Okavango Delta, Botswana", "Windhoek, Namibia", "Swakopmund, Namibia",
    "Antananarivo, Madagascar", "Mauritius", "Seychelles", "Maldives", "Colombo, Sri Lanka",
    "Kandy, Sri Lanka", "Galle, Sri Lanka", "Kathmandu, Nepal", "Pokhara, Nepal", "Thimphu, Bhutan",
    "New Delhi, India", "Mumbai, India", "Jaipur, India", "Agra, India", "Goa, India",
    "Kerala, India", "Varanasi, India", "Udaipur, India", "Bengaluru, India", "Chennai, India",
    "Dubai, UAE", "Abu Dhabi, UAE", "Sharjah, UAE", "Doha, Qatar", "Manama, Bahrain",
    "Muscat, Oman", "Riyadh, Saudi Arabia", "Jeddah, Saudi Arabia", "Amman, Jordan", "Petra, Jordan",
    "Jerusalem, Israel", "Tel Aviv, Israel", "Beirut, Lebanon", "Bali, Indonesia", "Jakarta, Indonesia",
    "Yogyakarta, Indonesia", "Lombok, Indonesia", "Komodo, Indonesia", "Manila, Philippines", "Boracay, Philippines",
    "Palawan, Philippines", "Cebu, Philippines", "Bohol, Philippines", "Kuala Lumpur, Malaysia", "Penang, Malaysia",
    "Langkawi, Malaysia", "Malacca, Malaysia", "Kota Kinabalu, Malaysia", "Ho Chi Minh City, Vietnam", "Hanoi, Vietnam",
    "Da Nang, Vietnam", "Hoi An, Vietnam", "Ha Long Bay, Vietnam", "Phnom Penh, Cambodia", "Siem Reap, Cambodia",
    "Vientiane, Laos", "Luang Prabang, Laos", "Yangon, Myanmar", "Bagan, Myanmar", "Inle Lake, Myanmar",
    "Beijing, China", "Shanghai, China", "Xi'an, China", "Guilin, China", "Chengdu, China",
    "Hangzhou, China", "Suzhou, China", "Guangzhou, China", "Shenzhen, China", "Macau",
    "Tokyo, Japan", "Kyoto, Japan", "Osaka, Japan", "Nara, Japan", "Hiroshima, Japan",
    "Hokkaido, Japan", "Okinawa, Japan", "Fukuoka, Japan", "Hakone, Japan", "Kanazawa, Japan",
    "Seoul, South Korea", "Busan, South Korea", "Jeju Island, South Korea", "Gyeongju, South Korea", "Incheon, South Korea",
    "Taipei, Taiwan", "Kaohsiung, Taiwan", "Taichung, Taiwan", "Tainan, Taiwan", "Hualien, Taiwan",
    "Sydney, Australia", "Melbourne, Australia", "Brisbane, Australia", "Gold Coast, Australia", "Cairns, Australia",
    "Perth, Australia", "Adelaide, Australia", "Hobart, Australia", "Darwin, Australia", "Great Barrier Reef, Australia",
    "Auckland, New Zealand", "Wellington, New Zealand", "Christchurch, New Zealand", "Queenstown, New Zealand", "Rotorua, New Zealand",
    "Fiji", "Tahiti, French Polynesia", "Bora Bora, French Polynesia", "Samoa", "Vanuatu",
    "Denver, USA", "Austin, USA", "Nashville, USA", "New Orleans, USA", "Portland, USA",
    "Atlanta, USA", "Houston, USA", "Dallas, USA", "Philadelphia, USA", "Phoenix, USA",
    "San Antonio, USA", "San Diego, USA", "San Jose, USA", "Detroit, USA", "Minneapolis, USA",
    "Tampa, USA", "St. Louis, USA", "Baltimore, USA", "Charlotte, USA", "Indianapolis, USA",
    "Salt Lake City, USA", "Honolulu, USA", "Anchorage, USA", "Savannah, USA", "Charleston, USA",
    "Santa Fe, USA", "Aspen, USA", "Jackson Hole, USA", "Sedona, USA", "Yellowstone, USA",
    "Yosemite, USA", "Grand Canyon, USA", "Zion, USA", "Glacier, USA", "Banff, Canada",
    "Jasper, Canada", "Whistler, Canada", "Victoria, Canada", "Halifax, Canada", "St. John's, Canada",
    "Reykjavik, Iceland", "Akureyri, Iceland", "Tromso, Norway", "Bergen, Norway", "Stavanger, Norway",
    "Gothenburg, Sweden", "Malmo, Sweden", "Aarhus, Denmark", "Odense, Denmark", "Tampere, Finland",
    "Turku, Finland", "Rovaniemi, Finland", "Gdańsk, Poland", "Wrocław, Poland", "Poznań, Poland",
    "Brno, Czech Republic", "Ostrava, Czech Republic", "Karlovy Vary, Czech Republic", "Salzburg, Austria", "Innsbruck, Austria",
    "Graz, Austria", "Hamburg, Germany", "Frankfurt, Germany", "Cologne, Germany", "Stuttgart, Germany",
    "Düsseldorf, Germany", "Leipzig, Germany", "Dresden, Germany", "Nuremberg, Germany", "Bremen, Germany",
    "Rotterdam, Netherlands", "The Hague, Netherlands", "Utrecht, Netherlands", "Eindhoven, Netherlands", "Maastricht, Netherlands"
];

// Ensure no duplicates and slice exactly 300 if needed (it's currently slightly over 300)
const uniqueDestinations = [...new Set(popularDestinations)].slice(0, 300);

document.addEventListener('DOMContentLoaded', () => {
    // Inject the datalist to the body
    const datalist = document.createElement('datalist');
    datalist.id = 'destinationsList';
    
    uniqueDestinations.forEach(dest => {
        const option = document.createElement('option');
        option.value = dest;
        datalist.appendChild(option);
    });

    document.body.appendChild(datalist);
});
