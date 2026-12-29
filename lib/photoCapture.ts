export function formatPhotoWhen(value: string | null | undefined) {
  if (!value) return "Date and time not recorded";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString();
}

export function formatPhotoLocation(latitude: number | null | undefined, longitude: number | null | undefined) {
  if (latitude == null || longitude == null) return "Location not recorded";
  return `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`;
}

export function capturePhotoPlace(): Promise<{
  capturedAt: string;
  latitude: number;
  longitude: number;
  accuracy: number | null;
}> {
  const capturedAt = new Date().toISOString();
  if (!navigator.geolocation) {
    return Promise.reject(new Error("This device cannot share a location. Allow location and try again."));
  }
  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          capturedAt,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: Number.isFinite(position.coords.accuracy) ? position.coords.accuracy : null,
        });
      },
      () => {
        reject(new Error("Allow location access so the photograph can record the date, time and place it was taken."));
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 },
    );
  });
}
