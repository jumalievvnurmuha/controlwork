const students = [
{ 
    id: 1,
    name: "Tom", 
    age: 18, 
    city: "Bishkek",
    grades: [5, 4, 3, 5],
    hobbies: ["football", "gaming"],
    isGraduated: false
},
{ 
    id: 2,
    name: "Anna", 
    age: 20, 
    city: "Osh",
    grades: [3, 2, 4, 3],
    hobbies: ["reading", "painting", "yoga"],
    isGraduated: true
},
{ 
    id: 3,
    name: "Bob", 
    age: 19, 
    city: "Karakol",
    grades: [5, 5, 5, 4],
    hobbies: [],
    isGraduated: false
},
{ 
    id: 4,
    name: "Lisa", 
    age: 22, 
    city: "Bishkek",
    grades: [4, 5, 5, 5],
    hobbies: ["volleyball", "travel"],
    isGraduated: true
},
{ 
    id: 5,
    name: "John", 
    age: 21, 
    city: "Talas",
    grades: [2, 3, 2, 4],
    hobbies: ["movies", "football"],
    isGraduated: false
},
{ 
    id: 6,
    name: "Mila", 
    age: 23, 
    city: "Osh",
    grades: [5, 4, 4, 5],
    hobbies: ["reading", "cooking"],
    isGraduated: true
},
{ 
    id: 7,
    name: "Alex", 
    age: 19, 
    city: "Naryn",
    grades: [3, 3, 4, 3],
    hobbies: ["music", "football"],
    isGraduated: false
},
{ 
    id: 8,
    name: "Kate", 
    age: 20, 
    city: "Bishkek",
    grades: [4, 4, 5, 5],
    hobbies: ["dance", "photography"],
    isGraduated: true
},
{ 
    id: 9,
    name: "Nick", 
    age: 18, 
    city: "Talas",
    grades: [5, 5, 4, 5],
    hobbies: ["gaming", "reading"],
    isGraduated: false
},
{ 
    id: 10,
    name: "Sara", 
    age: 21, 
    city: "Osh",
    grades: [4, 5, 3, 4],
    hobbies: ["travel", "yoga"],
    isGraduated: true
}
];


console.log(
    students.map((el) => {
        return el.name
    })
)

console.log(
    students.filter((el) => {
        return el.age < 19
    })
)

const studentsSummary = students.map(student => {
  const avgGrade = student.grades.reduce((sum, g) => sum + g, 0) / student.grades.length;
  
  return {
    id: student.id,
    name: student.name,
    grade: avgGrade
  };
});

console.log(studentsSummary);


console.log(
    students.filter(el => el.isGraduated).length
);

students.reverse();
console.log(students)

const oldest = students.reduce(
    (oldest, stud) => stud.age > stud.age ? stud : oldest,
     students[0]);
const youngest = students.reduce(
    (youngest, stud) => stud.age < stud.age ? stud : youngest, 
    students[0]);
console.log("Oldest:", oldest);
console.log("Youngest:", youngest);

console.log("Age difference:", oldest.age - youngest.age);