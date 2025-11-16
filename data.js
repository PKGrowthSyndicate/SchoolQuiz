// Dane kontynentów - wbudowane w kod
const continentsData = {
    africa: {
        name: "Africa",
        title: "Countries and Capitals of Africa",
        countries: [
            { country: "Algeria", capital: "Algiers" },
            { country: "Angola", capital: "Luanda" },
            { country: "Benin", capital: "Porto-Novo" },
            { country: "Botswana", capital: "Gaborone" },
            { country: "Burkina Faso", capital: "Ouagadougou" },
            { country: "Burundi", capital: "Gitega" },
            { country: "Cabo Verde", capital: "Praia" },
            { country: "Cameroon", capital: "Yaoundé" },
            { country: "Central African Republic", capital: "Bangui" },
            { country: "Chad", capital: "N'Djamena" },
            { country: "Comoros", capital: "Moroni" },
            { country: "Democratic Republic of the Congo", capital: "Kinshasa" },
            { country: "Republic of the Congo", capital: "Brazzaville" },
            { country: "Côte d'Ivoire", capital: "Yamoussoukro" },
            { country: "Djibouti", capital: "Djibouti" },
            { country: "Egypt", capital: "Cairo" },
            { country: "Equatorial Guinea", capital: "Malabo" },
            { country: "Eritrea", capital: "Asmara" },
            { country: "Eswatini", capital: "Mbabane" },
            { country: "Ethiopia", capital: "Addis Ababa" },
            { country: "Gabon", capital: "Libreville" },
            { country: "The Gambia", capital: "Banjul" },
            { country: "Ghana", capital: "Accra" },
            { country: "Guinea", capital: "Conakry" },
            { country: "Guinea-Bissau", capital: "Bissau" },
            { country: "Kenya", capital: "Nairobi" },
            { country: "Lesotho", capital: "Maseru" },
            { country: "Liberia", capital: "Monrovia" },
            { country: "Libya", capital: "Tripoli" },
            { country: "Madagascar", capital: "Antananarivo" },
            { country: "Malawi", capital: "Lilongwe" },
            { country: "Mali", capital: "Bamako" },
            { country: "Mauritania", capital: "Nouakchott" },
            { country: "Mauritius", capital: "Port Louis" },
            { country: "Morocco", capital: "Rabat" },
            { country: "Mozambique", capital: "Maputo" },
            { country: "Namibia", capital: "Windhoek" },
            { country: "Niger", capital: "Niamey" },
            { country: "Nigeria", capital: "Abuja" },
            { country: "Rwanda", capital: "Kigali" },
            { country: "São Tomé and Príncipe", capital: "São Tomé" },
            { country: "Senegal", capital: "Dakar" },
            { country: "Seychelles", capital: "Victoria" },
            { country: "Sierra Leone", capital: "Freetown" },
            { country: "Somalia", capital: "Mogadishu" },
            { country: "South Africa", capital: "Cape Town" },
            { country: "South Sudan", capital: "Juba" },
            { country: "Sudan", capital: "Khartoum" },
            { country: "Tanzania", capital: "Dodoma" },
            { country: "Togo", capital: "Lomé" },
            { country: "Tunisia", capital: "Tunis" },
            { country: "Uganda", capital: "Kampala" },
            { country: "Western Sahara", capital: "Al-Ujun" },
            { country: "Zambia", capital: "Lusaka" },
            { country: "Zimbabwe", capital: "Harare" }
        ]
    },
    europe: {
        name: "Europe",
        title: "Countries and Capitals of Europe",
        countries: [
            { country: "Albania", capital: "Tirana" },
            { country: "Andorra", capital: "Andorra la Vella" },
            { country: "Austria", capital: "Vienna" },
            { country: "Belgium", capital: "Brussels" },
            { country: "Belarus", capital: "Minsk" },
            { country: "Bosnia and Herzegovina", capital: "Sarajevo" },
            { country: "Bulgaria", capital: "Sofia" },
            { country: "Croatia", capital: "Zagreb" },
            { country: "Montenegro", capital: "Podgorica" },
            { country: "Czech Republic", capital: "Prague" },
            { country: "Denmark", capital: "Copenhagen" },
            { country: "Estonia", capital: "Tallinn" },
            { country: "Finland", capital: "Helsinki" },
            { country: "France", capital: "Paris" },
            { country: "Greece", capital: "Athens" },
            { country: "Spain", capital: "Madrid" },
            { country: "Netherlands", capital: "Amsterdam" },
            { country: "Ireland", capital: "Dublin" },
            { country: "Iceland", capital: "Reykjavik" },
            { country: "Liechtenstein", capital: "Vaduz" },
            { country: "Lithuania", capital: "Vilnius" },
            { country: "Luxembourg", capital: "Luxembourg" },
            { country: "Latvia", capital: "Riga" },
            { country: "North Macedonia", capital: "Skopje" },
            { country: "Malta", capital: "Valletta" },
            { country: "Moldova", capital: "Chisinau" },
            { country: "Monaco", capital: "Monaco" },
            { country: "Germany", capital: "Berlin" },
            { country: "Norway", capital: "Oslo" },
            { country: "Poland", capital: "Warsaw" },
            { country: "Portugal", capital: "Lisbon" },
            { country: "Russia", capital: "Moscow" },
            { country: "Romania", capital: "Bucharest" },
            { country: "San Marino", capital: "San Marino" },
            { country: "Serbia", capital: "Belgrade" },
            { country: "Slovakia", capital: "Bratislava" },
            { country: "Slovenia", capital: "Ljubljana" },
            { country: "Switzerland", capital: "Bern" },
            { country: "Sweden", capital: "Stockholm" },
            { country: "Ukraine", capital: "Kyiv" },
            { country: "Vatican City", capital: "Vatican City" },
            { country: "Hungary", capital: "Budapest" },
            { country: "United Kingdom", capital: "London" },
            { country: "Italy", capital: "Rome" }
        ]
    },
    asia: {
        name: "Asia",
        title: "Countries and Capitals of Asia",
        countries: [
            { country: "Afghanistan", capital: "Kabul" },
            { country: "Saudi Arabia", capital: "Riyadh" },
            { country: "Armenia", capital: "Yerevan" },
            { country: "Azerbaijan", capital: "Baku" },
            { country: "Bahrain", capital: "Manama" },
            { country: "Bangladesh", capital: "Dhaka" },
            { country: "Bhutan", capital: "Thimphu" },
            { country: "Brunei", capital: "Bandar Seri Begawan" },
            { country: "China", capital: "Beijing" },
            { country: "Philippines", capital: "Manila" },
            { country: "Georgia", capital: "Tbilisi" },
            { country: "India", capital: "New Delhi" },
            { country: "Indonesia", capital: "Jakarta" },
            { country: "Iraq", capital: "Baghdad" },
            { country: "Iran", capital: "Tehran" },
            { country: "Israel", capital: "Jerusalem" },
            { country: "Japan", capital: "Tokyo" },
            { country: "Yemen", capital: "Sana'a" },
            { country: "Jordan", capital: "Amman" },
            { country: "Cambodia", capital: "Phnom Penh" },
            { country: "Qatar", capital: "Doha" },
            { country: "Kazakhstan", capital: "Astana" },
            { country: "Kyrgyzstan", capital: "Bishkek" },
            { country: "South Korea", capital: "Seoul" },
            { country: "North Korea", capital: "Pyongyang" },
            { country: "Kuwait", capital: "Kuwait City" },
            { country: "Laos", capital: "Vientiane" },
            { country: "Lebanon", capital: "Beirut" },
            { country: "Malaysia", capital: "Kuala Lumpur" },
            { country: "Maldives", capital: "Male" },
            { country: "Mongolia", capital: "Ulaanbaatar" },
            { country: "Myanmar", capital: "Naypyidaw" },
            { country: "Nepal", capital: "Kathmandu" },
            { country: "Oman", capital: "Muscat" },
            { country: "Pakistan", capital: "Islamabad" },
            { country: "Singapore", capital: "Singapore" },
            { country: "Sri Lanka", capital: "Sri Jayawardenepura Kotte" },
            { country: "Syria", capital: "Damascus" },
            { country: "Tajikistan", capital: "Dushanbe" },
            { country: "Thailand", capital: "Bangkok" },
            { country: "East Timor", capital: "Dili" },
            { country: "Turkmenistan", capital: "Ashgabat" },
            { country: "Turkey", capital: "Ankara" },
            { country: "Uzbekistan", capital: "Tashkent" },
            { country: "Vietnam", capital: "Hanoi" },
            { country: "United Arab Emirates", capital: "Abu Dhabi" }
        ]
    }
};

// Aktualnie wybrany kontynent
let selectedContinent = null;
let quizTitle = "";
let continentName = "";
let countriesData = [];
let dataLoaded = false;

// Funkcja wyboru kontynentu
function selectContinent(continentKey) {
    if (!continentsData[continentKey]) {
        console.error(`Nieznany kontynent: ${continentKey}`);
        return false;
    }
    
    selectedContinent = continentKey;
    const continent = continentsData[continentKey];
    
    quizTitle = continent.title;
    continentName = continent.name;
    countriesData = continent.countries;
    dataLoaded = true;
    
    console.log(`Wybrano kontynent: ${continentName} (${countriesData.length} krajów)`);
    
    // Zaktualizuj interfejs
    updateUIWithLoadedData();
    
    return true;
}

// Funkcja aktualizująca interfejs po wyborze kontynentu
function updateUIWithLoadedData() {
    // Aktualizuj tytuł strony
    document.title = `Quiz: ${quizTitle}`;
    
    console.log(`Interfejs zaktualizowany: "${quizTitle}" - ${continentName}`);
}
