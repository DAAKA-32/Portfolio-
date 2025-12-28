import { NextResponse } from "next/server";

const STRAVA_CLIENT_ID = process.env.STRAVA_CLIENT_ID;
const STRAVA_CLIENT_SECRET = process.env.STRAVA_CLIENT_SECRET;
const refreshToken = process.env.STRAVA_REFRESH_TOKEN;

// Cache pour le token
let cachedToken: string | null = null;
let tokenExpiresAt: number = 0;

// Cache pour les données Strava (15 minutes)
let cachedData: any = null;
let dataExpiresAt: number = 0;
const DATA_CACHE_DURATION = 15 * 60 * 1000; // 15 minutes en ms

// Rafraîchir le token - toujours le faire au premier appel car le token initial est probablement expiré
async function refreshAccessToken(): Promise<string | null> {
  try {
    console.log("Tentative de rafraîchissement du token Strava...");
    const response = await fetch("https://www.strava.com/oauth/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        client_id: STRAVA_CLIENT_ID,
        client_secret: STRAVA_CLIENT_SECRET,
        refresh_token: refreshToken,
        grant_type: "refresh_token",
      }),
    });

    const data = await response.json();
    console.log("Réponse refresh token:", JSON.stringify(data, null, 2));

    if (data.access_token) {
      cachedToken = data.access_token;
      tokenExpiresAt = data.expires_at * 1000; // Convertir en millisecondes
      console.log("Nouveau token obtenu, expire à:", new Date(tokenExpiresAt).toISOString());
      return data.access_token;
    }

    console.error("Pas de token dans la réponse:", data);
    return null;
  } catch (error) {
    console.error("Erreur refresh token:", error);
    return null;
  }
}

// Obtenir un token valide
async function getValidToken(): Promise<string | null> {
  // Si on a un token en cache et qu'il n'est pas expiré (avec 5 min de marge)
  if (cachedToken && Date.now() < tokenExpiresAt - 300000) {
    return cachedToken;
  }

  // Sinon, rafraîchir le token
  return await refreshAccessToken();
}

// Récupérer les activités
async function getActivities(token: string, perPage: number = 10) {
  const response = await fetch(
    `https://www.strava.com/api/v3/athlete/activities?per_page=${perPage}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      next: { revalidate: 3600 }, // Cache 1 heure
    }
  );

  if (response.status === 401) {
    // Token expiré, on le rafraîchit
    const newToken = await refreshAccessToken();
    if (newToken) {
      const retryResponse = await fetch(
        `https://www.strava.com/api/v3/athlete/activities?per_page=${perPage}`,
        {
          headers: {
            Authorization: `Bearer ${newToken}`,
          },
        }
      );
      return retryResponse.json();
    }
    throw new Error("Impossible de rafraîchir le token");
  }

  return response.json();
}

// Récupérer les stats de l'athlète
async function getAthleteStats(token: string, athleteId: number) {
  const response = await fetch(
    `https://www.strava.com/api/v3/athletes/${athleteId}/stats`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      next: { revalidate: 3600 },
    }
  );

  if (response.status === 401) {
    const newToken = await refreshAccessToken();
    if (newToken) {
      const retryResponse = await fetch(
        `https://www.strava.com/api/v3/athletes/${athleteId}/stats`,
        {
          headers: {
            Authorization: `Bearer ${newToken}`,
          },
        }
      );
      return retryResponse.json();
    }
  }

  return response.json();
}

// Récupérer l'athlète
async function getAthlete(token: string) {
  const response = await fetch("https://www.strava.com/api/v3/athlete", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (response.status === 401) {
    const newToken = await refreshAccessToken();
    if (newToken) {
      const retryResponse = await fetch("https://www.strava.com/api/v3/athlete", {
        headers: {
          Authorization: `Bearer ${newToken}`,
        },
      });
      return retryResponse.json();
    }
  }

  return response.json();
}

export async function GET() {
  try {
    // Vérifier si on a des données en cache valides
    if (cachedData && Date.now() < dataExpiresAt) {
      console.log("Données servies depuis le cache (expire dans", Math.round((dataExpiresAt - Date.now()) / 1000), "s)");
      return NextResponse.json(cachedData);
    }

    // Vérifier la configuration
    if (!refreshToken) {
      console.error("Refresh token non configuré");
      return NextResponse.json(
        { error: "Configuration Strava incomplète" },
        { status: 500 }
      );
    }

    // Obtenir un token valide (rafraîchit automatiquement si nécessaire)
    const token = await getValidToken();
    if (!token) {
      return NextResponse.json(
        { error: "Impossible d'obtenir un token Strava valide" },
        { status: 500 }
      );
    }

    // Récupérer l'athlète pour avoir son ID
    const athlete = await getAthlete(token);
    console.log("Athlète récupéré:", athlete?.firstname, athlete?.lastname);

    if (!athlete || athlete.errors) {
      console.error("Erreur athlète:", athlete);
      return NextResponse.json(
        { error: "Impossible de récupérer les données de l'athlète" },
        { status: 500 }
      );
    }

    // Récupérer les activités et stats en parallèle
    const [activities, stats] = await Promise.all([
      getActivities(token, 30),
      getAthleteStats(token, athlete.id),
    ]);

    console.log("Activités récupérées:", Array.isArray(activities) ? activities.length : "pas un tableau");
    console.log("Stats récupérées:", stats ? "OK" : "Non");

    // Vérifier que activities est bien un tableau
    if (!Array.isArray(activities)) {
      console.error("Les activités ne sont pas un tableau:", activities);
      return NextResponse.json(
        { error: "Format de données Strava inattendu", details: activities },
        { status: 500 }
      );
    }

    // Construire la réponse
    const responseData = {
      athlete: {
        id: athlete.id,
        firstname: athlete.firstname,
        lastname: athlete.lastname,
        profile: athlete.profile,
      },
      activities: activities.map((activity: any) => ({
        id: activity.id,
        name: activity.name,
        type: activity.type,
        sport_type: activity.sport_type,
        distance: activity.distance,
        moving_time: activity.moving_time,
        elapsed_time: activity.elapsed_time,
        total_elevation_gain: activity.total_elevation_gain,
        start_date: activity.start_date,
        average_speed: activity.average_speed,
        max_speed: activity.max_speed,
        average_heartrate: activity.average_heartrate,
        max_heartrate: activity.max_heartrate,
        kudos_count: activity.kudos_count,
        summary_polyline: activity.map?.summary_polyline,
      })),
      stats: {
        all_run_totals: stats?.all_run_totals || { count: 0, distance: 0, elevation_gain: 0, moving_time: 0 },
        recent_run_totals: stats?.recent_run_totals || { count: 0, distance: 0, elevation_gain: 0 },
        ytd_run_totals: stats?.ytd_run_totals || { count: 0, distance: 0, elevation_gain: 0 },
        all_ride_totals: stats?.all_ride_totals || { count: 0, distance: 0, elevation_gain: 0 },
      },
      cachedAt: new Date().toISOString(),
    };

    // Mettre en cache les données
    cachedData = responseData;
    dataExpiresAt = Date.now() + DATA_CACHE_DURATION;
    console.log("Données mises en cache pour 15 minutes");

    return NextResponse.json(responseData);
  } catch (error) {
    console.error("Erreur API Strava:", error);

    // Si on a des données en cache (même expirées), les retourner en cas d'erreur
    if (cachedData) {
      console.log("Erreur API - Retour des données en cache (expirées)");
      return NextResponse.json({
        ...cachedData,
        fromStaleCache: true,
      });
    }

    return NextResponse.json(
      { error: "Erreur lors de la récupération des données Strava", details: String(error) },
      { status: 500 }
    );
  }
}
