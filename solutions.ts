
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



const concatenateArrays = <T>(...arrays: T[][]): T[] => {
  const outcome: T[] = [];

  for (const array of arrays) {
    outcome.push(...array);
  }
  return outcome;
}



interface Course {
  title: string;
  students: number;
  isPublished: boolean;
}

const getPopularCourses = (course: Course[], minStudents: number): Course[] => {
  const popularCourses = courses.filter(function (course) {
    if (course.isPublished && course.students >= minStudents) {
      return true;
    }
  });
  return popularCourses
}

const courses = [
  { title: "TypeScript Mastery", students: 120, isPublished: true },
  { title: "Draft Course", students: 200, isPublished: false },
  { title: "Basic HTML", students: 45, isPublished: true },
  { title: "Next.js Pro", students: 85, isPublished: true }
];
