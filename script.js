// Jouw Zwiftpower ID
const ZWIFTPOWER_ID = "636696";

// ######################################################################
// HIER VOEG JE JE RESULTATEN TOE
// ######################################################################
// Voeg voor elke race een nieuw object toe aan deze lijst.
// De 'youtubeId' is het unieke deel van de YouTube URL.
// Bijv: voor https://www.youtube.com/watch?v=dQw4w9WgXcQ is de ID 'dQw4w9WgXcQ'.
const raceResults = [
    {
        eventName: "ZRL Finals 2024/25 - Open EMEAW Division 1 - Cup Final",
        date: "22 April 2025",
        rank: 22,
        youtubeId: null // Voorbeeld ID
    },
    {
        eventName: "Zwift Racing League - Open EMEA-W Southern Division 1",
        date: "11 February 2025",
        rank: 14,
        youtubeId: null // Vervang dit met een echte video ID
    },
    {
        eventName: "Zwift Racing League - Open EMEA-W Southern Division 1",
        date: "28 January 2025",
        rank: 1,
        youtubeId: null // Laat 'null' als er geen video is
    },
    {
        eventName: "Zwift Racing League - Open EMEA-W Southern Division 1",
        date: "21 January 2025",
        rank: 1,
        youtubeId: null // Laat 'null' als er geen video is
    },
    {
        eventName: "Zwift NL Racing League - Watopia Figure 8 Reverse",
        date: " 16 October 2024",
        rank: 4,
        youtubeId: 3opUnWYqKrE // Laat 'null' als er geen video is
    },
    // Voeg hier je volgende race toe:
    // {
    //     eventName: "Naam van de race",
    //     date: "YYYY-MM-DD",
    //     rank: "Jouw positie",
    //     youtubeId: "ID van je YouTube video"
    // },
];

// ######################################################################
// DE LOGICA VAN DE PAGINA (hier hoef je niets te wijzigen)
// ######################################################################
document.addEventListener('DOMContentLoaded', () => {
    const videoContainer = document.getElementById('video-container');
    const introVideo = document.getElementById('intro-video');
    const mainContent = document.getElementById('main-content');
    const showResultsLink = document.getElementById('show-results-link');
    const resultsSection = document.getElementById('results-section');
    const resultsTableContainer = document.getElementById('results-table-container');

    // 1. Wacht tot de introductievideo is afgelopen
    introVideo.addEventListener('ended', () => {
        videoContainer.style.opacity = '0';
        // Wacht tot de fade-out animatie klaar is
        setTimeout(() => {
            videoContainer.classList.add('hidden');
            mainContent.classList.remove('hidden');
        }, 1000); // 1 seconde, gelijk aan de transition in de CSS
    });

    // 2. Toon de resultaten wanneer op de link wordt geklikt
    showResultsLink.addEventListener('click', (event) => {
        event.preventDefault(); // Voorkom dat de pagina naar boven springt
        
        displayResults(); // Roep de functie aan die de tabel bouwt
        
        resultsSection.classList.remove('hidden');
        showResultsLink.classList.add('hidden'); // Verberg de link zelf
    });

    // 3. Functie om de resultaten-tabel te genereren
    function displayResults() {
        if (raceResults.length === 0) {
            resultsTableContainer.innerHTML = "<p>Er zijn nog geen resultaten toegevoegd.</p>";
            return;
        }

        let tableHTML = `
            <table>
                <thead>
                    <tr>
                        <th>Datum</th>
                        <th>Evenement</th>
                        <th>Positie</th>
                        <th>Video</th>
                    </tr>
                </thead>
                <tbody>
        `;

        raceResults.forEach(result => {
            tableHTML += `
                <tr>
                    <td>${result.date}</td>
                    <td><a href="https://zwiftpower.com/profile.php?z=${ZWIFTPOWER_ID}" target="_blank">${result.eventName}</a></td>
                    <td>${result.rank}</td>
                    <td>
                        ${result.youtubeId 
                            ? `<a href="https://www.youtube.com/watch?v=${result.youtubeId}" target="_blank" class="youtube-video-link">Bekijk Race 🎬</a>` 
                            : '<span>Geen video</span>'}
                    </td>
                </tr>
            `;
        });

        tableHTML += `
                </tbody>
            </table>
        `;

        resultsTableContainer.innerHTML = tableHTML;
    }
});