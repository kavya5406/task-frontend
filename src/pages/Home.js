import React, { useEffect, useState } from "react";
import axios from "axios";

function Home() {

  const [tasks, setTasks] = useState([]);

  useEffect(() => {

    axios
      .get("http://localhost:5000/api/tasks")
      .then((response) => {

        console.log(response.data);

        setTasks(response.data);

      })
      .catch((error) => {

        console.log(error);

      });

  }, []);

  return (
    <div>

      <h2>All Tasks</h2>

      {tasks.map((task) => (
        <div key={task._id}>
          <p>{task.title}</p>
        </div>
      ))}

    </div>
  );
}

export default Home;