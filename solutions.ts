
const multiplyValue = (value: number, multiplier: number = 2): number => {
  return value * multiplier;
};


const processInput = (value: string | number | boolean): string | number => {
  if (typeof value === "string") {
    return value.trim().toLowerCase();
  }

  if (typeof value === "number") {
    return value * 10;
  }

  if (value) {
    return "Active";
  } else{
    return "inactive";
  }
};


const formatCoordinate = (coordinate: readonly [number, number, string]): string => {
  const [latitude, longitude, locationName] = coordinate;
  return `Location: ${locationName} (${latitude}, ${longitude})`;
}

