
import { getMeteo, getCity } from "./weather.js";

export function conseilTempo(current) {
    const temperature = current.temperature_2m;
    const vitesse = current.wind_speed_10m;
    const precipitation = current.precipitation;

    if (precipitation > 0) {
        return "Réduisez l'arrosage extérieur";
    } else if (temperature >= 30) {
        return "Forte chaleur : surveillez l'hydratation des plantes";
    } else if (temperature <= 5) {
        return "Protégez les plantes sensibles au froid";
    } else if (vitesse >= 40) {
        return "Protégez les plantes exposées au vent";
    } else {
        return "Conditions favorables : maintenez un arrosage adapté aux besoins des plantes";
    }
}

export function afficherMeteo(meteo) {
    const current = meteo.current;
    const city = meteo.city;

    document.getElementById("temperature").textContent =
        `${current.temperature_2m}°C`;

    document.getElementById("weather-description").textContent =
        `${city.name}, ${city.country} | Précipitations : ${current.precipitation} mm | Vent : ${current.wind_speed_10m} km/h | ${conseilTempo(current)}`;
}

export function findcity() {
    const input = document.getElementById("city");
    const results = document.getElementById("city-results");

    input.addEventListener("input", async () => {
        const ville = input.value.trim();

        results.innerHTML = "";
        results.classList.add("hidden");

        if (ville.length < 2) return;

        try {
            const city = await getCity(ville);

            const button = document.createElement("button");

            button.type = "button";
            button.className =
                "w-full text-left p-3 hover:bg-[#d9f5e3] rounded-xl";

            button.textContent = `${city.name}, ${city.country}`;

            button.addEventListener("click", async () => {
                input.value = city.name;
                results.innerHTML = "";
                results.classList.add("hidden");

                const meteo = await getMeteo(city.name);

                if (meteo) {
                    afficherMeteo(meteo);
                }
            });

            results.appendChild(button);
            results.classList.remove("hidden");

        } catch (err) {
            results.textContent = err.message;
            results.classList.remove("hidden");
        }
    });
}
