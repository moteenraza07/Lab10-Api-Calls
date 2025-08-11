// Part 1 using fetch
const display = document.getElementById("displayContainer");

document.getElementById("fetchData").addEventListener("click", function () {
  fetch("https://jsonplaceholder.typicode.com/posts/1")
    .then((response) => {
      console.log(response);
      if (!response.ok) {
        throw new Error(`HTTP error:  ${response.status}`);
      }

      return response.json();
    })

    .then((data) => {
      display.innerHTML = `
      <h3>${data.title}</h3>
      <p>${data.body}</p>`;
    })
    .catch((error) => {
      (display.textContent = "Error: "), +error;
      console.error("Error fetching data:", error);
    });
});

// part 2 using XHR

document.getElementById("fetchXhr").addEventListener("click", function () {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", "https://jsonplaceholder.typicode.com/posts/2", true);
  xhr.onreadystatechange = function () {
    if (xhr.readyState === 4) {
      if (xhr.status === 200) {
        const data = JSON.parse(xhr.responseText);
        display.innerHTML = `<h3>${data.title}</h3><p>${data.body}</p>`;
      } else {
        console.error("Error fetching data:", xhr.statusText);
        display.textContent = "Error Fetching Data";
      }
    }
  };

  xhr.send();
});

// Form POST

document.getElementById("form").addEventListener("submit", function (event) {
  event.preventDefault();

  const title = document.getElementById("name").value.trim();
  const body = document.getElementById("email").value.trim();
  const method = document.getElementById("method").value;
  const postId = document.getElementById("postId").value.trim();

  if (!title || !body) {
    display.textContent = "Please fill in all the fields";
    return;
  }

  if (method === "POST") {
    fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, body }),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP Error: ${response.status}`);
        }

        return response.json();
      })

      .then((data) => {
        display.innerHTML = `
      <p>Request was successful ${method} </p>
    ID: ${data.id} <br>
    Title: ${data.title} <br>
    Body: ${data.body}<br>`;
      })
      .catch((error) => {
        console.error("Error: " + error);
        display.textContent = "Error: ";
      });

    // Update Post using put
  } else if (method === "PUT") {
    updatePost(postId, title, body);
  }
});

function updatePost(postId, title, body) {
  if (!postId) {
    display.textContent = "Please Enter the Post ID to update";
  }

  const xhr = new XMLHttpRequest();
  xhr.open("PUT", `https://jsonplaceholder.typicode.com/posts/${postId}`, true);
  xhr.setRequestHeader("Content-Type", "application/json");

  xhr.onreadystatechange = function () {
    if (xhr.readyState === 4) {
      if (xhr.status === 200) {
        const data = JSON.parse(xhr.responseText);
        display.innerHTML = `ID: ${data.id} <br>
        Title: ${data.title} <br>
        Body: ${data.body}<br>`;
      } else {
        display.textContent = ` HTTP Error : ${xhr.status}`;
      }
    }
  };

  xhr.onerror = function () {
    display.textContent = "Network Error: Did not update post";
  };

  xhr.send(JSON.stringify({ id: postId, title, body }));
}
