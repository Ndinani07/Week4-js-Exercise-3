let globalCount = "Hello, how are you";
console.log(globalCount)

function demonstrates() {
  let message = "Hello there, from inside the function"; 
  let num = 1;
  console.log(message);
}
demonstrates()

function modify(){
    globalCount = "Hello , i'm inside now ";
    demonstrates.message ="Hello there again, from another function this time";
    demonstrates.num++;
    console.log(globalCount + "\n" + demonstrates.message + "\n" + demonstrates.num++)
}
modify()


function Student(name, age, major) {
    this.name = name;
    this.age = age;
    this.major = major;
    this.greet= function(){
        console.log("Hello, my name is " + this.name + " and I am a " + this.major + " student.");
    };
}


const student1 = new Student("Kamvalethu", 24, "Biology");
const student2 = new Student("Onke", 23, "Science");

student1.greet(); 
student2.greet(); 


const person = {
  name: "Ndinani",
  age: 23,
  address: {
    street: "A291 Tulsni St",
    city: "CapeTown",
    zipCode: "7784"
  },
  contact: {
    email: "ndinani.poponi2@gmail.com",
    phone: "0649758384"
  }
};
console.log(person)