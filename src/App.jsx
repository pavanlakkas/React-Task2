import './App.css'
import UserCard from './UserCard'
import Product from './Product ';
import Greeting from './Greeting';
import Post from './Post';
import Student from './Student';
import Employee from './Employee';
import Movie from './Movie';
import CartItem from "./CartItem";
import Course from './Course';
import Weather from "./Weather";



function App() {

  let student =
  {
    name: "Rohit Mehta",
    email: "rohit.mehta@example.com",
    role: "Admin"
  };

  let productname = "Wireless Mouse";
  let quantity = 3;
  let pricePerUnit = 499;

  let name = 'Sneha';


  let Posts = [
    { title: 'Getting Started with React', Author: "Kunal Verma", Content: "React is a JavaScript library for building user interfaces..." },
    { title: 'Understanding Props and State', Author: "Riya Sharma", Content: "Props and state are two important concepts in React..." },
    { title: 'Building Reusable Components', Author: "Amit Singh", Content: "Reusable components are the building blocks of a React application..." }
  ];

  let Students = [
    { name: "Rohit", marks: 85, rollno: 1 },
    { name: "Sneha", marks: 33, rollno: 3 },
    { name: "Amit", marks: 78, rollno: 4 }
  ];

  let Employees = [
    { name: "Rajesh Kumar", department: "Finance", salary: 55000 },
    { name: "Simran Kaur", department: "HR", salary: 60000 },
    { name: "Amit Sharma", department: "IT", salary: 70000 }
  ];

  let Movies = [
    {
      title: "3 Idiots",
      director: {
        name: "Rajkumar Hirani",
        age: 60
      }
    },
    {
      title: "Inception",
      director: {
        name: "Christopher Nolan",
        age: 52
      }
    }, {
      title: "The Dark Knight",
      director: {
        name: "Christopher Nolan",
        age: 52
      }
    }
  ];

    let courseData = {
    courseName: "Full Stack Development",
    modules: ["HTML", "CSS", "JavaScript", "React", "Node.js"]
  };

let cartData = {
    item: "Laptop",
    quantity: 2,
    price: 45000
  };

let weatherData = {
    city: "Delhi",
    temperatureC: 28,
    condition: "Sunny"
  };



  return (
    <>
      <h1>Task 2...</h1>
      <hr />
      <UserCard student={student} />
      <Product data={{ productname, quantity, pricePerUnit }} />
      <Greeting name={name} />
      <Post post={Posts} />
      <Student std={Students} />
      <Employee emp={Employees} />
      <Movie movie={Movies} />
      <CartItem  item={cartData.item} quantity={cartData.quantity} price={cartData.price} />
      <Course courseName={courseData.courseName}  modules={courseData.modules} />

       <Weather 
        city={weatherData.city} 
        temperatureC={weatherData.temperatureC} 
        condition={weatherData.condition} 
      />

    </>
  )
}

export default App
