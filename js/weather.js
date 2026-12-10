export async function getCity(ville) {


    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(ville)}&count=10&language=fr&format=json`;

    const res = await fetch(url);

    if (!res.ok) {
        
        throw new Error("Impossible de récupérer la ville");
    }

    const data = await res.json();

    if (!data.results?.length) {
        throw new Error("Ville introuvable");
    }

    return data.results[0];
}

export async function getCordonne(latitude, longitude) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,precipitation,wind_speed_10m`;

    const res = await fetch(url);

    if (!res.ok) {
        throw new Error("Impossible de récupérer la météo");
    }

    const data = await res.json();

    if (!data?.current) {
        throw new Error("Données météorologiques indisponibles");
    }

    return data.current;
}

export async function getMeteo(ville) {
    try {
        const city = await getCity(ville);
        const current = await getCordonne(
            city.latitude,
            city.longitude
        );

        return { current, city };

    } catch (err) {
        throw err;
    }
}
