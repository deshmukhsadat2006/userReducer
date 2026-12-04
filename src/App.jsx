import React, { useReducer } from 'react';
import '../src/App.css';

const initialState = [];


const reducer = (state, action) => {
  if (action.type == "addStudent") {
    return [
      ...state,
      {
        id: Date.now(),
        name: action.payload.name,
        course: action.payload.course
      }

    ]

  }

  if (action.type == "deleteStudent") {
    console.log(action)
    return state.filter((state) => {
      return state.id != action.id
    })
  }

  if (action.type == "edit") {
    document.getElementById("inputField").value = action.payload.name
    document.getElementById("course").value = action.payload.course
    return state.map((student) => {
      if (student.id == action.payload.id) {
        return {
          ...student,
          isEditing: true
        }
      }
      return student
    });
  }


  if (action.type == "update") {
    return state.map((student) => {
      if (student.id == action.payload.id) {
        return {
          ...student,
          name: action.payload.name,
          course: action.payload.course
        }
      }

      return student;
    });

  }

  if(action.type == "reset"){
    return [];
  }


  return state;
}



const App = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <div className="container">
      <h1>Student Management System</h1>

      <div className="form-section">
        <h2>Add Student</h2>

        <input id='inputField'
          type="text"
          placeholder="Enter Student Name"
        />

        <select id='course'>
          <option>Select Course</option>
          <option>MERN</option>
          <option>Java</option>
          <option>Python</option>
          <option>React</option>
        </select>

        <button onClick={() => {
          dispatch({
            type: "addStudent",
            payload: {
              name: document.getElementById("inputField").value,
              course: document.getElementById("course").value
            }
          })
          document.getElementById("inputField").value = ""
          document.getElementById("course").value = ""

        }}>Add Student</button>
      </div>

      <div className="student-section">
        <h2>Student List</h2>

        {state.map((student) => (
          <div className="student-card" key={student.id}>
            <div>
              <h3>{student.name}</h3>
              <p>Course: {student.course}</p>
            </div>

            <div>
              <button className="sadat" onClick={() => {
                dispatch({
                  type: "edit",
                  payload: {
                    id: student.id,
                    name: student.name,
                    course: student.course
                  }
                })
                document.getElementById('updateUser').style.display="block"
              }}>Edit</button>
              {student.isEditing && <button id='updateUser' onClick={() => {
                dispatch({
                  type: "update",
                  payload: {
                    id: student.id,
                    name: document.getElementById("inputField").value,
                    course: document.getElementById("course").value,
                    isEditing: false
                  }
                })
                document.getElementById("inputField").value = ""
                document.getElementById("course").value = ""
                document.getElementById('updateUser').style.display="none"

              }}>Update</button>}


              <button onClick={() => {
                dispatch({
                  type: "deleteStudent",
                  id: student.id
                })
              }}>Delete</button>


            </div>
          </div>
        ))}
      </div>

      <button className="reset-btn" onClick={()=>{
        dispatch({type:"reset"});
      }}>Reset Students</button>
    </div>
  );
};

export default App;






// git init
// git add .
// git commit -m "Initial commit"
// git branch -M main
// git remote add origin https://github.com/deshmukhsadat2006/userReducer.git
// git push -u origin main