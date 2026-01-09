module.exports.kilometers = (lat1, long1, lat2, long2) => {
  const a = (lat1 * Math.PI) / 180;
  const b = (lat2 * Math.PI) / 180;
  const radChange = ((long2 - long1) * Math.PI) / 180;
  const R = 6371e3;
  const distanceInKm =
    Math.acos(
      Math.sin(a) * Math.sin(b) +
        Math.cos(a) * Math.cos(b) * Math.cos(radChange)
    ) * R;

  return distanceInKm;
};

module.exports.miles = (lat1, long1, lat2, long2) => {
  let mToMiles = 0.000621371;
  const a = (lat1 * Math.PI) / 180;
  const b = (lat2 * Math.PI) / 180;
  const radChange = ((long2 - long1) * Math.PI) / 180;
  const R = 6371e3;
  const d =
    Math.acos(
      Math.sin(a) * Math.sin(b) +
        Math.cos(a) * Math.cos(b) * Math.cos(radChange)
    ) * R;
  let distanceInMiles = mToMiles * d;
  return distanceInMiles;
};
